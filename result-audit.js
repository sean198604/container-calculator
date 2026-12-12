/* Final consistency gate. Reject inconsistent outputs instead of displaying them. */
(function(root){
 'use strict';
 const G=root.PackingGeometry;
 function must(ok,detail){if(!ok)throw new Error('结果一致性检查失败，未输出方案。 / Result rejected: '+detail);}
 const near=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=Math.max(1e-7,Math.abs(b)*1e-10);
 const sumVolume=ps=>ps.reduce((s,p)=>s+p.L*p.W*p.H,0);
 const sameCounts=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].every(k=>(a[k]||0)===(b[k]||0));
 function placementPlan(c,units,plan,cfg){
  const ps=plan.placements,us=units.map((u,i)=>({...u,unitIdx:i}));
  must(Array.isArray(ps),'placements');
  const checked=G.check(c,us,ps,{...cfg,supportRatio:1});
  must(checked.rejected.length===0&&checked.placements.length===ps.length,'physical constraints');
  for(const p of ps){const u=us[p.unitIdx];must(u&&near(p.weight,u.weight||0),'SKU weight');must(p.productIdx===u.productIdx,'SKU identity');}
  must(sameCounts(plan.counts,checked.counts),'placement counts');
  must(near(plan.volume,sumVolume(ps)),'volume');
  must(near(plan.fillRate,sumVolume(ps)/G.volume(c)),'fill rate');
  const steps=plan.steps||[];must(steps.reduce((s,p)=>s+p.count,0)===ps.length,'step count');
  let cursor=0;
  for(const s of steps){must(s.start===cursor&&s.end===s.start+s.count,'step sequence range');const matching=ps.slice(s.start,s.end);must(matching.every(p=>p.unitIdx===s.unitIdx&&near(p.x,s.minX)&&near(p.z,s.minZ)&&[p.L,p.W,p.H].every((v,i)=>near(v,s.dims[i]))),'step geometry');cursor=s.end;}
  must(cursor===ps.length&&LoadingSequence.valid(ps),'end-door loading sequence');
  return checked.counts;
 }
 function finishA(req,r){
  const units=req.units,plans=r.mode==='known'?r.containersUsed:r.mode==='max'?r.byContainer:[r];
  const totals={};
  for(const p of plans){
   const bounded=r.mode==='ratio'?units.map((u,i)=>({...u,qty:r.strict?r.sets*r.ratios[i]:i===r.fillUnit?null:r.sets*r.ratios[i]})):r.mode==='known'?units.map(u=>({...u,qty:null})):units;
   const counts=placementPlan(p.container,bounded,p,req.config||{});
   for(const [k,v] of Object.entries(counts))totals[k]=(totals[k]||0)+v;
  }
  if(r.mode==='known'){
   must(r.containersNeeded===plans.length&&sameCounts(totals,r.totalCounts),'batch totals');
   const leftovers={};for(const u of r.unplaced){must(Number.isInteger(u.qty)&&u.qty>0&&!Object.hasOwn(leftovers,u.unitIdx),'unplaced quantity');leftovers[u.unitIdx]=u.qty;}
   units.forEach((u,i)=>{if(u.qty!=null)must((totals[i]||0)+(leftovers[i]||0)===u.qty,'quantity conservation');});
   const cap=plans.reduce((s,p)=>s+G.volume(p.container),0);must(near(r.avgFillRate,cap?plans.reduce((s,p)=>s+p.volume,0)/cap:0),'batch fill');
  }
  if(r.mode==='ratio'){
   must(Number.isInteger(r.sets)&&r.sets>=0,'set count');
   units.forEach((u,i)=>must((r.counts[i]||0)>=r.sets*r.ratios[i],'complete sets'));
  }
  r.audit={version:'20261212A',checkedAt:new Date().toISOString(),scope:'geometry, counts, orientations, support, entered payload',transportCertified:false};
  return r;
 }
 function finishB(inp,r){
  const net=inp.targetQty*inp.itemWeightG/1000,gross=net+inp.cartonTareKg;
  if(r.overLimit){must(gross>inp.maxLoadKg&&near(r.boxGrossKg,gross)&&r.candidates.length===0,'carton limit');return r;}
  for(const c of r.candidates){
   const b=c.carton,pl=c.palletLoad,ct=c.cont,p=c.pallet,C=c.container;
   must(b.nx*b.ny*b.nz===inp.targetQty&&[b.nx,b.ny,b.nz].every(Number.isInteger),'items per carton');
   const dims=[b.inner.l/b.nx,b.inner.w/b.ny,b.inner.h/b.nz];
   must(G.orientations(inp.itemL,inp.itemW,inp.itemH,!inp.allowSide).some(o=>o.every((v,i)=>near(v,dims[i]))),'item orientation');
   for(const k of ['l','w','h'])must(near(b.outer[k],b.inner[k]+2*inp.wall),'carton wall');
   must(near(b.boxWeight,gross)&&b.boxWeight<=inp.maxLoadKg+1e-7,'carton mass');
   const unit={L:b.outer.l/10,W:b.outer.w/10,H:b.outer.h/10,weight:b.boxWeight,qty:pl.perPallet,maxStack:inp.cartonMaxStack,uprightOnly:true,unitIdx:0};
   const ps=pl.placements.map(q=>({x:(q.x+inp.overhang)/10,y:(q.y+inp.overhang)/10,z:(q.z-p.baseH)/10,L:q.L/10,W:q.W/10,H:q.H/10,weight:b.boxWeight,unitIdx:0}));
   const checked=G.check({L:(p.L+2*inp.overhang)/10,W:(p.W+2*inp.overhang)/10,H:(C.interior.h-p.baseH)/10,maxWeight:inp.palletMaxLoadKg},[unit],ps);
   must(checked.rejected.length===0&&ps.length===pl.perPallet,'pallet geometry / support');
   must(near(pl.cargoWeight,pl.perPallet*gross)&&near(pl.palletWeight,pl.cargoWeight+inp.palletTareKg),'pallet mass');
   must(pl.layers===Math.ceil(pl.perPallet/pl.perLayer)&&near(pl.palletHeight,p.baseH+pl.layers*b.outer.h),'pallet layers');
   must(G.validateLayer(ct.palletPlacements,C.interior.l,C.interior.w),'container pallet bounds / overlap');
   for(const q of ct.palletPlacements)must(G.orientations(p.L+2*inp.overhang,p.W+2*inp.overhang,1,true).some(o=>near(q.L,o[0])&&near(q.W,o[1])),'pallet footprint');
   must(ct.stack===1&&ct.totalPallets===ct.palletPlacements.length&&ct.totalBoxes===ct.totalPallets*pl.perPallet&&ct.totalPCS===ct.totalBoxes*inp.targetQty,'pallet / carton / item totals');
   must(near(ct.totalWeight,ct.totalPallets*pl.palletWeight)&&ct.totalWeight<=C.maxPayload+1e-7,'container mass');
   must(near(ct.fill,ct.totalPallets*(p.L+2*inp.overhang)*(p.W+2*inp.overhang)*pl.palletHeight/(C.interior.l*C.interior.w*C.interior.h)),'pallet envelope fill');
  }
  r.audit={version:'20261212A',checkedAt:new Date().toISOString(),scope:'item/carton/pallet/container consistency',transportCertified:false};
  return r;
 }
 root.ResultAudit={finishA,finishB};
})(typeof globalThis==='undefined'?self:globalThis);
