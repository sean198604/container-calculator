'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),out=path.join(root,'deploy');
const files=['index.html','app.js','pallet-optimizer.js','geometry-core.js','loading-sequence.js','result-audit.js','optimizer-service.js','optimizer-worker.js','scene-kit.js','export-viewer.js','refinement.css','lib-loader.js','version.json','assets/logo.jpg','vendor/three.min.js','vendor/OrbitControls.js','vendor/LICENSE.three.txt'];
for(const file of files){const target=path.join(out,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.join(root,file),target);}
for(const file of files)if(!fs.readFileSync(path.join(root,file)).equals(fs.readFileSync(path.join(out,file))))throw new Error('Static copy differs: '+file);
console.log('Static deploy synchronized: '+files.length+' files');
