/* Pure geometry and constraint checks shared by the browser, worker and tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PackingGeometry = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const EPS = 1e-5;
  const MAX_BOXES = 12000;
  const positive = n => Number.isFinite(n) && n > 0;
  const volume = p => p.L * p.W * p.H;
  function orientations(L, W, H, upright) {
    const list = upright ? [[L,W,H],[W,L,H]] : [[L,W,H],[L,H,W],[W,L,H],[W,H,L],[H,L,W],[H,W,L]];
    return list.filter((a,i) => list.findIndex(b => a.every((x,j) => x === b[j])) === i);
  }
  function validateInput(container, units) {
    if (!['L','W','H'].every(k => positive(container[k]) && container[k] <= 10000))
      throw new Error('集装箱尺寸必须为大于 0 的有限数值（最大 10000 cm）。 / Invalid container dimensions.');
    if (!units.length || units.length > 40) throw new Error('请输入 1–40 种货物。 / Enter 1–40 cargo types.');
    if (container.maxWeight != null && container.maxWeight !== Infinity && !positive(container.maxWeight))
      throw new Error('限重必须大于 0。 / Payload must be positive.');
    for (const u of units) {
      if (!['L','W','H'].every(k => positive(u[k]) && u[k]>=0.01 && u[k] <= 10000))
        throw new Error((u.productName || '货物') + '：长宽高须为 0.01–10000 cm。 / Invalid cargo dimensions.');
      if (u.weight != null && (!Number.isFinite(u.weight) || u.weight < 0))
        throw new Error('货物重量不能为负数或无限值。 / Invalid cargo weight.');
      if (u.qty != null && (!Number.isInteger(u.qty) || u.qty < 0 || u.qty > 1000000))
        throw new Error('数量须为 0–1000000 的整数；留空表示不限。 / Invalid quantity.');
      if (u.maxStack != null && u.maxStack !== Infinity && (!Number.isInteger(u.maxStack) || u.maxStack < 1))
        throw new Error('最大堆码层数必须为正整数。 / Invalid stack limit.');
    }
  }
  function usable(container, cfg = {}) {
    if(cfg.marginPct!=null&&(!Number.isFinite(cfg.marginPct)||cfg.marginPct<0||cfg.marginPct>5))throw new Error('Invalid margin (0–5%).');
    if(cfg.doorClearCm!=null&&(!Number.isFinite(cfg.doorClearCm)||cfg.doorClearCm<0))throw new Error('Invalid door clearance.');
    if(cfg.supportRatio!=null&&cfg.supportRatio!==1)throw new Error('Full support is required.');
    const margin = Math.max(0, Math.min(5, cfg.marginPct || 0)) / 100;
    return {L:container.L*(1-margin)-(cfg.doorClearCm||0), W:container.W*(1-margin), H:container.H*(1-margin)};
  }
  function intersects(a,b) {
    return a.x < b.x+b.L-EPS && b.x < a.x+a.L-EPS &&
      a.y < b.y+b.W-EPS && b.y < a.y+a.W-EPS &&
      a.z < b.z+b.H-EPS && b.z < a.z+a.H-EPS;
  }
  function intersectionArea(a,b) {
    return Math.max(0,Math.min(a.x+a.L,b.x+b.L)-Math.max(a.x,b.x)) *
      Math.max(0,Math.min(a.y+a.W,b.y+b.W)-Math.max(a.y,b.y));
  }
  class PlacementIndex {
    constructor(bounds) { this.cell = Math.max(10,bounds.L/80,bounds.W/30); this.cells = new Map(); }
    keys(p) {
      const keys=[];
      for(let x=Math.floor(p.x/this.cell);x<=Math.floor((p.x+p.L-EPS)/this.cell);x++)
        for(let y=Math.floor(p.y/this.cell);y<=Math.floor((p.y+p.W-EPS)/this.cell);y++) keys.push(x+':'+y);
      return keys;
    }
    add(p) { for(const key of this.keys(p)) { if(!this.cells.has(key)) this.cells.set(key,[]); this.cells.get(key).push(p); } }
    query(p) { const found=new Set(); for(const key of this.keys(p)) for(const box of this.cells.get(key)||[]) found.add(box); return [...found]; }
  }
  // Rebuild metadata from the SKU, never from the first item in a shared shape.
  function check(container, units, proposals, cfg = {}) {
    validateInput(container,units);
    const bounds=usable(container,cfg), byId=new Map(units.map((u,i)=>[u.unitIdx ?? i,u]));
    const index=new PlacementIndex(bounds), accepted=[], rejected=[], counts={};
    const supportRequired=cfg.supportRatio ?? 1;
    let mass=0, unknownWeightCount=0;
    const ordered=proposals.slice().sort((a,b)=>a.z-b.z||a.x-b.x||a.y-b.y);
    for(const raw of ordered) {
      const u=byId.get(raw.unitIdx);
      let reason='';
      const p={...raw};
      if(!u) reason='sku';
      else if(!['x','y','z','L','W','H'].every(k=>Number.isFinite(p[k])) || !['L','W','H'].every(k=>p[k]>0)) reason='dimension';
      else if(p.x < -EPS || p.y < -EPS || p.z < -EPS || p.x+p.L>bounds.L+EPS || p.y+p.W>bounds.W+EPS || p.z+p.H>bounds.H+EPS) reason='bounds';
      else if(!orientations(u.L,u.W,u.H,u.uprightOnly).some(d=>[p.L,p.W,p.H].every((v,i)=>Math.abs(v-d[i])<EPS))) reason='orientation';
      else if((counts[p.unitIdx]||0)>=(u.qty ?? Infinity)) reason='quantity';
      else if(accepted.length>=MAX_BOXES) reason='capacity';
      if(reason) { rejected.push({box:raw,reason}); continue; }
      Object.assign(p,{weight:u.weight||0,productIdx:u.productIdx,productName:u.productName||'',name:u.subName||u.productName||'',color:u.color||'#527FA4',type:u.type||'standard',stackMeta:u.stackMeta||null});
      const nearby=index.query(p);
      if(nearby.some(q=>intersects(p,q))) reason='overlap';
      const parents=p.z>EPS ? nearby.filter(q=>Math.abs(q.z+q.H-p.z)<EPS && intersectionArea(p,q)>EPS) : [];
      const supported=p.z<=EPS ? 1 : parents.reduce((s,q)=>s+intersectionArea(p,q),0)/(p.L*p.W);
      if(!reason && supported+EPS<supportRequired) reason='support';
      // A lower box limits the total layers resting on it, including other SKUs.
      const parentBudget=parents.reduce((m,q)=>Math.min(m,q.stackBudget-1),Infinity);
      if(!reason && parentBudget<1) reason='stack';
      if(!reason && mass+p.weight>(container.maxWeight ?? Infinity)+EPS) reason='weight';
      if(reason) { rejected.push({box:raw,reason}); continue; }
      p.stackBudget=Math.min(u.maxStack ?? Infinity,parentBudget);
      p.supportRatio=supported;
      counts[p.unitIdx]=(counts[p.unitIdx]||0)+1;
      mass+=p.weight;
      if(!(u.weight>0)) unknownWeightCount++;
      accepted.push(p); index.add(p);
    }
    return {placements:accepted,rejected,counts,totalWeight:mass,unknownWeightCount,bounds};
  }
  function grid2D(L,W,spanL,spanW,shift=false) {
    const boxes=[];
    const rows=Math.floor((spanW+EPS)/W);
    for(let r=0;r<rows;r++) for(let x=shift && r%2 ? L/2:0;x+L<=spanL+EPS;x+=L)
      boxes.push({x,y:r*W,L,W});
    return boxes;
  }
  function bestGrid(L,W,spanL,spanW) {
    const a=grid2D(L,W,spanL,spanW), b=grid2D(W,L,spanL,spanW);
    return a.length>=b.length ? a:b;
  }
  // Every pattern returns actual non-overlapping rectangles. Counts are derived.
  function layerPattern(L,W,spanL,spanW,kind='column') {
    if(![L,W,spanL,spanW].every(positive)) return [];
    if(Math.floor(spanL*spanW/(L*W))>MAX_BOXES) throw new Error('单层箱数过多，请使用更大的包装单位。 / Too many boxes per layer.');
    if(kind==='column') return grid2D(L,W,spanL,spanW);
    if(kind==='interlock') return grid2D(L,W,spanL,spanW,true);
    if(kind!=='pinwheel') throw new Error('Unknown stacking pattern');
    const side=L+W, nx=Math.floor((spanL+EPS)/side), ny=Math.floor((spanW+EPS)/side);
    if(!nx || !ny) return [];
    const boxes=[];
    for(let ix=0;ix<nx;ix++) for(let iy=0;iy<ny;iy++) {
      const x=ix*side,y=iy*side;
      boxes.push({x,y,L,W},{x:x+L,y,L:W,W:L},{x:x+W,y:y+L,L,W},{x,y:y+W,L:W,W:L});
    }
    for(const p of bestGrid(L,W,spanL-nx*side,spanW)) boxes.push({...p,x:p.x+nx*side});
    for(const p of bestGrid(L,W,nx*side,spanW-ny*side)) boxes.push({...p,y:p.y+ny*side});
    return boxes;
  }
  function validateLayer(boxes,spanL,spanW) {
    for(let i=0;i<boxes.length;i++) {
      const p=boxes[i];
      if(![p.x,p.y,p.L,p.W].every(Number.isFinite)||p.L<=0||p.W<=0||p.x<-EPS||p.y<-EPS||p.x+p.L>spanL+EPS||p.y+p.W>spanW+EPS) return false;
      for(let j=0;j<i;j++) if(intersectionArea(p,boxes[j])>EPS) return false;
    }
    return true;
  }
  return {EPS,MAX_BOXES,volume,orientations,validateInput,usable,intersects,intersectionArea,check,layerPattern,validateLayer};
});
