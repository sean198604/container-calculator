'use strict';
const {Worker}=require('node:worker_threads'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const bootstrap=`const {parentPort,workerData}=require('node:worker_threads'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');global.self=global;global.addEventListener=()=>{};global.postMessage=v=>parentPort.postMessage(v);global.importScripts=(...files)=>files.forEach(f=>vm.runInThisContext(fs.readFileSync(path.join(workerData,f),'utf8'),{filename:f}));importScripts('optimizer-worker.js');parentPort.on('message',data=>self.onmessage({data}));`;
function run(req){return new Promise((resolve,reject)=>{const w=new Worker(bootstrap,{eval:true,workerData:root});const timer=setTimeout(()=>{w.terminate();reject(new Error('worker timeout'));},10000);w.on('error',e=>{clearTimeout(timer);reject(e);});w.on('message',v=>{if(v.progress)return;clearTimeout(timer);w.terminate();resolve(v);});w.postMessage(req);});}
(async()=>{
 const req={mode:'known',containers:[{L:100,W:100,H:100,maxWeight:100}],config:{marginPct:0,doorClearCm:0},units:[{L:20,W:20,H:20,qty:5,weight:2}]};
 let r=await run(req);assert.equal(r.result.totalCounts[0],5);console.log('PASS browser worker entrypoint computes Mode A');
 r=await run({...req,units:[{L:-1,W:20,H:20,qty:1}]});assert.match(r.error,/尺寸|dimensions/);console.log('PASS worker validation error is returned');
 const w=new Worker(bootstrap,{eval:true,workerData:root});w.postMessage(req);await w.terminate();r=await run(req);assert.equal(r.result.totalCounts[0],5);console.log('PASS terminated worker can be replaced');
 r=await run({kind:'pallet',input:{itemL:150,itemW:100,itemH:80,itemWeightG:200,targetQty:24,wall:5,maxLoadKg:15,palletType:'EU',containerType:'40HQ',overhang:0,cartonMaxStack:Infinity,pattern:'auto'}});assert.ok(r.result.candidates[0].cont.totalPCS>0);console.log('PASS browser worker entrypoint computes Mode B');
})().catch(e=>{console.error(e);process.exitCode=1;});
