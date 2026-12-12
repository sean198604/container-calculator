/* End-door model: x=0 closed end, x=L door. No side loading. */
(function(root){
 'use strict';const EPS=1e-5;
 const overlap=(a,n,b,m)=>Math.min(a+n,b+m)-Math.max(a,b)>EPS;
 function before(a,b){
  // A supporting carton must already be present before its upper carton.
  if(Math.abs(a.z+a.H-b.z)<EPS&&overlap(a.x,a.L,b.x,b.L)&&overlap(a.y,a.W,b.y,b.W))return true;
  // A carton deeper inside must enter before another carton blocks its
  // straight path from the end door at the same final height/orientation.
  return a.x+a.L<=b.x+EPS&&overlap(a.y,a.W,b.y,b.W)&&overlap(a.z,a.H,b.z,b.H);
 }
 function order(placements){
  const preferred=[...placements].sort((a,b)=>a.x-b.x||a.z-b.z||a.y-b.y);
  if(valid(preferred))return preferred;
  const n=placements.length,degree=new Uint32Array(n),done=new Uint8Array(n),heap=[],out=[];
  const less=(i,j)=>{const a=placements[i],b=placements[j];return (a.x-b.x||a.z-b.z||a.y-b.y||i-j)<0;};
  const push=i=>{let at=heap.length;heap.push(i);while(at){const parent=(at-1)>>1;if(!less(i,heap[parent]))break;heap[at]=heap[parent];at=parent;}heap[at]=i;};
  const pop=()=>{const first=heap[0],tail=heap.pop();if(heap.length){let at=0;while(at*2+1<heap.length){let child=at*2+1;if(child+1<heap.length&&less(heap[child+1],heap[child]))child++;if(!less(heap[child],tail))break;heap[at]=heap[child];at=child;}heap[at]=tail;}return first;};
  // Keep memory linear; a long row must not allocate millions of graph edges.
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(before(placements[i],placements[j]))degree[j]++;if(before(placements[j],placements[i]))degree[i]++;}
  for(let i=0;i<n;i++)if(!degree[i])push(i);
  while(heap.length){const i=pop();done[i]=1;out.push(placements[i]);for(let j=0;j<n;j++)if(!done[j]&&before(placements[i],placements[j])){degree[j]--;if(!degree[j])push(j);}}
  if(out.length!==n)throw new Error('此布局无法生成满足支撑和端门直线进箱条件的顺序。请调整货物方向或布局。 / No end-door insertion sequence under these constraints.');
  return out;
 }
 function valid(placements){
  const tops=new Map();let monotone=true;
  for(let i=0;i<placements.length;i++){
   const p=placements[i],key=Math.round((p.z+p.H)/EPS);if(!tops.has(key))tops.set(key,[]);tops.get(key).push(i);
   if(i&&p.x<placements[i-1].x-EPS)monotone=false;
  }
  for(let i=0;i<placements.length;i++){
   const p=placements[i];if(p.z<=EPS)continue;const key=Math.round(p.z/EPS);
   for(let d=-1;d<=1;d++)for(const j of tops.get(key+d)||[]){if(j<=i)continue;const q=placements[j];if(Math.abs(q.z+q.H-p.z)<EPS&&overlap(q.x,q.L,p.x,p.L)&&overlap(q.y,q.W,p.y,p.W))return false;}
  }
  // With nondecreasing x, a later carton cannot lie deeper than an earlier
  // one and therefore cannot be blocked by it during straight insertion.
  if(monotone)return true;
  for(let i=0;i<placements.length;i++)for(let j=i+1;j<placements.length;j++)if(before(placements[j],placements[i]))return false;
  return true;
 }
 function steps(ordered){
  const result=[];let s=null;
  ordered.forEach((p,index)=>{
   const key=[p.x,p.z,p.unitIdx,p.L,p.W,p.H].join(':');
   if(!s||s.key!==key){s={key,step:result.length+1,start:index,end:index,name:p.name||p.productName,unitIdx:p.unitIdx,count:0,nx:1,ny:0,nz:1,minX:p.x,maxX:p.x+p.L,minY:p.y,maxY:p.y+p.W,minZ:p.z,maxZ:p.z+p.H,dims:[p.L,p.W,p.H],color:p.color};result.push(s);}
   s.count++;s.ny++;s.end=index+1;s.minY=Math.min(s.minY,p.y);s.maxY=Math.max(s.maxY,p.y+p.W);
  });
  return result;
 }
 root.LoadingSequence={order,valid,steps};
})(typeof globalThis==='undefined'?self:globalThis);
