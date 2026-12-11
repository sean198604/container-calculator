// =====================================================================
// Mode B — Item → Carton → Pallet Multi-Stage Linkage Optimizer
// ---------------------------------------------------------------------
// ISOLATED MODULE: window.PalletOptimizer
//   * Does NOT touch any Mode A (legacy mixed-carton) logic in app.js.
//   * All Mode B DOM ids are prefixed with "b" to avoid collisions.
//   * Reuses the global THREE / THREE.OrbitControls already loaded by
//     index.html (Three.js r128 from CDN).
// =====================================================================
(function () {
  'use strict';

  // ---------- International Pallet Specs (strict, mm) ----------
  const PALLETS = {
    US: { key: 'US', name: 'US GMA',     L: 1219, W: 1016, baseH: 150 },
    UK: { key: 'UK', name: 'UK Standard', L: 1200, W: 1000, baseH: 150 },
    EU: { key: 'EU', name: 'Euro EPAL',  L: 1200, W: 800,  baseH: 144 },
    AU: { key: 'AU', name: 'Australia',  L: 1165, W: 1165, baseH: 150 },
    JP: { key: 'JP', name: 'Japan T11',  L: 1100, W: 1100, baseH: 150 }
  };

  // ---------- Container interior specs (mm) + max payload (kg) ----------
  const CONTAINERS_B = {
    '40HQ': { key: '40HQ', name: "40' HQ", interior: { l: 12032, w: 2352, h: 2698 }, maxPayload: 26500 },
    '40GP': { key: '40GP', name: "40' GP", interior: { l: 12032, w: 2352, h: 2393 }, maxPayload: 26700 },
    '20GP': { key: '20GP', name: "20' GP", interior: { l: 5898,  w: 2352, h: 2393 }, maxPayload: 28200 }
  };

  const PALETTE = ['#5B9BD5','#6BBF8A','#D4A04A','#D07882','#8FAED4',
                   '#E8A84C','#55B8A0','#D48F6A','#A0C76E','#C4A060',
                   '#7E9BD5','#B5C76E'];

  // ---------- Module state ----------
  const state = {
    candidates: [],     // Top 10 computed container setups
    selected: null,     // currently selected candidate
    scenes: null,       // {carton:{...}, pallet:{...}}
    bActive: false,     // Mode B currently visible (drives render loop)
    rafId: null         // active requestAnimationFrame handle (null = no loop running)
  };

  // ---------- i18n bridge (reuse app.js global t/I18N/LANG) ----------
  const _t = (typeof t === 'function') ? t : (k) => k;

  // =====================================================================
  // STAGE 1 — Single Item -> Carton (inner & outer dims)
  // =====================================================================
  function genCartonCandidates(inp) {
    const { itemL, itemW, itemH, itemWeightG, targetQty, wall, maxLoadKg, allowSide, allowInvert } = inp;
    const Q = targetQty;

    // Allowed product orientation assignments (X,Y,Z) -> (dx,dy,dz)
    let perms;
    if (allowSide) {
      // Full rotation: all 6 permutations of the 3 dims
      const d = [itemL, itemW, itemH];
      perms = [
        [d[0], d[1], d[2]], [d[0], d[2], d[1]], [d[1], d[0], d[2]],
        [d[1], d[2], d[0]], [d[2], d[0], d[1]], [d[2], d[1], d[0]]
      ];
    } else {
      // Side-loading locked: product height (itemH) stays vertical (Z).
      // Footprint (X,Y) uses itemL × itemW in either order.
      // Inversion unticked only forbids 180° flip, which is moot when Z is fixed.
      perms = [[itemL, itemW, itemH], [itemW, itemL, itemH]];
    }
    // de-duplicate permutations
    const seen = new Set();
    const uniqPerms = [];
    perms.forEach(p => { const k = p.join(','); if (!seen.has(k)) { seen.add(k); uniqPerms.push(p); } });

    const boxNetKg = Q * itemWeightG / 1000;
    const boxTareKg = inp.cartonTareKg ?? 0.5; // fixed 500g carton tare
    const boxGrossKg = boxNetKg + boxTareKg;

    // Ergonomic safety interlock: discard if gross mass exceeds limit
    if (boxGrossKg > maxLoadKg) {
      // still return empty so UI can show a warning
      return { candidates: [], boxGrossKg, overLimit: true };
    }

    const out = [];
    const outerSeen = new Set();
    for (let nx = 1; nx <= Q; nx++) {
      if (Q % nx !== 0) continue;
      const r1 = Q / nx;
      for (let ny = 1; ny <= r1; ny++) {
        if (r1 % ny !== 0) continue;
        const nz = r1 / ny;
        for (const p of uniqPerms) {
          const dx = p[0], dy = p[1], dz = p[2];
          const innerL = nx * dx, innerW = ny * dy, innerH = nz * dz;
          const outerL = innerL + 2 * wall;
          const outerW = innerW + 2 * wall;
          const outerH = innerH + 2 * wall;
          const vol = outerL * outerW * outerH;
          const key = [outerL, outerW, outerH].join('x');
          if (outerSeen.has(key)) continue;
          outerSeen.add(key);
          out.push({
            nx, ny, nz,
            inner: { l: innerL, w: innerW, h: innerH },
            outer: { l: outerL, w: outerW, h: outerH },
            boxWeight: boxGrossKg,tareKg:boxTareKg,
            volume: vol
          });
        }
      }
    }
    // Prefer denser (smaller-volume) cartons, keep a workable set
    out.sort((a, b) => a.volume - b.volume);
    return { candidates: out, boxGrossKg, overLimit: false };
  }

  // =====================================================================
  // STAGE 2 — Carton -> Pallet unit load (堆叠模式枚举)
  // =====================================================================
  // 堆叠模式枚举：
  //   column   列阵 (0°/90° 规则阵列)
  //   interlock交错 (Interlocking) — 相邻行错位 L/2，提升稳定性与边角填充
  //   pinwheel 风车 (Pinwheel)     — 行内交替 L/W 朝向，适配 L≠W 箱体
  // overhang: 允许纸箱边缘溢出托盘(mm, 0~20)；等效可用托盘尺寸 +2*overhang
  function evalPallet(carton, pallet, containerInteriorH, opt={}) {
    const G=PackingGeometry,oh=opt.overhang||0;
    const L=carton.outer.l,W=carton.outer.w,H=carton.outer.h;
    const maxLayers=Math.max(0,Math.min(Math.floor((containerInteriorH-pallet.baseH+1e-7)/H),opt.cartonMaxStack??Infinity));
    const kinds=opt.pattern==='auto'||!opt.pattern?['column','interlock','pinwheel']:[opt.pattern];
    let best={layerPlacements:[],kind:kinds[0],oL:L,oW:W};
    for(const [oL,oW] of [[L,W],[W,L]]) for(const kind of kinds) {
      const ps=G.layerPattern(oL,oW,pallet.L+oh*2,pallet.W+oh*2,kind);
      if(ps.length>best.layerPlacements.length)best={layerPlacements:ps,kind,oL,oW};
    }
    const perLayer=best.layerPlacements.length;
    const tare=opt.palletTareKg??25,capacity=opt.palletMaxLoadKg??1000;
    const cap=Math.min(perLayer*maxLayers,carton.boxWeight>0?Math.floor((capacity+1e-7)/carton.boxWeight):Infinity);
    if(cap>G.MAX_BOXES)throw new Error('每托盘超过 12000 箱，请使用更大的外箱。 / Too many cartons per pallet.');
    const placements=[];
    for(let z=0;z<maxLayers&&placements.length<cap;z++)for(const q of best.layerPlacements){
      if(placements.length>=cap)break;
      placements.push({...q,x:q.x-oh,y:q.y-oh,z:pallet.baseH+z*H,H,layer:z+1});
    }
    const layers=placements.length?Math.ceil(placements.length/perLayer):0;
    return {...best,perLayer,layers,perPallet:placements.length,placements,
      palletHeight:pallet.baseH+layers*H,palletWeight:placements.length*carton.boxWeight+tare,
      cargoWeight:placements.length*carton.boxWeight,palletTareKg:tare,palletMaxLoadKg:capacity,
      pattern:(best.oL===L?'0°':'90°')+'·'+({column:'列阵',interlock:'行间错位',pinwheel:'风车'}[best.kind]),patternType:best.kind,
      cols:Math.floor((pallet.L+2*oh)/best.oL),rows:Math.floor((pallet.W+2*oh)/best.oW)};
  }
  function evalContainer(pl,pallet,container,Q,cartonMaxStack,overhang=0){
    if(!pl.perPallet||pl.palletHeight>container.interior.h+1e-7)return null;
    const C=container.interior,PL=pallet.L+2*overhang,PW=pallet.W+2*overhang;
    const a=PackingGeometry.layerPattern(PL,PW,C.l,C.w),b=PackingGeometry.layerPattern(PW,PL,C.l,C.w);
    const base=a.length>=b.length?a:b;
    const maxByWeight=pl.palletWeight>0?Math.floor((container.maxPayload+1e-7)/pl.palletWeight):base.length;
    const palletPlacements=base.slice(0,maxByWeight);
    const totalPallets=palletPlacements.length;
    if(!totalPallets)return null;
    // Double stacking needs a separate structural rating; height alone is insufficient.
    return {baseCount:base.length,stack:1,orientation:a.length>=b.length?'0°':'90°',palletPlacements,
      totalPallets,totalBoxes:totalPallets*pl.perPallet,totalPCS:totalPallets*pl.perPallet*Q,
      totalWeight:totalPallets*pl.palletWeight,fill:totalPallets*PL*PW*pl.palletHeight/(C.l*C.w*C.h)};
  }
  function validateInputB(inp){
    const positive=['itemL','itemW','itemH','maxLoadKg','palletMaxLoadKg'];
    for(const k of positive)if(!Number.isFinite(inp[k])||inp[k]<=0)throw new Error('尺寸与限重必须大于 0。 / Dimensions and load limits must be positive.');
    for(const k of ['itemL','itemW','itemH'])if(inp[k]<0.1||inp[k]>100000)throw new Error('单品尺寸须为 0.1–100000 mm。 / Item dimensions out of range.');
    for(const k of ['wall','itemWeightG','cartonTareKg','palletTareKg','overhang'])if(!Number.isFinite(inp[k])||inp[k]<0)throw new Error('重量、厚度与溢出量不能为负。 / Invalid mass, wall or overhang.');
    if(!Number.isInteger(inp.targetQty)||inp.targetQty<1||inp.targetQty>10000)throw new Error('单箱数量须为 1–10000 的整数。 / Enter 1–10000 items per carton.');
    if(inp.overhang>20||!['auto','column','interlock','pinwheel'].includes(inp.pattern))throw new Error('托盘参数无效。 / Invalid pallet options.');
    if(inp.cartonMaxStack!==Infinity&&(!Number.isInteger(inp.cartonMaxStack)||inp.cartonMaxStack<1))throw new Error('堆码层数须为正整数。 / Invalid stack limit.');
    if(!PALLETS[inp.palletType]||!CONTAINERS_B[inp.containerType])throw new Error('请选择有效载具。 / Invalid vehicle.');
  }

  // =====================================================================
  // ORCHESTRATOR — build Top 10 candidate container setups
  // =====================================================================
  function compute(inp) {
    inp={cartonTareKg:0.5,palletTareKg:25,palletMaxLoadKg:1000,...inp};
    validateInputB(inp);
    const stage1 = genCartonCandidates(inp);
    if (stage1.overLimit) {
      return ResultAudit.finishB(inp,{ overLimit: true, boxGrossKg: stage1.boxGrossKg, candidates: [] });
    }
    const pallet = PALLETS[inp.palletType];
    const container = CONTAINERS_B[inp.containerType];
    const built = [];
    for (const carton of stage1.candidates) {
      const palletLoad = evalPallet(carton, pallet, container.interior.h, {
        overhang: inp.overhang, cartonMaxStack: inp.cartonMaxStack, pattern: inp.pattern, palletTareKg:inp.palletTareKg,palletMaxLoadKg:inp.palletMaxLoadKg
      });
      if (palletLoad.perPallet <= 0) continue;
      const cont = evalContainer(palletLoad, pallet, container, inp.targetQty, inp.cartonMaxStack, inp.overhang);
      if (!cont) continue; // pruned by payload interlock
      built.push({
        carton, palletLoad, cont,
        pallet, container,
        overhang: inp.overhang, cartonMaxStack: inp.cartonMaxStack,
        signature: [
          carton.outer.l, carton.outer.w, carton.outer.h,
          palletLoad.perLayer, palletLoad.layers, cont.totalPallets, cont.totalPCS
        ].join('|')
      });
    }
    // de-duplicate identical setups, sort by total PCS desc, take Top 10
    const dedup = [];
    const sigSeen = new Set();
    built.forEach(c => { if (!sigSeen.has(c.signature)) { sigSeen.add(c.signature); dedup.push(c); } });
    dedup.sort((a, b) => b.cont.totalPCS - a.cont.totalPCS);
    return ResultAudit.finishB(inp,{ overLimit: false, candidates: dedup.slice(0, 10) });
  }

  // =====================================================================
  // 3D — Carton interior viewport
  // =====================================================================
  const S = 0.03; // mm -> scene unit

  function makeScene(canvas){
    const w=canvas.clientWidth||320,h=canvas.clientHeight||400,scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(36,w/h,.01,5000);
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});renderer.setSize(w,h,false);SceneKit.setup(scene,renderer,100);
    const controls=new THREE.OrbitControls(camera,canvas);controls.enableDamping=false;
    const group=new THREE.Group(),indicator=new THREE.Group();scene.add(group,indicator);
    const view={scene,camera,renderer,controls,group,indicator,canvas,userData:{size:null}};
    controls.addEventListener('change',()=>{if(state.bActive)renderer.render(scene,camera);});
    attachPick(view);return view;
  }

  // Raycaster hover pick + tooltip for a Mode B viewport
  function attachPick(view) {
    const el = view.renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, view.camera);
      const hits = raycaster.intersectObjects(view.group.children, true);
      let found = null;
      for (const h of hits) {
        if(h.object.isInstancedMesh){found=SceneKit.picked(h);if(found)break;continue;}
        let o = h.object;
        while (o && o !== view.group && !o.userData.pickable) o = o.parent;
        if (o && o.userData.pickable && o.visible) { found = o; break; }
      }
      setHighlightB(view, found);
      if (found) showTooltipB(e.clientX, e.clientY, found.userData);
      else hideTooltipB();
    });
    el.addEventListener('mouseleave', () => { setHighlightB(view, null); hideTooltipB(); });
  }

  function setHighlightB(view, mesh) {
    if (view.hlEdge) { view.group.remove(view.hlEdge); view.hlEdge.geometry.dispose(); view.hlEdge.material.dispose(); view.hlEdge = null; }
    if (!mesh){view.renderer.render(view.scene,view.camera);return;}
    const g = new THREE.EdgesGeometry(mesh.geometry);
    const m = new THREE.LineBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.95 });
    const le = new THREE.LineSegments(g, m);
    le.position.copy(mesh.position);
    le.scale.copy(mesh.scale);
    view.group.add(le);
    view.hlEdge = le;view.renderer.render(view.scene,view.camera);
  }

  function showTooltipB(x, y, d) {
    const tt = document.getElementById('tooltip');
    if (!tt) return;
    tt.style.display = 'block';
    tt.style.left = (x + 14) + 'px';
    tt.style.top = (y + 14) + 'px';
    const dim = d.dims ? `${formatNumber(d.dims[0])}×${formatNumber(d.dims[1])}×${formatNumber(d.dims[2])} mm` : '—';
    const wt = (d.weight && d.weight > 0) ? d.weight.toFixed(2) + ' kg' : _t('bTtNA');
    const loc = (d.layer != null && d.row != null && d.col != null)
      ? `${_t('layer')} ${d.layer} · ${_t('row')} ${d.row} · ${_t('col')} ${d.col}` : '';
    tt.innerHTML = `<div class="tt-title">📦 ${d.name || _t('bItem')}</div>
      <div class="tt-row"><span class="tt-k">${_t('bTtDim')}</span><span class="tt-v">${dim}</span></div>
      <div class="tt-row"><span class="tt-k">${_t('bTtWt')}</span><span class="tt-v">${wt}</span></div>
      ${loc ? `<div class="tt-row"><span class="tt-k">${_t('bTtPos')}</span><span class="tt-v">${loc}</span></div>` : ''}`;
  }

  function hideTooltipB() {
    const tt = document.getElementById('tooltip');
    if (tt) tt.style.display = 'none';
  }

  // Quick orthographic-like view switch for a Mode B viewport
  function setViewB(which,mode){
    const v=state.scenes?.[which],s=v?.userData.size;if(!s)return;
    SceneKit.frame(v.camera,v.controls,s.dx,s.dy,s.dz,new THREE.Vector3(),mode);v.renderer.render(v.scene,v.camera);
    document.querySelectorAll(`.vp-views [data-bview="${which}"]`).forEach(b=>b.classList.toggle('active',b.dataset.view===mode));
  }
  function updateIndicator(){}
  function clearGroup(g){SceneKit.clear(g);g.position.set(0,0,0);}
  function setGroundGrid(view,span,baseY){
    if(view.grid)SceneKit.dispose(view.grid);
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(span*2.2,span*2.2),new THREE.ShadowMaterial({opacity:.12}));
    floor.rotation.x=-Math.PI/2;floor.position.y=baseY-.03;floor.receiveShadow=true;view.grid=floor;view.scene.add(floor);
  }

  function drawCarton(view,cand){
    const g=view.group;clearGroup(g);view.hlEdge=null;
    const o=cand.carton.outer,inner=cand.carton.inner,{nx,ny,nz}=cand.carton;
    const L=o.l*S,H=o.h*S,W=o.w*S,wall=(o.l-inner.l)/2*S;
    const cardboard='#b9a389';
    SceneKit.box(g,0,-H/2+wall/2,0,L,wall,W,cardboard,{roughness:.95});
    SceneKit.box(g,-L/2+wall/2,0,0,wall,H,W,cardboard,{roughness:.95});
    SceneKit.box(g,0,0,-W/2+wall/2,L,H,wall,cardboard,{roughness:.95});
    const records=[],dx=inner.l/nx,dy=inner.w/ny,dz=inner.h/nz;
    for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)for(let y=0;y<ny;y++)records.push({
      x:(-inner.l/2+(x+.5)*dx)*S,y:(-inner.h/2+(z+.5)*dz)*S,z:(-inner.w/2+(y+.5)*dy)*S,
      L:dx*S,H:dz*S,W:dy*S,color:'#377bb5',meta:{name:_t('bItem'),dims:[dx,dy,dz],weight:(cand.carton.boxWeight-(cand.carton.tareKg??.5))/(nx*ny*nz),layer:z+1,row:y+1,col:x+1}});
    SceneKit.cargo(g,records);view.userData.size={dx:L,dy:H,dz:W};setGroundGrid(view,Math.max(L,W),-H/2);frameCamera(view);
  }
  function drawPallet(view,cand){
    const g=view.group;clearGroup(g);view.hlEdge=null;
    const p=cand.pallet,pl=cand.palletLoad,L=p.L*S,W=p.W*S,baseH=p.baseH*S,totalH=pl.palletHeight*S;
    const bottom=-totalH/2;
    // Timber deck, runners and fork openings stay within the actual base height.
    for(const x of [-.4,0,.4])for(const z of [-.38,0,.38])SceneKit.box(g,x*L,bottom+baseH/2,z*W,L*.12,baseH*.7,W*.2,'#9d825f',{roughness:.95});
    for(let i=0;i<5;i++)SceneKit.box(g,0,bottom+baseH*.9,(-.4+i*.2)*W,L,baseH*.2,W*.16,'#b69c76',{roughness:.9});
    for(const x of [-.4,0,.4])SceneKit.box(g,x*L,bottom+baseH*.08,0,L*.14,baseH*.16,W,'#ac916a',{roughness:.95});
    const records=pl.placements.map((q,i)=>({x:(q.x+q.L/2-p.L/2)*S,y:bottom+(q.z+q.H/2)*S,z:(q.y+q.W/2-p.W/2)*S,L:q.L*S,H:q.H*S,W:q.W*S,color:'#377bb5',
      meta:{name:'外箱 / Carton',dims:[q.L,q.W,q.H],weight:cand.carton.boxWeight,layer:q.layer,row:Math.floor(i%pl.perLayer)+1,col:1}}));
    SceneKit.cargo(g,records);view.userData.size={dx:L+2*(cand.overhang||0)*S,dy:totalH,dz:W+2*(cand.overhang||0)*S};
    setGroundGrid(view,Math.max(L,W),bottom);frameCamera(view);
  }
  function frameCamera(view){const s=view.userData.size;if(!s)return;SceneKit.frame(view.camera,view.controls,s.dx,s.dy,s.dz);view.renderer.render(view.scene,view.camera);}

  function ensureScenes() {
    if (state.scenes) return;
    if (!window.THREE) {            // Three.js not loaded yet / failed
      console.warn('[PalletOptimizer] THREE not available — 3D disabled');
      return;
    }
    const cartonCanvas = document.getElementById('carton3dCanvas');
    const palletCanvas = document.getElementById('pallet3dCanvas');
    state.scenes = {
      carton: makeScene(cartonCanvas),
      pallet: makeScene(palletCanvas)
    };
    new ResizeObserver(resizeScenes).observe(document.getElementById('modeBViewport'));
  }

  // Continuous render loop — REQUIRED so OrbitControls drag actually repaints
  // (without it the camera moves but nothing re-renders, making it look frozen).
  //
  // Robustness contract:
  //   * Driven solely by state.bActive. When false the loop self-terminates and
  //     clears state.rafId (no ghost frames, no leak).
  //   * startLoop() is a no-op if a loop is already running (rafId != null), so
  //     repeated A->B->A->B switches can never spawn duplicate loops AND can
  //     never fail to restart (the old loopStarted flag did the latter).
  function startLoop(){if(state.scenes)for(const v of Object.values(state.scenes))v.renderer.render(v.scene,v.camera);}
  function stopLoop(){state.bActive=false;}
  function resizeScenes(){
    if(!state.scenes)return;for(const v of Object.values(state.scenes)){
      const w=v.canvas.clientWidth,h=v.canvas.clientHeight;if(!w||!h)continue;
      v.camera.aspect=w/h;v.camera.updateProjectionMatrix();v.renderer.setSize(w,h,false);frameCamera(v);
    }
  }
  function resetViewB(which){const v=state.scenes?.[which];if(v)frameCamera(v);}

  // Export a single Mode B viewport as PNG (mirrors Mode A exportPNG).
  // preserveDrawingBuffer:true on the renderer guarantees a non-blank capture.
  function exportPNGB(which){
    if(!state.selected){alert('请先重新计算。 / Calculate first.');return;}
    const v=state.scenes?.[which];if(!v)return;setHighlightB(v,null);v.renderer.render(v.scene,v.camera);
    ExportViewer.open({title:which==='carton'?'外箱视图 / Carton view':'托盘视图 / Pallet view',image:v.renderer.domElement.toDataURL('image/png'),filename:which+'-plan.png'});
  }

  // =====================================================================
  // RENDER — summary + Top 10 table
  // =====================================================================
  function renderSummary(cand) {
    const el = document.getElementById('bSummary');
    const c = cand.carton, p = cand.palletLoad, ct = cand.cont, pl = cand.pallet, co = cand.container;
    const fillPct = (ct.fill * 100).toFixed(1);
    // KPI dashboard (Mode B) — reuse global renderKPI with target #kpiB
    if (typeof renderKPI === 'function') {
      const kpiCbm = co.interior.l * co.interior.w * co.interior.h / 1e9; // mm³ → m³
      renderKPI({
        fillRate: ct.fill,
        totalPcs: ct.totalPCS,pcsLabel:LANG==='zh'?'单品数量':'Total items',pcsUnit:'PCS',weightComplete:c.boxWeight>(c.tareKg??.5),fillLabel:LANG==='zh'?'整托包络 / 柜内容积':'pallet envelope / interior',
        totalCbm: kpiCbm * ct.fill,
        totalWeight: ct.totalWeight,
        maxWeight: (co.maxPayload && isFinite(co.maxPayload)) ? co.maxPayload : null,
        totalPallets: ct.totalPallets
      }, 'kpiB');
    }
    const fillCls = ct.fill >= 0.7 ? 'good' : (ct.fill >= 0.5 ? '' : 'warn');
    const patternName = p.patternType==='interlock'?_t('bPatternInterlock'):p.patternType==='pinwheel'?_t('bPatternPinwheel'):_t('bPatternColumn');
    el.classList.add('result-box');
    el.innerHTML = `
      <h4>${_t('bBestPlan')} · ${co.name} / ${pl.name}</h4>
      <div class="hint">已核对几何与数量一致性；载具参数须按实物确认。 / Geometry and counts checked; confirm actual equipment specifications.</div>
      ${c.boxWeight>(c.tareKg??.5)?'':'<div class="plan-warning">单品重量为 0，仅作空间估算，未核定实际载重。 / Zero item weight: spatial estimate only.</div>'}
      <div class="result-row"><span>${_t('bOuterDim')}</span><span class="val">${formatNumber(c.outer.l)}×${formatNumber(c.outer.w)}×${formatNumber(c.outer.h)} mm</span></div>
      <div class="result-row"><span>${_t('bOuterLayout')}</span><span class="val">${c.nx}×${c.ny}×${c.nz} (内 ${formatNumber(c.inner.l)}×${formatNumber(c.inner.w)}×${formatNumber(c.inner.h)})</span></div>
      <div class="result-row"><span>空托 / Tare · 载货上限 / Limit</span><span class="val">${p.palletTareKg} / ${p.palletMaxLoadKg} kg</span></div>
      <div class="result-row"><span>${_t('bBoxWt')}</span><span class="val">${c.boxWeight.toFixed(2)} kg</span></div>
      <div class="result-row"><span>${_t('bPerLayer')}</span><span class="val">${layerLabel(p)}</span></div>
      <div class="result-row"><span>${_t('bPatternMode')}</span><span class="val">${patternName}</span></div>
      <div class="result-row"><span>${_t('bOverStack')}</span><span class="val">${(cand.overhang||0)}mm / ${isFinite(cand.cartonMaxStack)?cand.cartonMaxStack+_t('wordLayer'):'∞'}</span></div>
      <div class="result-row"><span>${_t('bPerPallet')}</span><span class="val">${p.perPallet} ${_t('wordBox')}</span></div>
      <div class="result-row"><span>${_t('bPalletH')}</span><span class="val">${formatNumber(p.palletHeight)} mm</span></div>
      <div class="result-row"><span>${_t('bContPallets')}</span><span class="val">${ct.totalPallets} (堆叠 ${ct.stack}×, ${ct.orientation})</span></div>
      <div class="result-row"><span>${_t('bTotalBoxes')}</span><span class="val">${ct.totalBoxes} ${_t('wordBox')}</span></div>
      <div class="result-row good"><span>${_t('bTotalPCS')}</span><span class="val">${ct.totalPCS.toLocaleString()} PCS</span></div>
      <div class="result-row ${fillCls}"><span>${_t('bFillRate')}</span><span class="val">${fillPct}%</span></div>
      <div class="progress"><div class="progress-bar" style="width:${Math.min(100, fillPct)}%"></div></div>
      <div class="result-row"><span>${_t('bGrossWt')}</span><span class="val">${ct.totalWeight.toFixed(1)} / ${co.maxPayload} kg</span></div>
    `;
  }

  function layerLabel(p){const full=Math.floor(p.perPallet/p.perLayer),tail=p.perPallet%p.perLayer;return (full?full+'×'+p.perLayer:'0')+(tail?' + '+tail:'')+' = '+p.perPallet;}
  function renderTop10(list) {
    const wrap = document.getElementById('bTop10');
    if (!list.length) { wrap.innerHTML = '<div class="empty-state">' + _t('bNoPlan') + '</div>'; return; }
    // Champion badges: best fill / max PCS / most balanced box weight
    let iBestFill = 0, iBestPCS = 0, iBestBal = 0, bestFill = -1, bestPCS = -1;
    list.forEach((cand, i) => {
      if (cand.cont.fill > bestFill) { bestFill = cand.cont.fill; iBestFill = i; }
      if (cand.cont.totalPCS > bestPCS) { bestPCS = cand.cont.totalPCS; iBestPCS = i; }
    });
    const weights = list.map(c => c.carton.boxWeight).sort((a, b) => a - b);
    const med = weights[Math.floor(weights.length / 2)];
    let bestBal = Infinity;
    list.forEach((cand, i) => {
      const diff = Math.abs(cand.carton.boxWeight - med);
      if (diff < bestBal) { bestBal = diff; iBestBal = i; }
    });
    const badgeFor = (i) => {
      const bs = [];
      if (i === iBestFill) bs.push('<span class="rec-badge fill">' + _t('recFill') + '</span>');
      if (i === iBestPCS) bs.push('<span class="rec-badge max">' + _t('recMax') + '</span>');

      return bs.join('<br>');
    };
    let rows = '';
    list.forEach((cand, i) => {
      const ct = cand.cont, c = cand.carton;
      rows += `<tr data-idx="${i}" class="${i === 0 ? 'selected' : ''}">
        <td>${i + 1}${badgeFor(i) ? `<div class="badge-cell">${badgeFor(i)}</div>` : ''}</td>
        <td>${formatNumber(c.outer.l)}×${formatNumber(c.outer.w)}×${formatNumber(c.outer.h)}</td>
        <td>${layerLabel(cand.palletLoad)}</td>
        <td>${cand.palletLoad.perPallet}</td>
        <td>${ct.totalPallets}</td>
        <td>${ct.totalPCS.toLocaleString()}</td>
        <td>${(ct.fill * 100).toFixed(0)}%</td>
      </tr>`;
    });
    wrap.innerHTML = `<table class="matrix top10">
      <thead><tr><th>${_t('thNo')}</th><th>${_t('thCarton')}</th><th>${_t('thLayerPer')}</th><th>${_t('thPerPallet')}</th><th>${_t('thPallet')}</th><th>${_t('thPCS')}</th><th>${_t('thFill')}</th></tr></thead>
      <tbody>${rows}</tbody></table>`;
    wrap.querySelectorAll('tr[data-idx]').forEach(tr => {
      tr.addEventListener('click', () => {
        const idx = parseInt(tr.getAttribute('data-idx'), 10);
        selectCandidate(idx);
      });
    });
  }

  function selectCandidate(idx) {
    const cand = state.candidates[idx];
    if (!cand) return;
    state.selected = cand;
    document.querySelectorAll('#bTop10 tr[data-idx]').forEach(tr => {
      tr.classList.toggle('selected', parseInt(tr.getAttribute('data-idx'), 10) === idx);
    });
    renderSummary(cand);
    if (state.scenes) {
      drawCarton(state.scenes.carton, cand);
      drawPallet(state.scenes.pallet, cand);
    }
  }

  // =====================================================================
  // INPUT READ
  // =====================================================================
  function readInput() {
    const num = id => document.getElementById(id).value===''?NaN:Number(document.getElementById(id).value);
    const ms = parseFloat(document.getElementById('bCartonMaxStack').value);
    return {
      itemL: num('bItemL'), itemW: num('bItemW'), itemH: num('bItemH'),
      itemWeightG: num('bItemWeight'),
      targetQty: num('bTargetQty'),
      wall: num('bWall'),
      maxLoadKg: num('bMaxLoad'),
      cartonTareKg:num('bCartonTare'),palletTareKg:num('bPalletTare'),palletMaxLoadKg:num('bPalletMaxLoad'),
      allowSide: document.getElementById('bAllowSide').checked,
      allowInvert: document.getElementById('bAllowInvert').checked,
      palletType: document.getElementById('bPalletType').value,
      containerType: document.getElementById('bContainerType').value,
      overhang: num('bOverhang'),       // 边缘溢出 mm
      cartonMaxStack: document.getElementById('bCartonMaxStack').value===''?Infinity:ms, // 最大堆码层数
      pattern: document.getElementById('bPattern').value           // auto|column|interlock|pinwheel
    };
  }

  function updatePreviews() {
    const v = readInput();
    const pName = (PALLETS[v.palletType] || {}).name || '';
    const cName = (CONTAINERS_B[v.containerType] || {}).name || '';
    document.getElementById('bPrev1').textContent =
      `${_t('bPrevItem')} ${v.itemL}×${v.itemW}×${v.itemH}mm · ${v.targetQty}PCS · ${v.itemWeightG}g`;
    document.getElementById('bPrev2').textContent =
      `${_t('bPrevWall')} ${v.wall}mm · ${_t('bLimit')} ${v.maxLoadKg}kg · ${_t('bPrevOver')} ${v.overhang}mm · ${_t('bPrevStack')}${isFinite(v.cartonMaxStack)?v.cartonMaxStack:'∞'}${_t('bPrevLayer')}`;
    document.getElementById('bPrev3').textContent =
      `${pName} · ${cName}`;
  }

  // =====================================================================
  // PUBLIC OPTIMIZE
  // =====================================================================
  let workerB=null;
  let inputRevisionB=0;
  function invalidate(){
    inputRevisionB++;if(workerB)workerB.cancel();
    const had=!!state.selected||state.candidates.length;
    state.candidates=[];state.selected=null;
    if(!had)return;
    document.getElementById('kpiB').innerHTML='';document.getElementById('bTop10').innerHTML='';
    document.getElementById('bSummary').innerHTML='<div class="empty-state">输入已变更，请重新计算。 / Inputs changed; calculate again.</div>';
    if(state.scenes)for(const v of Object.values(state.scenes)){clearGroup(v.group);v.renderer.render(v.scene,v.camera);}
  }
  async function runOptimize() {
    if(workerB){workerB.cancel();return;}
    invalidate();const revision=inputRevisionB;
    const button=document.getElementById('bOptimize');
    try {
    const inp = readInput();validateInputB(inp);
    button.textContent='停止计算 / Stop';
    const res=await new Promise((resolve,reject)=>{
      const w=new Worker('optimizer-worker.js?v=20261211B');workerB=w;
      const finish=()=>{clearTimeout(timer);w.terminate();workerB=null;};
      const timer=setTimeout(()=>{finish();reject(new Error('计算超时 / Calculation timed out'));},60000);
      w.cancel=()=>{finish();reject(new Error('已停止 / Stopped'));};
      w.onerror=e=>{finish();reject(new Error(e.message));};
      w.onmessage=e=>{if(e.data.progress)return;finish();e.data.error?reject(new Error(e.data.error)):resolve(e.data.result);};
      w.postMessage({kind:'pallet',input:inp});
    });
    if(revision!==inputRevisionB)return;
    state.selected=null;document.getElementById('kpiB').innerHTML='';
    if(state.scenes)for(const v of Object.values(state.scenes)){clearGroup(v.group);v.renderer.render(v.scene,v.camera);}
    if (res.overLimit) {
      document.getElementById('bSummary').innerHTML =
        `<div class="result-box" style="border-color:#ef4444">
           <h4 style="color:#ef4444">${_t('bOverLimit')}</h4>
           <div class="result-row"><span>${_t('bBoxWt')}</span><span class="val">${res.boxGrossKg.toFixed(2)} kg</span></div>
           <div class="result-row"><span>${_t('bLimit')}</span><span class="val">${inp.maxLoadKg} kg</span></div>
           <div class="hint">${_t('bOverHint')}</div>
         </div>`;
      document.getElementById('bTop10').innerHTML = '';
      state.candidates = []; state.selected = null;
      return;
    }
    state.candidates = res.candidates;
    renderTop10(res.candidates);
    if (res.candidates.length) {
      selectCandidate(0);
      if(window.innerWidth<=960)document.getElementById('modeBViewport').scrollIntoView({behavior:'smooth',block:'start'});
    } else {
      document.getElementById('bSummary').innerHTML = '<div class="empty-state">' + _t('bNoPlan') + '</div>';
    }
    } catch(e){if(revision===inputRevisionB)alert(e.message);} finally {button.textContent=_t('bOptimize');}
  }

  // =====================================================================
  // MODE SWITCH + ACCORDION WIRING
  // =====================================================================
  function showMode(mode) {
    const a = document.getElementById('modeAView');
    const b = document.getElementById('modeBView');
    const btnA = document.getElementById('btnModeA');
    const btnB = document.getElementById('btnModeB');
    if (mode === 'B') {
      a.style.display = 'none';
      b.style.display = 'grid';
      btnB.classList.add('active'); btnA.classList.remove('active');
      state.bActive = true;
      if(typeof stopReplay==='function')stopReplay();
      if (!window.THREE) {
        // Three.js not ready yet — build the scenes as soon as it loads,
        // so an early Mode B click still gets a working 3D.
        window.addEventListener('three-ready', () => showMode('B'), { once: true });
        return;
      }
      ensureScenes();
      // canvases need a frame to get client size
      requestAnimationFrame(() => {
        resizeScenes();

        startLoop();   // robust: restarts on every B entry, never double-spawns
      });
    } else {
      b.style.display = 'none';
      a.style.display = 'grid';
      btnA.classList.add('active'); btnB.classList.remove('active');
      stopLoop();if(typeof onResize==='function')onResize();      // halt + clear rafId so a later B entry restarts cleanly
    }
  }

  function toggleAcc(id) {
    const body = document.getElementById(id + 'Body');
    const expanded = body.style.display !== 'none';
    body.style.display = expanded ? 'none' : 'block';
    document.getElementById(id + 'Edit').textContent = expanded ? _t('accExpand') : _t('collapse');
  }

  function bind() {
    for(const event of ['input','change'])document.getElementById('modeBView').addEventListener(event,e=>{if(e.target.closest('.panel:not(.panel-right)')){invalidate();updatePreviews();}});
    document.getElementById('btnModeA').addEventListener('click', () => showMode('A'));
    document.getElementById('btnModeB').addEventListener('click', () => showMode('B'));
    ['bAcc1', 'bAcc2', 'bAcc3'].forEach(id => {
      document.getElementById(id + 'Edit').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAcc(id);
      });
      document.getElementById(id + 'Head').addEventListener('click', () => toggleAcc(id));
    });
    ['bItemL','bItemW','bItemH','bItemWeight','bTargetQty','bWall','bMaxLoad',
     'bPalletType','bContainerType'].forEach(id => {
      document.getElementById(id).addEventListener('input', updatePreviews);
      document.getElementById(id).addEventListener('change', updatePreviews);
    });
    document.getElementById('bOptimize').addEventListener('click', runOptimize);
    // viewport toolbar: reset + PNG for each of the two 3D views
    document.getElementById('bCartonReset').addEventListener('click', () => resetViewB('carton'));
    document.getElementById('bCartonPng').addEventListener('click', () => exportPNGB('carton'));
    document.getElementById('bPalletReset').addEventListener('click', () => resetViewB('pallet'));
    document.getElementById('bPalletPng').addEventListener('click', () => exportPNGB('pallet'));
    window.addEventListener('resize', () => {
      if (document.getElementById('modeBView').style.display !== 'none') resizeScenes();
    });
    updatePreviews();
  }

  // re-render dynamic panels in the current language (called by app.js applyI18n)
  function rerender() {
    updatePreviews();
    if (state.candidates && state.candidates.length) renderTop10(state.candidates);
    if (state.selected) renderSummary(state.selected);
    ['bAcc1','bAcc2','bAcc3'].forEach(id => {
      const body = document.getElementById(id + 'Body');
      if (!body) return;
      const expanded = body.style.display !== 'none';
      const el = document.getElementById(id + 'Edit');
      if (el) el.textContent = expanded ? _t('accExpand') : _t('collapse');
    });
  }

  // expose
  window.PalletOptimizer = { compute, evalPallet, evalContainer, PALLETS, CONTAINERS_B, runOptimize, showMode, resetViewB, exportPNGB, setViewB, rerender, _state: state };
  // inline onclick="setViewB(...)" handlers in HTML resolve on window —
  // the IIFE would otherwise hide this function from them.
  window.setViewB = setViewB;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
