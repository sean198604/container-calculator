'use strict';
// Only definitions are evaluated; the worker never boots the DOM/renderer.
self.window=self;
self.document={addEventListener(){},getElementById(){return null;},querySelectorAll(){return [];},readyState:'loading'};
importScripts('geometry-core.js','loading-sequence.js','result-audit.js','app.js','optimizer-service.js','pallet-optimizer.js');
self.onmessage=e=>{
  try {self.postMessage({result:e.data.kind==='pallet'?PalletOptimizer.compute(e.data.input):calculatePlan(e.data,detail=>self.postMessage({progress:detail}))});}
  catch(error){self.postMessage({error:error.message||String(error)});}
};
