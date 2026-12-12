'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),release=path.resolve(process.argv[2]||path.join(root,'release'));
const staticFiles=['index.html','app.js','pallet-optimizer.js','geometry-core.js','loading-sequence.js','result-audit.js','optimizer-service.js','optimizer-worker.js','scene-kit.js','export-viewer.js','refinement.css','lib-loader.js','version.json','assets/logo.jpg','vendor/three.min.js','vendor/OrbitControls.js','vendor/LICENSE.three.txt'];
const files=[...staticFiles,'README.md','CHANGELOG.md','ALGORITHM_SUMMARY.md','TEST_REPORT.md','RECHECK_20261211B.md','END_DOOR_20261212A.md','server.js','package.json','package-lock.json','Dockerfile','docker-compose.yml','docker-compose.network.yml','.gitignore','.dockerignore','lib/version.js','scripts/gen-version.js','scripts/build-static.cjs','scripts/stage-release.cjs','scripts/test-physical.cjs','scripts/audit-context.cjs','scripts/test-audit.cjs','scripts/test-stale.cjs','scripts/test-end-door.cjs','scripts/reproduce-audit.cjs','scripts/test-set-load.js','scripts/test-worker.cjs','scripts/test-server.cjs','scripts/render-check.html',...staticFiles.map(f=>'deploy/'+f)];
for(const kind of ['github','server']){
 const dest=path.join(release,kind,'container-calculator');fs.mkdirSync(dest,{recursive:true});
 const list=kind==='server'?[...files,'assets/logo.png']:files;
 const hashes=[];
 for(const file of list){const data=fs.readFileSync(path.join(root,file)),target=path.join(dest,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);hashes.push(crypto.createHash('sha256').update(data).digest('hex')+'  '+file);}
 fs.writeFileSync(path.join(dest,'MANIFEST.sha256'),hashes.join('\n')+'\n');
 if(kind==='github'&&fs.existsSync(path.join(dest,'assets/logo.png')))throw new Error('Private logo in public package');
 console.log(kind+': '+list.length+' verified source files -> '+dest);
}
