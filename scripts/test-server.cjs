'use strict';
const {spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path'),net=require('node:net'),fs=require('node:fs');
const root=path.join(__dirname,'..');
async function freePort(){const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
async function checkBrand(priv){
 const port=await freePort(),proc=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,PORT:String(port),PRIVATE_BRAND:String(priv)},stdio:['ignore','pipe','pipe']});
 try{
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('server startup timeout')),10000);proc.stdout.on('data',b=>{if(String(b).includes('running')){clearTimeout(timer);resolve();}});proc.on('error',reject);proc.on('exit',code=>{clearTimeout(timer);reject(new Error('server exited '+code));});});
  const origin='http://127.0.0.1:'+port,r=await fetch(origin),html=await r.text();assert.equal(r.status,200);assert.match(r.headers.get('cache-control'),/no-store/);
  const expectedLogo=priv&&fs.existsSync(path.join(root,'assets/logo.png'))?'assets/logo.png':'assets/logo.jpg';assert.ok(html.includes(expectedLogo));
  for(const file of ['geometry-core.js','loading-sequence.js','result-audit.js','optimizer-service.js','optimizer-worker.js','scene-kit.js','refinement.css','vendor/three.min.js','vendor/OrbitControls.js']){const r=await fetch(origin+'/'+file);assert.equal(r.status,200,file);assert.ok((await r.text()).length>100);}
  assert.equal((await (await fetch(origin+'/health')).json()).status,'ok');assert.equal((await (await fetch(origin+'/api/version')).json()).version,'20261212A');
  assert.equal((await fetch(origin+'/.env')).status,404);
  console.log('PASS HTTP assets, health, version, brand',priv?'private/fallback':'SEAN');
 }finally{proc.kill();}
}
(async()=>{await checkBrand(false);await checkBrand(true);})().catch(e=>{console.error(e);process.exitCode=1;});
