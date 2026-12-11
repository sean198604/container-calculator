'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),{createContext}=require('./audit-context.cjs');
const c=createContext(),nodes={loadMargin:{value:'0'},maxHeight:{value:''},containerType:{value:'40HQ'}};
c.document.getElementById=id=>nodes[id]||null;
for(const name of ['renderResultsKnown','renderResultsMax','renderResultsRatio','renderPlanWarnings','render3DContainer','setPackingBusy','showRatioBusy','clearScene','hideReplay','animate'])c[name]=()=>{};
let current,alerts=[];c.alert=msg=>alerts.push(msg);c.innerWidth=1200;
c.Worker=class{constructor(){current=this;}postMessage(req){this.req=structuredClone(req);}terminate(){this.terminated=true;}};
vm.runInContext("products=[{type:'standard',name:'A',L:60,W:40,H:30,qty:5,weight:2}];",c);
(async()=>{
 const pending=c.runOptimize();assert.ok(current.req);c.invalidatePlanA();await pending;assert.equal(vm.runInContext('lastResult',c),null);assert.equal(alerts.length,0);assert.ok(current.terminated);console.log('PASS stale: edited request is cancelled and cannot publish results');
 const next=c.runOptimize();current.onmessage({data:{result:c.calculatePlan(current.req)}});await next;assert.equal(vm.runInContext('lastResult.totalCounts[0]',c),5);console.log('PASS stale: new calculation completes after cancellation');
 nodes.maxHeight.value='-1';await c.runOptimize();assert.equal(vm.runInContext('lastResult',c),null);assert.ok(alerts.length);console.log('PASS stale: invalid recalculation removes previous result');
})().catch(e=>{console.error(e);process.exitCode=1;});
