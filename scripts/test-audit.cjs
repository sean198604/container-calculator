'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm');
const {createContext}=require('./audit-context.cjs');const c=createContext(),B=c.PalletOptimizer;
const cfg={marginPct:0,doorClearCm:0};
const U=(i,L,W,H,qty,weight,maxStack=null)=>({unitIdx:i,productIdx:i,L,W,H,qty,weight,maxStack,subName:'SKU '+i,productName:'SKU '+i,uprightOnly:false});
const clone=v=>structuredClone(v),approx=(a,b)=>assert.ok(Math.abs(a-b)<Math.max(1e-6,Math.abs(b)*1e-9),`${a} != ${b}`);
// Independent O(n²) oracle: it does not call PackingGeometry or ResultAudit.
function physical(container,units,placements,config=cfg){
 const us=new Map(units.map((u,i)=>[u.unitIdx??i,u])),seen={},budget=new Map();let mass=0,volume=0;
 const lim={L:container.L*(1-config.marginPct/100)-config.doorClearCm,W:container.W*(1-config.marginPct/100),H:container.H*(1-config.marginPct/100)};
 const ordered=[...placements].sort((a,b)=>a.z-b.z);
 for(let i=0;i<ordered.length;i++){
  const p=ordered[i],u=us.get(p.unitIdx);assert.ok(u);assert.ok([p.x,p.y,p.z,p.L,p.W,p.H,p.weight].every(Number.isFinite));
  for(const [axis,size] of [['x','L'],['y','W'],['z','H']])assert.ok(p[axis]>=-1e-6&&p[size]>0&&p[axis]+p[size]<=lim[size]+1e-5,'outside');
  const a=[p.L,p.W,p.H].sort((a,b)=>a-b),b=[u.L,u.W,u.H].sort((a,b)=>a-b);a.forEach((n,i)=>approx(n,b[i]));if(u.uprightOnly)approx(p.H,u.H);
  approx(p.weight,u.weight||0);seen[p.unitIdx]=(seen[p.unitIdx]||0)+1;assert.ok(seen[p.unitIdx]<=(u.qty??Infinity));mass+=p.weight;volume+=p.L*p.W*p.H;
  let support=0,remaining=u.maxStack??Infinity;
  for(let j=0;j<i;j++){
   const q=ordered[j],dx=Math.min(p.x+p.L,q.x+q.L)-Math.max(p.x,q.x),dy=Math.min(p.y+p.W,q.y+q.W)-Math.max(p.y,q.y),dz=Math.min(p.z+p.H,q.z+q.H)-Math.max(p.z,q.z);
   assert.ok(!(dx>1e-5&&dy>1e-5&&dz>1e-5),'overlap');
   if(Math.abs(q.z+q.H-p.z)<1e-5&&dx>1e-8&&dy>1e-8){support+=dx*dy;remaining=Math.min(remaining,budget.get(q)-1);}
  }
  if(p.z>1e-5)assert.ok(Math.abs(support-p.L*p.W)<Math.max(1e-5,p.L*p.W*1e-7),'unsupported');
  assert.ok(remaining>=1,'stack chain');budget.set(p,remaining);
 }
 assert.ok(mass<=(container.maxWeight??Infinity)+1e-5,'payload');return {seen,mass,volume};
}
let groups=0;function test(name,fn){fn();groups++;console.log('PASS audit:',name);}
let seed=812115;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};const int=(a,b)=>a+Math.floor(random()*(b-a+1));
const baseC={L:120,W:100,H:100,maxWeight:600,name:'Fixture'};
test('decimal inputs and weights never rounded before packing',()=>{
 vm.runInContext("products=[{type:'standard',L:100.004,W:100,H:100,qty:1,weight:1,uprightOnly:true}];PACK_CFG.marginPct=0;PACK_CFG.doorClearCm=0;",c);
 c.updProductLen(0,'L','100.004');assert.equal(c.expandUnits()[0].L,100.004);assert.equal(c.packContainer({...baseC,L:100},c.expandUnits()).placements.length,0);
 c.updProductWt(0,'weight','1.0004');assert.equal(c.expandUnits()[0].weight,1.0004);
 c.updProductLen(0,'L','100');assert.equal(c.packContainer({...baseC,L:100,maxWeight:1},c.expandUnits()).placements.length,0);
 assert.equal(c.parseBatchRow('X,100.004,100,100,1,1.0004').L,100.004);
});
test('batch parser preserves decimal, scientific notation and empty columns',()=>{
 const x=c.parseBatchRow('X\t1e2\t40\t30\t\t1.0004');assert.equal(x.L,100);assert.equal(x.qty,null);assert.equal(x.weight,1.0004);
 assert.equal(c.parseBatchRow('X\t60\tbad\t30\t200\t8'),null);
 assert.equal(c.parseBatchRow('X\t\t40\t30\t200\t8'),null);
 assert.equal(c.parseBatchRow('"A, B",60,40,30,2,8').name,'A, B');assert.equal(c.parseBatchRow(',60,40,30,2,8').qty,2);
 const get=c.document.getElementById,timer=c.setTimeout,nodes={batchText:{value:'Good,60,40,30,20,8\nBad,60,x,30,20,8'},batchMsg:{}};
 c.document.getElementById=id=>nodes[id]||null;c.setTimeout=()=>{};
 try{vm.runInContext("products=[{type:'standard',name:'Original',L:20,W:20,H:20,qty:3}];",c);c.doBatchImport();assert.equal(c.expandUnits().length,1);assert.equal(c.expandUnits()[0].subName,'Original');assert.match(nodes.batchMsg.textContent,/尚未导入/);}finally{c.document.getElementById=get;c.setTimeout=timer;}
});
test('reports keep kit parts and partial nested stacks distinct',()=>{
 vm.runInContext("products=[{type:'set',name:'Kit',setsQty:1,parts:[{name:'Seat',L:60,W:40,H:30,qtyPerSet:1,weight:2},{name:'Legs',L:20,W:20,H:10,qtyPerSet:2,weight:1}]}];",c);
 c.fixture=c.calculatePlan({mode:'known',units:c.expandUnits(),containers:[baseC],config:cfg});c.ExportViewer={open:o=>c.report=o.html};vm.runInContext('lastResult=fixture;selectedContainerIdx=0;',c);c.exportLoadingReport();
 const legend=c.report.split('⑤')[1].split('</table>')[0];assert.match(legend,/Kit · Seat/);assert.match(legend,/Kit · Legs/);assert.equal((legend.match(/<tr><td>/g)||[]).length,2);
 vm.runInContext("products=[{type:'stack',name:'Nested',L:20,W:20,H:20,perStack:6,nestInc:1,stackDir:'H',qty:14,weight:2}];",c);
 c.fixture=c.calculatePlan({mode:'known',units:c.expandUnits(),containers:[baseC],config:cfg});vm.runInContext('lastResult=fixture;',c);c.exportLoadingReport();const tail=c.report.split('⑤')[1].split('</table>')[0];assert.match(tail,/6\/叠/);assert.match(tail,/2\/叠/);assert.match(tail,/25 cm/);assert.match(tail,/21 cm/);
 vm.runInContext('lastResult=null;',c);
});
test('zero and missing weight are labelled as estimates',()=>{
 c.fixture=c.calculatePlan({mode:'known',units:[U(0,40,40,40,2,null)],containers:[baseC],config:cfg});assert.ok(c.fixture.warnings.length);vm.runInContext('lastResult=fixture;',c);c.exportLoadingReport();assert.match(c.report,/已知重量小计/);assert.match(c.report,/≥ /);vm.runInContext('lastResult=null;',c);
});
test('final consistency gate rejects corrupted mass, counts, bounds and steps',()=>{
 const req={mode:'known',units:[U(0,30,30,30,5,2)],containers:[baseC],config:cfg},r=c.calculatePlan(req);
 for(const mutate of [r=>r.totalCounts[0]++,r=>r.containersUsed[0].placements[0].weight=100,r=>r.containersUsed[0].placements[0].x=-2,r=>r.containersUsed[0].steps[0].count++]){const broken=clone(r);mutate(broken);assert.throws(()=>c.ResultAudit.finishA(req,broken),/Result rejected/);}
});
test('2000 seeded fractional mixed SKU layouts',()=>{
 vm.runInContext('PACK_CFG.marginPct=0;PACK_CFG.doorClearCm=0;',c);let accepted=0;
 for(let n=0;n<2000;n++){
  const co={L:int(90,260)+.13,W:int(80,150)+.21,H:int(60,160)+.07,maxWeight:int(100,1200)};
  const us=Array.from({length:int(1,5)},(_,i)=>({...U(i,int(18,70)+.13,int(18,60)+.21,int(18,60)+.07,int(0,45),n%11===0?null:int(1,40)+.001,int(1,6)),uprightOnly:random()<.5}));
  const r=c.packContainer(co,us);physical(co,us,r.placements);accepted+=r.placements.length;
 }
 assert.ok(accepted>10000);console.log('verified mixed placements:',accepted);
});
test('200 multi-container orders conserve every requested quantity',()=>{
 for(let n=0;n<200;n++){
  const us=Array.from({length:int(1,4)},(_,i)=>({...U(i,int(20,60),int(20,60),int(20,60),int(0,60),int(1,90),int(1,4)),uprightOnly:random()<.5}));
  const r=c.calculatePlan({mode:'known',units:us,containers:[baseC],config:cfg}),totals={};
  for(const plan of r.containersUsed){const v=physical(baseC,us,plan.placements);for(const [k,count]of Object.entries(v.seen))totals[k]=(totals[k]||0)+count;approx(plan.volume,v.volume);}
  us.forEach((u,i)=>assert.equal((totals[i]||0)+(r.unplaced.find(p=>p.unitIdx===i)?.qty||0),u.qty));
 }
});
test('80 ratio fixtures, both strict and fill',()=>{
 for(let n=0;n<80;n++){
  const us=Array.from({length:int(1,3)},(_,i)=>({...U(i,int(20,50),int(20,50),int(20,50),null,int(1,30),int(1,4)),ratio:int(1,3)}));
  for(const fill of [false,true]){const r=c.calculatePlan({mode:'ratio',units:us,containers:[baseC],config:cfg,fill});physical(baseC,us,r.placements);us.forEach((u,i)=>{assert.ok((r.counts[i]||0)>=r.sets*u.ratio);if(!fill||i!==r.fillUnit)assert.equal(r.counts[i]||0,r.sets*u.ratio);});}
 }
});
const input={itemL:150,itemW:100,itemH:80,itemWeightG:200,targetQty:24,wall:5,maxLoadKg:15,palletType:'EU',containerType:'40HQ',overhang:0,cartonMaxStack:Infinity,pattern:'auto',cartonTareKg:.5,palletTareKg:25,palletMaxLoadKg:1000};
test('120 pallet inputs independently checked through all four stages',()=>{
 let setups=0;
 for(let n=0;n<120;n++){
  const inp={...input,itemL:int(80,240)+.2,itemW:int(60,180)+.4,itemH:int(40,150)+.6,targetQty:[4,6,8,12,24,30][n%6],itemWeightG:int(100,900),maxLoadKg:35,wall:int(2,8)+.1,palletType:Object.keys(B.PALLETS)[n%5],containerType:['20GP','40GP','40HQ'][n%3],pattern:['auto','column','interlock','pinwheel'][n%4],overhang:int(0,20),allowSide:n%2===0,palletMaxLoadKg:int(60,1000),cartonMaxStack:int(1,8)};
  const r=B.compute(inp);
  for(const p of r.candidates){setups++;const b=p.carton,pl=p.palletLoad,ct=p.cont,P=p.pallet,C=p.container;
   assert.equal(b.nx*b.ny*b.nz,inp.targetQty);const actual=[b.inner.l/b.nx,b.inner.w/b.ny,b.inner.h/b.nz];actual.slice().sort((a,b)=>a-b).forEach((v,i)=>approx(v,[inp.itemL,inp.itemW,inp.itemH].sort((a,b)=>a-b)[i]));if(!inp.allowSide)approx(actual[2],inp.itemH);
   for(const k of ['l','w','h'])approx(b.outer[k],b.inner[k]+2*inp.wall);
   approx(b.boxWeight,inp.itemWeightG/1000*inp.targetQty+inp.cartonTareKg);
   const unit={...U(0,b.outer.l,b.outer.w,b.outer.h,pl.perPallet,b.boxWeight,inp.cartonMaxStack),uprightOnly:true};
   physical({L:P.L+2*inp.overhang,W:P.W+2*inp.overhang,H:C.interior.h-P.baseH,maxWeight:inp.palletMaxLoadKg},[unit],pl.placements.map(q=>({...q,x:q.x+inp.overhang,y:q.y+inp.overhang,z:q.z-P.baseH,unitIdx:0,weight:b.boxWeight})));
   const palletUnit=U(0,P.L+2*inp.overhang,P.W+2*inp.overhang,pl.palletHeight,ct.totalPallets,pl.palletWeight,1);
   physical({L:C.interior.l,W:C.interior.w,H:C.interior.h,maxWeight:C.maxPayload},[palletUnit],ct.palletPlacements.map(q=>({...q,z:0,H:pl.palletHeight,unitIdx:0,weight:pl.palletWeight})));
   assert.equal(pl.perPallet,pl.placements.length);assert.equal(ct.totalPCS,ct.palletPlacements.length*pl.placements.length*inp.targetQty);approx(ct.totalWeight,ct.totalPallets*(pl.perPallet*b.boxWeight+inp.palletTareKg));
  }
 }
 assert.ok(setups>100);console.log('verified pallet setups:',setups);
});
test('pallet audit rejects corrupted PCS, weight and placement',()=>{
 const r=B.compute(input);for(const mutate of [r=>r.candidates[0].cont.totalPCS++,r=>r.candidates[0].cont.totalWeight=0,r=>r.candidates[0].palletLoad.placements[0].x=-500]){const broken=clone(r);mutate(broken);assert.throws(()=>c.ResultAudit.finishB(input,broken),/Result rejected/);}
});
test('configuration does not leak from the preceding request',()=>{
 const req={mode:'known',units:[U(0,60,40,30,3,2)],containers:[baseC]};const first=c.calculatePlan(req);c.calculatePlan({...req,config:{marginPct:0,doorClearCm:0}});const again=c.calculatePlan(req);assert.equal(JSON.stringify(first.containersUsed),JSON.stringify(again.containersUsed));
});
test('actual payload override and unit toggle preserve the rated limit',()=>{
 const get=c.document.getElementById,el=(value,placeholder='')=>({value,placeholder,dataset:{},previousElementSibling:{}});
 const nodes={containerType:el('custom'),contL:el('120'),contW:el('100'),contH:el('100'),maxHeight:el(''),payloadLimit:el('1234.56789')};
 c.document.getElementById=id=>nodes[id]||null;
 try{approx(c.ratioContainers()[0].maxWeight,1234.56789);c.toggleUnit();approx(c.ratioContainers()[0].maxWeight,1234.56789);c.toggleUnit();approx(c.ratioContainers()[0].maxWeight,1234.56789);nodes.payloadLimit.value='0';assert.throws(()=>c.ratioContainers(),/Payload/);}finally{c.document.getElementById=get;}
});
console.log(groups+' audit groups passed. Seeds and assertions are included for reproduction.');
