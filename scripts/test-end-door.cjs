'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),{createContext}=require('./audit-context.cjs');
const c=createContext(),S=c.LoadingSequence; const equal=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
const box=(x,y,z,L=20,W=20,H=20)=>({x,y,z,L,W,H,weight:1,unitIdx:0,productIdx:0,name:'Box',color:'#377bb5'});
// Independent prefix verifier. It never calls the production dependency predicate.
function executable(ps){
 for(let i=0;i<ps.length;i++){
  const p=ps[i];let support=0;
  for(let j=0;j<i;j++){
   const q=ps[j],overY=Math.min(p.y+p.W,q.y+q.W)-Math.max(p.y,q.y),overZ=Math.min(p.z+p.H,q.z+q.H)-Math.max(p.z,q.z);
   assert.ok(!(q.x>=p.x+p.L-1e-5&&overY>1e-5&&overZ>1e-5),'already loaded cargo blocks end-door insertion');
   if(Math.abs(q.z+q.H-p.z)<1e-5){const overX=Math.max(0,Math.min(p.x+p.L,q.x+q.L)-Math.max(p.x,q.x));support+=overX*Math.max(0,overY);}
  }
  if(p.z>1e-5)assert.ok(Math.abs(support-p.L*p.W)<=Math.max(1e-5,p.L*p.W*1e-7),'support is not yet loaded');
 }
}
let groups=0;function test(name,fn){fn();groups++;console.log('PASS end-door:',name);}
test('finish deep rows bottom-up before proceeding toward the end doors',()=>{
 const ps=[];for(let z=0;z<40;z+=20)for(let x=0;x<60;x+=20)for(let y=0;y<40;y+=20)ps.push(box(x,y,z));
 const result=S.order(ps);executable(result);equal(result.map(p=>p.x),[0,0,0,0,20,20,20,20,40,40,40,40]);equal(result.slice(0,4).map(p=>p.z),[0,0,20,20]);assert.notEqual(JSON.stringify(ps.map(p=>p.x)),JSON.stringify(result.map(p=>p.x)));
});
test('a tall near-door carton cannot precede an upper carton at the deep end',()=>{
 const base=box(0,0,0),upper=box(0,0,20),front=box(20,0,0,20,20,40);assert.throws(()=>executable([base,front,upper]),/blocks/);const result=S.order([base,front,upper]);equal(result,[base,upper,front]);executable(result);
});
test('bridging cargo waits for every supporting carton',()=>{
 const a=box(0,0,0,30,20,10),b=box(30,0,0,30,20,10),top=box(0,0,10,60,20,20);const result=S.order([top,b,a]);equal(result,[a,b,top]);executable(result);
});
test('report steps partition the same sequence without merging distant rows',()=>{
 const ps=S.order([box(0,0,0),box(20,0,0),box(0,0,20),box(20,0,20)]),steps=S.steps(ps);assert.equal(steps.length,4);equal(steps.map(s=>s.minX),[0,0,20,20]);assert.equal(steps.reduce((n,s)=>n+s.count,0),ps.length);steps.forEach((s,i)=>{assert.equal(s.start,i);assert.equal(s.end,i+1);});
});
test('actual mixed order, audit gate, 3D records and report share one order',()=>{
 const req={mode:'known',containers:[{L:1203.2,W:235.2,H:269.8,maxWeight:26500,name:'40HQ'}],config:{marginPct:1.5,doorClearCm:5},units:[{L:60,W:40,H:30,qty:230,weight:12},{L:55,W:35,H:25,qty:240,weight:8},{L:45,W:30,H:25,qty:120,weight:10}].map((u,i)=>({...u,productIdx:i,subName:'SKU '+i}))};
 const r=c.calculatePlan(req);assert.equal(r.containersNeeded,1);const plan=r.containersUsed[0];assert.equal(plan.placements.length,590);executable(plan.placements);assert.equal(plan.loadingDirection,'closed-end-to-end-door');
 let records;c.SceneKit={cargo:(_,v)=>records=v};vm.runInContext('boxesGroup={};',c);c.drawPlacements(plan.placements);records.forEach((p,i)=>{assert.equal(p.x,plan.placements[i].x+plan.placements[i].L/2);assert.equal(p.y,plan.placements[i].z+plan.placements[i].H/2);});
 const bad=structuredClone(r);bad.containersUsed[0].placements.reverse();assert.throws(()=>c.ResultAudit.finishA(req,bad),/Result rejected/);
 c.fixture=r;c.ExportViewer={open:o=>c.report=o.html};vm.runInContext('lastResult=fixture;selectedContainerIdx=0;',c);c.exportLoadingReport();assert.match(c.report,/端门装载顺序/);assert.match(c.report,/距封闭端/);
 const stepHTML=c.renderSteps(S.steps([box(.125,0,.375)]));assert.match(stepHTML,/距封闭端 0\.125 cm/);assert.match(stepHTML,/底面高度 0\.375 cm/);
});
test('300 mixed layouts pass an independent prefix insertion check',()=>{
 let seed=17013;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let n=0;n<300;n++){
  const units=Array.from({length:1+Math.floor(rnd()*4)},(_,i)=>({productIdx:i,L:20+Math.floor(rnd()*40),W:20+Math.floor(rnd()*30),H:20+Math.floor(rnd()*30),qty:5+Math.floor(rnd()*30),weight:1+Math.floor(rnd()*20),maxStack:1+Math.floor(rnd()*5)}));
  const r=c.calculatePlan({mode:'known',containers:[{L:180,W:110,H:120,maxWeight:800,name:'Test'}],units,config:{marginPct:0,doorClearCm:0}});r.containersUsed.forEach(p=>executable(p.placements));
 }
});
test('12000-box long row stays within linear graph storage',()=>{
 const ps=Array.from({length:12000},(_,i)=>box(i/10,0,0,.1,1,1));const start=performance.now();const ordered=S.order(ps);assert.equal(ordered.length,12000);assert.equal(ordered[0].x,0);assert.equal(ordered.at(-1).x,1199.9);console.log('12000-box ordering ms:',Math.round(performance.now()-start));
});
console.log(groups+' end-door groups passed.');

