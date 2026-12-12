/* Deterministic, DOM-free orchestration. Loaded by the page, worker and Node tests. */
function packContainer(container, input) {
  PackingGeometry.validateInput(container,input);
  const units=input.map((u,i)=>({...u,unitIdx:u.unitIdx??i}));
  const b=PackingGeometry.usable(container,PACK_CFG);
  if(Math.min(b.L,b.W,b.H)<=0) return {placements:[],steps:[],counts:{}};
  const bound=Math.min(units.reduce((s,u)=>s+(u.qty??Infinity),0),Math.floor(b.L*b.W*b.H/Math.min(...units.map(PackingGeometry.volume))));
  if(bound>PackingGeometry.MAX_BOXES) throw new Error('单柜模型超过 12000 箱，请改用较大的包装单位。 / More than 12000 boxes per container; use a larger packing unit.');
  const capped=units.map(u=>({...u,qty:Math.min(u.qty??bound,bound)}));
  let best=PackingGeometry.check(container,units,legacyPackContainer(container,capped).placements,PACK_CFG);
  // A uniform floor-up grid avoids the legacy remainder path's floating layers.
  if(units.length===1) {
    const u=units[0];
    for(const [L,W,H] of PackingGeometry.orientations(u.L,u.W,u.H,u.uprightOnly)) {
      const nx=Math.floor((b.L+1e-7)/L),ny=Math.floor((b.W+1e-7)/W),nz=Math.min(Math.floor((b.H+1e-7)/H),u.maxStack??Infinity);
      const cap=Math.min(nx*ny*nz,u.qty??Infinity,u.weight>0?Math.floor((container.maxWeight??Infinity)/u.weight):Infinity);
      if(cap<=best.placements.length) continue;
      const ps=[];
      outer:for(let z=0;z<nz;z++) for(let x=0;x<nx;x++) for(let y=0;y<ny;y++) {
        if(ps.length>=cap) break outer;
        ps.push({x:x*L,y:y*W,z:z*H,L,W,H,unitIdx:u.unitIdx});
      }
      const valid=PackingGeometry.check(container,units,ps,PACK_CFG);
      if(valid.placements.length>best.placements.length) best=valid;
    }
  }
  return {...best,steps:generateSteps(best.placements)};
}

function finalizePackingPlan(req,result){
  const plans=result.mode==='known'?result.containersUsed:result.mode==='max'?result.byContainer:[result];
  for(const p of plans){p.placements=LoadingSequence.order(p.placements);p.steps=LoadingSequence.steps(p.placements);p.loadingDirection='closed-end-to-end-door';}
  return ResultAudit.finishA(req,result);
}
function calculatePlan(req,progress=()=>{}) {
  Object.assign(PACK_CFG,{marginPct:1.5,doorClearCm:5,warnLenPct:10,warnSidePct:5},req.config||{});
  req={...req,config:{...PACK_CFG}};
  const units=req.units.map((u,i)=>({...u,unitIdx:i,__unitIdx:i}));
  const candidates=req.containers;
  if(!candidates?.length) throw new Error('请选择柜型。 / Select a container.');
  candidates.forEach(c=>PackingGeometry.validateInput(c,units));
  const wrap=(c,pr)=>{
    const volume=pr.placements.reduce((s,p)=>s+PackingGeometry.volume(p),0);
    return {container:c,...pr,volume,fillRate:volume/PackingGeometry.volume(c),mixTotal:pr.placements.length,scoring:scorePackingResult(c,pr.placements,pr.steps)};
  };
  const warnings=[...(req.inputWarnings||[])];
  if(units.some(u=>!(u.weight>0))) warnings.push('部分货物未填写重量：仅核对已知重量，不能确认总重或真实重心。 / Missing weights: payload and mass centre are not fully verified.');
  if(candidates.some(c=>!Number.isFinite(c.maxWeight))) warnings.push('自定义柜型未设置限重，本次未核对整柜载重。 / Custom container payload is unspecified.');
  if(req.mode==='ratio') {
    const ratios=units.map(u=>u.ratio??1);
    if(ratios.some(r=>!Number.isInteger(r)||r<1)) throw new Error('配比必须是正整数。 / Ratios must be positive integers.');
    let chosen=null,calls=0;
    for(const c of candidates) {
      const bounds=PackingGeometry.usable(c,PACK_CFG);
      const gv=units.reduce((s,u,i)=>s+ratios[i]*PackingGeometry.volume(u),0);
      const gw=units.reduce((s,u,i)=>s+ratios[i]*(u.weight||0),0);
      const upper=Math.max(0,Math.min(Math.floor(bounds.L*bounds.W*bounds.H/gv),gw>0?Math.floor((c.maxWeight??Infinity)/gw):Infinity,Math.floor(12000/ratios.reduce((a,b)=>a+b,0))));
      let lo=1,hi=upper,best=0,fit=null;
      const tested=new Set();
      const attempt=k=>{tested.add(k);calls++;const r=tryRatioFit(c,units,ratios,k);if(r.ok&&k>best){best=k;fit=r;}return r.ok;};
      while(lo<=hi) {const mid=Math.floor((lo+hi)/2); if(attempt(mid))lo=mid+1;else hi=mid-1;}
      // Heuristics are not monotonic: bounded probes, with no early break.
      const end=Math.min(upper,best+8);
      for(let k=Math.max(1,best-2);k<=end;k++)if(!tested.has(k))attempt(k);
      if(!chosen||best>chosen.sets) chosen={mode:'ratio',container:c,units,ratios,sets:best,...(fit||{placements:[],steps:[],counts:{},volume:0,fillRate:0}),upper,strict:!req.fill,ignoredSets:req.ignoredSets||0};
      progress(c.name);
    }
    if(req.fill&&chosen.sets>0) {
      const f=fillRatioFit(chosen.container,units,ratios,chosen.sets);
      chosen={...chosen,...f,strictBoxes:chosen.placements.length,strict:false};
    }
    return finalizePackingPlan(req,{...chosen,calls,warnings});
  }
  if(req.mode==='known') {
    const targets=units.map(u=>({...u,isUnlimited:u.qty==null,remaining:u.qty}));
    const containersUsed=[],totalCounts={};
    while(targets.some(u=>!u.isUnlimited&&u.remaining>0)&&containersUsed.length<100) {
      const active=targets.filter(u=>u.isUnlimited||u.remaining>0).map(u=>({...u,qty:u.isUnlimited?null:u.remaining}));
      let best=null;
      for(const c of candidates) {
        const plan=wrap(c,packContainer(c,active));
        const fits=active.filter(u=>!u.isUnlimited).every(u=>(plan.counts[u.unitIdx]||0)>=u.qty);
        const finiteVol=plan.placements.filter(p=>!targets[p.unitIdx].isUnlimited).reduce((s,p)=>s+PackingGeometry.volume(p),0);
        if(fits){best=plan;break;}
        if(!best||finiteVol>best.finiteVol) best={...plan,finiteVol};
      }
      if(!best||!best.placements.some(p=>!targets[p.unitIdx].isUnlimited)) break;
      for(const [k,n] of Object.entries(best.counts)) {totalCounts[k]=(totalCounts[k]||0)+n;if(!targets[k].isUnlimited)targets[k].remaining-=n;}
      containersUsed.push(best);progress(String(containersUsed.length));
    }
    const unplaced=targets.filter(u=>!u.isUnlimited&&u.remaining>0).map(u=>({name:u.subName,qty:u.remaining,unitIdx:u.unitIdx}));
    if(unplaced.length)warnings.push('存在未装货物，可能超出尺寸、载重、堆码或 100 柜计算上限，请查看未装清单。 / Some cargo remains unpacked.');
    const cap=containersUsed.reduce((s,c)=>s+PackingGeometry.volume(c.container),0);
    return finalizePackingPlan(req,{mode:'known',units:targets,containersUsed,containersNeeded:containersUsed.length,totalCounts,avgFillRate:cap?containersUsed.reduce((s,c)=>s+c.volume,0)/cap:0,unplaced,warnings});
  }
  const byContainer=candidates.map(c=>{
    const plan=wrap(c,packContainer(c,units));
    plan.perUnit=units.map(u=>({unit:u,count:packContainer(c,[u]).placements.length}));
    progress(c.name);return plan;
  }).sort((a,b)=>b.scoring.score-a.scoring.score);
  return finalizePackingPlan(req,{mode:'max',units,byContainer,best:byContainer[0],warnings});
}
