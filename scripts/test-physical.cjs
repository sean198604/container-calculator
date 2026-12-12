'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const context={console,performance,setTimeout,clearTimeout,window:null,document:{readyState:'loading',addEventListener(){},getElementById(){return null;},querySelectorAll(){return [];}}};
context.window=context;context.addEventListener=()=>{};vm.createContext(context);
for(const f of ['geometry-core.js','loading-sequence.js','result-audit.js','app.js','optimizer-service.js','pallet-optimizer.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const G=context.PackingGeometry,B=context.PalletOptimizer;
const C={L:1203.2,W:235.2,H:269.8,maxWeight:26500,name:'40HQ'};
const unit=(i,L,W,H,qty,weight,maxStack=null)=>({unitIdx:i,productIdx:i,productName:'SKU '+i,subName:'SKU '+i,L,W,H,qty,weight,maxStack,uprightOnly:false});
// Independent verifier, not the production validator: pairwise overlap, exact support,
// source metadata, orientations, payload, bounds and load-bearing layer chain.
function physical(c,us,ps,margin=0,door=0){
 const counts={},depth=new Map();let kg=0;
 const sorted=[...ps].sort((a,b)=>a.z-b.z);
 const bounds={L:c.L*(1-margin/100)-door,W:c.W*(1-margin/100),H:c.H*(1-margin/100)};
 for(let i=0;i<sorted.length;i++){
  const p=sorted[i],u=us.find(u=>u.unitIdx===p.unitIdx);assert.ok(u);
  for(const [x,d] of [['x','L'],['y','W'],['z','H']])assert.ok(p[x]>=-1e-5&&p[x]+p[d]<=bounds[d]+1e-5,'bounds');
  const dims=[p.L,p.W,p.H].sort((a,b)=>a-b),src=[u.L,u.W,u.H].sort((a,b)=>a-b);assert.deepEqual(dims,src);
  if(u.uprightOnly)assert.equal(p.H,u.H);
  assert.equal(p.weight,u.weight||0,'weight metadata');kg+=p.weight;
  counts[p.unitIdx]=(counts[p.unitIdx]||0)+1;assert.ok(counts[p.unitIdx]<=(u.qty??Infinity));
  let area=0,budget=u.maxStack??Infinity;
  for(let j=0;j<i;j++){
   const q=sorted[j],dx=Math.min(p.x+p.L,q.x+q.L)-Math.max(p.x,q.x),dy=Math.min(p.y+p.W,q.y+q.W)-Math.max(p.y,q.y),dz=Math.min(p.z+p.H,q.z+q.H)-Math.max(p.z,q.z);
   assert.ok(!(dx>1e-5&&dy>1e-5&&dz>1e-5),'overlap');
   if(Math.abs(q.z+q.H-p.z)<1e-5&&dx>0&&dy>0){area+=dx*dy;budget=Math.min(budget,depth.get(q)-1);}
  }
  if(p.z>1e-5)assert.ok(area+1e-4>=p.L*p.W,'unsupported');
  assert.ok(budget>=1,'stack limit');depth.set(p,budget);
 }
 assert.ok(kg<=(c.maxWeight??Infinity)+1e-5,'overweight');return kg;
}
vm.runInContext('PACK_CFG.marginPct=0;PACK_CFG.doorClearCm=0;',context);
let tests=0;function test(name,fn){fn();tests++;console.log('PASS',name);}
test('50,000 kg order split within payload',()=>{
 const us=[unit(0,60,40,30,500,100)];const r=context.calculatePlan({mode:'known',units:us,containers:[C],config:{marginPct:0,doorClearCm:0}});
 assert.equal(r.containersNeeded,2);assert.equal(r.totalCounts[0],500);assert.equal(r.unplaced.length,0);
 r.containersUsed.forEach(p=>physical(C,us,p.placements));
});
test('same dimensions preserve per-SKU weight and stack limit',()=>{
 const c={L:100,W:100,H:100,maxWeight:10000},us=[unit(0,20,20,20,60,1),unit(1,20,20,20,60,50,1)];
 const r=context.packContainer(c,us);physical(c,us,r.placements);assert.ok(r.placements.some(p=>p.unitIdx===1));
});
test('single-SKU stack cap produces no floating remainder',()=>{
 const c={L:60,W:50,H:70,maxWeight:1000},us=[unit(0,30,20,10,200,1,1)];const r=context.packContainer(c,us);physical(c,us,r.placements);assert.ok(r.placements.every(p=>p.z===0));
});
test('mixed missing weights use volume centre, never fake mass centre',()=>{
 const r=context.computeCoG([{x:0,y:0,z:0,L:10,W:10,H:10,weight:9},{x:10,y:0,z:0,L:10,W:10,H:10,weight:0}],{L:20,W:10,H:10});assert.equal(r.hasWeight,false);assert.equal(r.cog.x,10);
});
test('impossible quantity remains explicit and ratio overweight is zero',()=>{
 const us=[unit(0,2000,400,300,7,10)];const r=context.calculatePlan({mode:'known',units:us,containers:[C]});assert.equal(r.unplaced[0].qty,7);
 const r2=context.calculatePlan({mode:'ratio',units:[unit(0,10,10,10,null,30000)],containers:[C]});assert.equal(r2.sets,0);
});
test('invalid and excessively large scenes rejected',()=>{
 assert.throws(()=>context.packContainer(C,[unit(0,-1,10,10,5,1)]));
 assert.throws(()=>context.packContainer(C,[unit(0,1,1,1,null,1)]),/12000/);
});
test('nested partial stack preserves piece count, envelope and mass',()=>{
 vm.runInContext("products=[{type:'stack',L:56,W:52,H:82,perStack:6,nestInc:8,stackDir:'H',qty:14,weight:5}];",context);
 const us=context.expandUnits();assert.equal(us.length,2);assert.equal(us[0].qty,2);assert.equal(us[0].H,122);assert.equal(us[0].weight,30);
 assert.equal(us[1].qty,1);assert.equal(us[1].H,90);assert.equal(us[1].weight,10);
 assert.equal(us.reduce((s,u)=>s+u.qty*u.stackMeta.perStack,0),14);assert.equal(us.reduce((s,u)=>s+u.qty*u.weight,0),70);
});
test('small fractional dimension differences never share a shape',()=>{
 const c={L:100,W:80,H:60,maxWeight:1000},us=[unit(0,20.01,20,20,20,1),unit(1,20.04,20,20,20,2)];physical(c,us,context.packContainer(c,us).placements);
});
const inp={itemL:150,itemW:100,itemH:80,itemWeightG:200,targetQty:24,wall:5,maxLoadKg:15,allowSide:false,allowInvert:false,palletType:'EU',containerType:'40HQ',overhang:0,cartonMaxStack:Infinity,pattern:'auto'};
test('pallet default, all patterns: totals equal physical coordinates',()=>{
 for(const pattern of ['auto','column','interlock','pinwheel']){
  const r=B.compute({...inp,pattern});assert.ok(r.candidates.length);
  for(const c of r.candidates){const pl=c.palletLoad,ps=pl.placements;
   assert.equal(ps.length,pl.perPallet);assert.ok(pl.palletHeight<=c.container.interior.h);
   assert.ok(G.validateLayer(pl.layerPlacements,c.pallet.L,c.pallet.W));
   const us=[unit(0,c.carton.outer.l,c.carton.outer.w,c.carton.outer.h,ps.length,c.carton.boxWeight)];
   physical({L:c.pallet.L,W:c.pallet.W,H:c.container.interior.h-c.pallet.baseH,maxWeight:pl.palletMaxLoadKg},us,ps.map(p=>({...p,z:p.z-c.pallet.baseH,unitIdx:0,weight:c.carton.boxWeight})));
   assert.equal(c.cont.totalBoxes,pl.perPallet*c.cont.totalPallets);assert.equal(c.cont.totalPCS,c.cont.totalBoxes*24);
   assert.equal(c.cont.totalWeight,c.cont.totalPallets*(pl.cargoWeight+pl.palletTareKg));assert.ok(c.cont.totalWeight<=c.container.maxPayload);
   assert.ok(G.validateLayer(c.cont.palletPlacements,c.container.interior.l,c.container.interior.w));
  }
 }
});
test('overheight carton has zero layers; pallet tare and rating applied',()=>{
 const p=B.PALLETS.EU;assert.equal(B.evalPallet({outer:{l:400,w:300,h:3000},boxWeight:10},p,2698,{pattern:'auto'}).perPallet,0);
 const r=B.compute({...inp,palletMaxLoadKg:100,palletTareKg:40});assert.ok(r.candidates.every(c=>c.palletLoad.cargoWeight<=100&&c.cont.stack===1));
 assert.throws(()=>B.compute({...inp,wall:-1}));assert.throws(()=>B.compute({...inp,targetQty:1.5}));
});
test('overhang reserves full footprint; payload reduces pallet count',()=>{
 const r=B.compute({...inp,overhang:20,palletMaxLoadKg:3000,itemWeightG:450,maxLoadKg:20});
 assert.ok(r.candidates.length);for(const c of r.candidates){assert.ok(G.validateLayer(c.cont.palletPlacements,c.container.interior.l,c.container.interior.w));assert.ok(c.cont.totalWeight<=c.container.maxPayload);}
 const p=B.PALLETS.EU,pl=B.evalPallet({outer:{l:400,w:300,h:300},boxWeight:20},p,2698,{pattern:'column',palletMaxLoadKg:1000,palletTareKg:25});
 const low=B.evalContainer(pl,p,{interior:{l:12032,w:2352,h:2698},maxPayload:2100},1,Infinity);
 assert.ok(low.totalPallets<low.baseCount);assert.ok(low.totalWeight<=2100);
});
test('200 seeded mixed-carton physical invariants',()=>{
 let seed=401;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
 for(let n=0;n<200;n++){
  const c={L:100+Math.floor(rand()*200),W:80+Math.floor(rand()*80),H:80+Math.floor(rand()*160),maxWeight:100+Math.floor(rand()*1500)};
  const us=Array.from({length:1+Math.floor(rand()*4)},(_,i)=>({...unit(i,10+Math.floor(rand()*50),10+Math.floor(rand()*40),10+Math.floor(rand()*40),10+Math.floor(rand()*70),1+Math.floor(rand()*30),rand()<.4?1+Math.floor(rand()*4):null),uprightOnly:rand()<.5}));
  physical(c,us,context.packContainer(c,us).placements);
 }
});
test('metric / imperial round trip preserves values, blank defaults and height cap',()=>{
 const get=context.document.getElementById;
 const el=(value,placeholder)=>({value,placeholder,dataset:{},previousElementSibling:{textContent:''}});
 const nodes={contL:el('','1203.2'),contW:el('235.2','235.2'),contH:el('','269.8'),maxHeight:el('200','auto'),containerType:{value:'custom'}};
 context.document.getElementById=id=>nodes[id]||null;
 try{
  vm.runInContext("UNIT='metric';lastResult=null;",context);
  context.toggleUnit();
  let c=context.ratioContainers()[0];assert.ok(Math.abs(c.L-1203.2)<1e-5);assert.ok(Math.abs(c.W-235.2)<0.001);assert.ok(Math.abs(c.H-200)<0.001);
  assert.equal(nodes.contL.previousElementSibling.textContent,'L (in)');
  assert.ok(context.renderProductCard({type:'standard'},0).includes('placeholder="23.6220472441"'));
  context.toggleUnit();c=context.ratioContainers()[0];assert.ok(Math.abs(c.L-1203.2)<1e-5);assert.ok(Math.abs(c.H-200)<0.001);
  assert.equal(nodes.contL.previousElementSibling.textContent,'L (cm)');
 }finally{context.document.getElementById=get;vm.runInContext("UNIT='metric';",context);}
});
test('invalid zero, negative and fractional ratios are rejected',()=>{
 for(const ratio of [0,-1,1.5])assert.throws(()=>context.calculatePlan({mode:'ratio',units:[{...unit(0,60,40,30,null,1),ratio}],containers:[C]}),/正整数/);
});
test('batch import preserves empty quantity and replaces only untouched starter',()=>{
 const blank=context.parseBatchRow('Box A\t60\t40\t30\t\t12');assert.equal(blank.qty,null);assert.equal(blank.weight,12);
 const zero=context.parseBatchRow('60\t40\t30\t0\t8\tBox B');assert.equal(zero.qty,0);assert.equal(zero.weight,8);
 assert.equal(context.parseBatchRow('60,40,30,1.5,8'),null);assert.equal(context.parseBatchRow('60\t\t30\t20\t8'),null);
 const get=context.document.getElementById,timer=context.setTimeout;
 const nodes={batchText:{value:'A\t60\t40\t30\t20\t8'},batchMsg:{}};
 context.document.getElementById=id=>nodes[id]||null;context.setTimeout=()=>{};
 try{
  vm.runInContext("products=[{type:'standard',name:'',L:null,W:null,H:null,qty:null,weight:null}];",context);
  context.doBatchImport();let us=context.expandUnits();assert.equal(us.length,1);assert.equal(us[0].qty,20);
  context.doBatchImport();us=context.expandUnits();assert.equal(us.length,2);assert.equal(us[0].qty,20);
 }finally{context.document.getElementById=get;context.setTimeout=timer;}
});
console.log(`${tests} groups passed (including 200 randomized cases).`);
module.exports={context,physical,unit,C};
