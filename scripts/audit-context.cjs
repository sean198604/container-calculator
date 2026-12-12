'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function createContext(root=path.join(__dirname,'..')){
 const c={console,performance,setTimeout,clearTimeout,window:null,location:{host:'test.local',protocol:'http:'},alert(){},document:{readyState:'loading',addEventListener(){},getElementById(){return null;},querySelector(){return null;},querySelectorAll(){return [];}}};
 c.window=c;c.addEventListener=()=>{};vm.createContext(c);
 for(const f of ['geometry-core.js','loading-sequence.js','app.js','optimizer-service.js','pallet-optimizer.js','result-audit.js'])if(fs.existsSync(path.join(root,f)))vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
 return c;
}
module.exports={createContext};
