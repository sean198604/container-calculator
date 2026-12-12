/* Shared Three r128 presentation. Dimensions always come from verified placements. */
window.SceneKit=(function(){
  let unitBox;
  function roundedBox(){
    if(unitBox)return unitBox;
    const g=new THREE.BoxGeometry(1,1,1,4,4,4),a=g.attributes.position;
    const p=new THREE.Vector3(),q=new THREE.Vector3(),n=new THREE.Vector3(),r=.018;
    for(let i=0;i<a.count;i++){
      p.fromBufferAttribute(a,i);q.set(Math.max(-.5+r,Math.min(.5-r,p.x)),Math.max(-.5+r,Math.min(.5-r,p.y)),Math.max(-.5+r,Math.min(.5-r,p.z)));
      n.subVectors(p,q).normalize();p.copy(q).addScaledVector(n,r);a.setXYZ(i,p.x,p.y,p.z);
    }
    g.computeVertexNormals();g.userData.shared=true;unitBox=g;return g;
  }
  function material(color,options={}){return new THREE.MeshStandardMaterial({color:new THREE.Color(color).convertSRGBToLinear(),roughness:.62,metalness:.06,...options});}
  function dispose(object){
    const geometries=new Set(),materials=new Set(),textures=new Set();
    object.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!o.geometry.userData.shared)geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
    if(object.parent)object.parent.remove(object);
  }
  function clear(group){for(const o of [...group.children])dispose(o);group.userData.cargo=null;}
  function setup(scene,renderer,scale=1000){
    scene.background=new THREE.Color('#f4f5f7');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.outputEncoding=THREE.sRGBEncoding;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    scene.add(new THREE.HemisphereLight(0xffffff,0xb7c0cc,.65));
    const sun=new THREE.DirectionalLight(0xfff8ef,1.25);sun.position.set(scale*.3,scale,scale*.7);sun.castShadow=true;
    sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-scale;sun.shadow.camera.right=scale;sun.shadow.camera.top=scale;sun.shadow.camera.bottom=-scale;
    sun.shadow.camera.near=.1;sun.shadow.camera.far=scale*5;sun.shadow.normalBias=scale*.00025;sun.shadow.bias=-.00015;
    scene.add(sun);scene.add(sun.target);
    const fill=new THREE.DirectionalLight(0xd9e7ff,.4);fill.position.set(-scale,scale*.4,-scale);scene.add(fill);
    return sun;
  }
  function box(group,x,y,z,L,H,W,color,options={}){
    const mesh=new THREE.Mesh(roundedBox(),material(color,options));mesh.position.set(x,y,z);mesh.scale.set(L,H,W);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
  }
  function cargo(group,records){
    if(!records.length){group.userData.cargo=null;return;}
    const mesh=new THREE.InstancedMesh(roundedBox(),material('#ffffff'),records.length);
    mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;
    const dummy=new THREE.Object3D(),original=[];
    records.forEach((r,i)=>{dummy.position.set(r.x,r.y,r.z);dummy.scale.set(r.L*.988,r.H*.988,r.W*.988);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,new THREE.Color(r.color).convertSRGBToLinear());original.push(dummy.matrix.clone());});
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.userData={pickable:true,records,original,shown:records.length};
    group.add(mesh);group.userData.cargo=mesh;return mesh;
  }
  function showCount(group,count){const m=group.userData.cargo;if(!m)return;const n=Math.max(0,Math.min(m.userData.records.length,Math.round(count)));m.count=n;m.userData.shown=n;}
  function picked(hit){
    const m=hit?.object;if(!m?.isInstancedMesh||hit.instanceId==null)return null;
    if(hit.instanceId>=m.count)return null;
    const r=m.userData.records[hit.instanceId];if(!r)return null;
    return {geometry:m.geometry,position:new THREE.Vector3(r.x,r.y,r.z),scale:new THREE.Vector3(r.L,r.H,r.W),userData:r.meta};
  }
  function frame(camera,controls,L,H,W,center=new THREE.Vector3(),mode='iso'){
    const direction=mode==='top'?new THREE.Vector3(.001,1,.001):mode==='front'?new THREE.Vector3(1,0,0):mode==='side'?new THREE.Vector3(0,0,1):new THREE.Vector3(1.15,.9,1.55).normalize();
    camera.position.copy(center).add(direction);camera.lookAt(center);camera.updateMatrixWorld();
    const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);
    const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));let distance=0;
    for(const x of [-L/2,L/2])for(const y of [-H/2,H/2])for(const z of [-W/2,W/2]){
      const v=new THREE.Vector3(x,y,z),depth=v.dot(direction);
      distance=Math.max(distance,Math.abs(v.dot(up))/tan+depth,Math.abs(v.dot(right))/(tan*camera.aspect)+depth);
    }
    distance*=1.22;camera.near=Math.max(.01,distance/1000);camera.far=distance*25;
    camera.position.copy(center).addScaledVector(direction,distance);camera.updateProjectionMatrix();controls.target.copy(center);controls.minDistance=Math.min(L,H,W)*.2;controls.maxDistance=distance*5;controls.update();
  }
  function sign(group,text,x,y,z,W){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=72;
    const ctx=canvas.getContext('2d');ctx.fillStyle='rgba(255,255,255,.95)';ctx.fillRect(0,0,512,72);
    ctx.fillStyle='#35506b';ctx.font='600 25px "Microsoft YaHei", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,36);
    const texture=new THREE.CanvasTexture(canvas);texture.encoding=THREE.sRGBEncoding;
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false,toneMapped:false}));sprite.position.set(x,y,z);sprite.scale.set(W,W*72/512,1);sprite.renderOrder=10;group.add(sprite);
  }
  function setCutaway(group,on){if(group?.userData.cutawayWalls)group.userData.cutawayWalls.visible=!on;}
  function container(group,L,W,H){
    const t=Math.max(1.5,W*.012),steel='#b8c3d0';
    box(group,L/2,-t/2,W/2,L,t,W,'#c1c7cd',{roughness:.9});
    box(group,-t/2,H/2,W/2,t,H,W,'#d3dbe3',{roughness:.78});
    // The far side is a full wall. Only the near side and roof are cut away.
    box(group,L/2,H/2,-t/2,L,H,t,'#d3dbe3');
    for(let x=t*3;x<L;x+=t*7)box(group,x,H/2,0,t*.5,H*.96,t*.65,'#c0cbd5');
    const walls=new THREE.Group();group.add(walls);group.userData.cutawayWalls=walls;
    box(walls,L/2,H/2,W+t/2,L,H,t,'#d3dbe3');
    for(let x=t*3;x<L;x+=t*7)box(walls,x,H/2,W+t,t*.5,H*.96,t*.65,'#c0cbd5');
    box(walls,L/2,H+t/2,W/2,L,t,W,'#d3dbe3');walls.visible=false;
    for(const x of [0,L])for(const z of [0,W])box(group,x,H/2,z,t,H,t,steel,{metalness:.45,roughness:.35});
    for(const z of [0,W])box(group,L/2,H,z,L,t,t,steel,{metalness:.45,roughness:.35});
    for(const x of [0,L])box(group,x,H,W/2,t,t,W,steel,{metalness:.45,roughness:.35});
    // Two doors are hinged on the SHORT end at x=L, opened outwards.
    const doors=new THREE.Group();doors.userData={endDoors:true,planeX:L};group.add(doors);
    for(const side of [1,-1]){
      const leaf=new THREE.Group();leaf.position.set(L,0,side===1?0:W);leaf.rotation.y=side*1.85;doors.add(leaf);
      box(leaf,0,H/2,side*W/4,t*.8,H-t,W/2-t,'#c2cdda',{metalness:.2,roughness:.55});
      for(const f of [.12,.37])box(leaf,t*.65,H/2,side*W*f,t*.45,H*.9,t*.45,'#788b9e',{metalness:.65,roughness:.3});
      for(const y of [H*.2,H*.8])box(leaf,t*.7,y,side*W/4,t*.5,t*1.1,W*.35,'#8c9dad');
    }
    sign(group,'柜内深处 / CLOSED END',0,H*1.12,W/2,W*.95);
    sign(group,'端门 / END DOORS',L+W*.12,H*1.12,W/2,W*.85);
    const arrow=new THREE.ArrowHelper(new THREE.Vector3(1,0,0),new THREE.Vector3(L*.2,-t*.3,W*1.16),L*.6,0x4b839f,W*.12,W*.06);group.add(arrow);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(L*6,W*14),new THREE.ShadowMaterial({opacity:.12}));
    ground.rotation.x=-Math.PI/2;ground.position.set(L/2,-t*1.2,W/2);ground.receiveShadow=true;group.add(ground);
  }
  return {setup,material,box,cargo,showCount,picked,frame,container,setCutaway,dispose,clear};
})();
