// =====================================================================
// Smart Packing Optimizer — Unified Product List (cm units)
// =====================================================================

// ---------- I18N ----------
const I18N = {
  zh: {
    containerSec:'集装箱', containerType:'集装箱类型', custom:'自定义',
    secToggle:'点击标题折叠 / 展开',
    maxH:'限高 (cm)', cbmRate:'装载率目标 %',
    autoHint:'自动组合 20GP / 40GP / 40HQ / 45HQ 找最优搭配', containerCompare:'集装箱对比',
    products:'外箱明细', productHint:'添加各类外箱，系统统一装入同一批集装箱',
    addStd:'标准 Standard', addStk:'叠装 Stack', addSet:'套装 Set',
    optimize:'计算装载方案', resultTitle:'装箱方案',
    noResult:'请在左侧添加外箱，点击"计算装载方案"',
    ready:'拖动旋转 · 滚轮缩放 · 右键平移', resetView:'复位视角',
    name:'名称', qty:'数量', weight:'重量(kg)',
    uprightOnly:'仅正向摆放', maxStack:'最大堆码层数',
    margin:'装载余量/涨箱 %',
    typeStd:'标准', typeStk:'叠装', typeSet:'套装',
    stackDir:'叠装方向', perStack:'每叠件数', nestInc:'叠加增量',
    sets:'套数', parts:'组件列表', addPart:'添加组件', qtyPerSet:'每套数量',
    containersNeeded:'需要集装箱', avgFill:'综合装载率',
    bestPlan:'推荐方案', utilisation:'装载率', target:'目标',
    perCarton:'每柜装载', totalLoaded:'总装载', perContainerPlan:'各集装箱装载方案',
    clickToView:'点击查看该柜 3D 装箱图', byProduct:'各外箱装载情况',
    maxMatrix:'单柜装载估算', maxMatrixHint:'逐款单独试装的可行数量',
    mixed:'混装', blank:'(留空)', sub:'组件',
    knownMode:'已知数量', maxMode:'容量估算',
    cartonDim:'外箱尺寸', stackedDim:'叠装后尺寸',
    first:'第', secContainer:'柜',
    containerUnit:'柜',
    appTitle:'智能装箱优化工具', modeA:'模式 A：多品混合装柜', modeB:'模式 B：单品→外箱→托盘',
    foldLeft:'◧ 配置', foldRight:'◨ 看板', doorNote:'柜门/角件固定 5cm 避让', autoOpt:'🤖 自动推荐',
    viewIso:'轴测', viewTop:'顶视', viewFront:'正门', viewSide:'侧视', pngExport:'📷 PNG', reset:'复位',
    rpPlay:'播放/暂停', rpPrev:'上一排', rpNext:'下一排', rpClose:'收起',
    modeBSub:'模式 B · 单品→外箱→托盘三级联动', bItemSpec:'单品规格', bCartonLimit:'外箱与限重', bLogistics:'物流载具',
    accExpand:'展开 / 编辑', collapse:'收起', bLen:'长 L (mm)', bWid:'宽 W (mm)', bHei:'高 H (mm)', bItemWt:'单品毛重 (g)',
    bTarget:'目标装箱 PCS', bWall:'纸板厚度 (mm)', bMaxLoad:'单箱限重 (kg)', bOverhang:'边缘溢出 Overhang (mm)', bMaxStack:'最大堆码层数',
    bAllowSide:'允许侧放 (Side Loading)', bAllowInvert:'允许整体倒置 (Full Inversion)',
    bCartonHint:'单箱毛重 = 单品总重 + 空箱重量；托盘重量计入整柜限重。溢出量计入每托占地。',
    bPallet:'国际托盘', bContainer:'目标集装箱', bPattern:'打托堆叠模式', bOptimize:'计算模式B方案',
    bNote:'默认三项展开；可点"收起"收拢栏目，或点"计算模式B方案"生成联动结果。',
    bCartonTitle:'外箱拼箱透视', bPalletTitle:'托盘打托堆叠', bResultsTitle:'模式B方案', bTop10Title:'候选方案 Top 10', bEmpty:'点击"计算模式B方案"生成联动结果',
    bBestPlan:'推荐方案', bOuterDim:'外箱尺寸 (外)', bOuterLayout:'外箱排布', bBoxWt:'单箱毛重', bPerLayer:'每托层数 / 每层',
    bPatternMode:'堆叠模式', bOverStack:'边缘溢出 / 最大堆码', bPerPallet:'每托装箱', bPalletH:'每托高度', bContPallets:'集装箱托盘数',
    bTotalBoxes:'总装箱数', bTotalPCS:'总单品 PCS', bFillRate:'整柜装载率', bGrossWt:'整柜毛重',
    bPatternColumn:'列阵 Column', bPatternInterlock:'交错 Interlocking', bPatternPinwheel:'风车 Pinwheel',
    bNoPlan:'无可行方案，请调整参数', recFill:'🏆 最佳容积率', recMax:'📦 最大装箱数', recBal:'⚖️ 毛重参考',
    thNo:'#', thCarton:'外箱(mm)', thLayerPer:'层×每', thPerPallet:'每托', thPallet:'托盘', thPCS:'总PCS', thFill:'装载率',
    bOverLimit:'⚠ 超出限重', bLimit:'限重', bOverHint:'请降低单品重量、减少每箱 PCS 或提高限重。',
    bPrevItem:'单品', bPrevWall:'箱壁', bPrevOver:'溢出', bPrevStack:'堆码', bPrevLayer:'层',
    bItem:'件', bTtDim:'尺寸', bTtWt:'重量', bTtPos:'位置', bTtNA:'未录入',
    box:'箱', ttDim:'尺寸', ttBoxWt:'单箱重量', ttPos:'位置', notEntered:'未录入',
    layer:'层', row:'排', col:'列', wordCol:'列', wordRow:'排', wordLayer:'层', wordBox:'箱', wordLoad:'装', wordOrient:'摆放方向',
    stepFromBottom:'底层起',
    batchImport:'批量导入 (Excel 粘贴)', exportPlan:'导出装柜单', batchImportTitle:'批量导入外箱',
    cancel:'取消', parseImport:'解析并导入',
    batchImportHint:'从 Excel 选中单元格区域直接 Ctrl+C 复制，粘贴到下面文本框（每行一个外箱）。<br>列顺序：<b>品名 · 长 · 宽 · 高 · 数量 · 重量</b>（品名放最后也可自动识别；品名可留空）。<br>支持 Tab / 逗号 / 多空格分隔。尺寸按当前单位（cm 或 inch）解析。',
    ratioMode:'按比例拼柜（套装装载）', ratioHint:'为每个外箱填写比例，测算一个柜最多能装多少套',
    ratio:'比例', ratioFill:'允许剩余空间补装', ratioFillNote:'补装部分会单独列出，比例不再精确',
    ratioSummary:'当前比例', ratioResult:'按比例拼柜结果', ratioSets:'本次可装套数',
    ratioPerSet:'每套数量', ratioTotal:'总箱数', ratioStrict:'严格比例', ratioFillMode:'含补装',
    ratioOver:'超装部分', ratioNoFit:'当前柜型装不下一套，请检查尺寸或更换柜型',
    ratioNoSet:'套装(Set)类型产品不参与比例测算，已自动忽略', ratioCalc:'正在测算比例方案…',
    ratioSetsUnit:'套', ratioRemain:'剩余空间',
    ratioFillExtra:'已用剩余空间额外填充 {name}（不成套，单独计入上方括号）',
    ratioFillNone:'剩余空间放不下任何整箱，结果与严格比例一致',
  },
  en: {
    containerSec:'Container', containerType:'Container Type', custom:'Custom',
    secToggle:'Click the title to collapse / expand',
    maxH:'Max Height (cm)', cbmRate:'Target Fill %',
    autoHint:'Auto-mix 20GP / 40GP / 40HQ / 45HQ for optimal combination', containerCompare:'Container Comparison',
    products:'Carton List', productHint:'Add any mix of cartons — all packed into same containers',
    addStd:'Standard', addStk:'Stack', addSet:'Set',
    optimize:'Optimize', resultTitle:'Packing Plan',
    noResult:'Add cartons on the left and click "Optimize"',
    ready:'Drag · Scroll · Right-click', resetView:'Reset View',
    name:'Name', qty:'Qty', weight:'Weight(kg)',
    uprightOnly:'Upright only', maxStack:'Max Stack',
    margin:'Load margin %',
    typeStd:'Standard', typeStk:'Stack', typeSet:'Set',
    stackDir:'Stack Dir', perStack:'Pcs/Stack', nestInc:'Stack increment',
    sets:'Sets', parts:'Parts', addPart:'Add Part', qtyPerSet:'Qty/set',
    containersNeeded:'Containers', avgFill:'Avg Fill',
    bestPlan:'Best Plan', utilisation:'Fill', target:'target',
    perCarton:'Per Container', totalLoaded:'Total', perContainerPlan:'Per-Container Plan',
    clickToView:'Click to view 3D loading', byProduct:'By Carton',
    maxMatrix:'Max-Pack Matrix', maxMatrixHint:'Max count when packing each carton alone per container',
    mixed:'Mixed', blank:'(blank)', sub:'Part',
    knownMode:'Known Qty', maxMode:'Max Pack',
    cartonDim:'Dim', stackedDim:'Stack Dim',
    first:'#', secContainer:'',
    containerUnit:'containers',
    appTitle:'Smart Packing Optimizer', modeA:'Mode A: Mixed-SKU Loading', modeB:'Mode B: Item→Carton→Pallet',
    foldLeft:'◧ Config', foldRight:'◨ Board', doorNote:'Door/corner posts: fixed 5cm clearance', autoOpt:'🤖 Auto (mix types)',
    viewIso:'Iso', viewTop:'Top', viewFront:'Front', viewSide:'Side', pngExport:'📷 PNG', reset:'Reset',
    rpPlay:'Play/Pause', rpPrev:'Prev row', rpNext:'Next row', rpClose:'Close',
    modeBSub:'Mode B · Item→Carton→Pallet (3-stage)', bItemSpec:'Item Spec', bCartonLimit:'Carton & Limits', bLogistics:'Logistics',
    accExpand:'Expand / Edit', collapse:'Collapse', bLen:'Length L (mm)', bWid:'Width W (mm)', bHei:'Height H (mm)', bItemWt:'Item Gross Wt (g)',
    bTarget:'Target PCS', bWall:'Wall Thickness (mm)', bMaxLoad:'Carton Capacity estimate (kg)', bOverhang:'Edge Overhang (mm)', bMaxStack:'Max Stack Layers',
    bAllowSide:'Allow Side Loading', bAllowInvert:'Allow Full Inversion',
    bCartonHint:'Gross mass includes editable carton and pallet tare. Overhang counts toward the pallet footprint.',
    bPallet:'Pallet', bContainer:'Target Container', bPattern:'Palletizing Pattern', bOptimize:'Optimize Stage B',
    bNote:'All three expanded by default; click "Collapse" to fold, or "Optimize Stage B" to compute.',
    bCartonTitle:'Carton Stuffing', bPalletTitle:'Pallet Stacking', bResultsTitle:'Stage B Results', bTop10Title:'Top 10 Candidates', bEmpty:'Click "Optimize Stage B" to compute',
    bBestPlan:'Best Plan', bOuterDim:'Carton Dim (outer)', bOuterLayout:'Carton Layout', bBoxWt:'Box Gross Wt', bPerLayer:'Layers / Per Layer',
    bPatternMode:'Pattern', bOverStack:'Overhang / Max Stack', bPerPallet:'Per Pallet', bPalletH:'Pallet Height', bContPallets:'Pallets in Container',
    bTotalBoxes:'Total Boxes', bTotalPCS:'Total PCS', bFillRate:'Container Fill', bGrossWt:'Container Gross Wt',
    bPatternColumn:'Column', bPatternInterlock:'Interlocking', bPatternPinwheel:'Pinwheel',
    bNoPlan:'No feasible plan — adjust parameters', recFill:'🏆 Best Fill', recMax:'📦 Max Boxes', recBal:'⚖️ Balanced',
    thNo:'#', thCarton:'Carton(mm)', thLayerPer:'Layer×Per', thPerPallet:'Pallet', thPallet:'Pallets', thPCS:'Total PCS', thFill:'Fill %',
    bOverLimit:'⚠ Over Limit', bLimit:'Limit', bOverHint:'Reduce item weight, fewer PCS/box, or raise the limit.',
    bPrevItem:'Item', bPrevWall:'Wall', bPrevOver:'Overhang', bPrevStack:'Stack', bPrevLayer:'layers',
    bItem:'Item', bTtDim:'Size', bTtWt:'Weight', bTtPos:'Position', bTtNA:'N/A',
    box:'Box', ttDim:'Size', ttBoxWt:'Box Weight', ttPos:'Position', notEntered:'N/A',
    layer:'Layer', row:'Row', col:'Col', wordCol:'col', wordRow:'row', wordLayer:'layer', wordBox:'box', wordLoad:'Load', wordOrient:'orient',
    stepFromBottom:'from bottom',
    batchImport:'Batch Import (Excel paste)', exportPlan:'Export Plan', batchImportTitle:'Batch Import Cartons',
    cancel:'Cancel', parseImport:'Parse & Import',
    batchImportHint:'Copy a cell range from Excel with Ctrl+C and paste into the box below (one carton per line).<br>Column order: <b>Name · L · W · H · Qty · Weight</b> (name may be last or blank; auto-detected).<br>Supports Tab / comma / space separators. Dimensions parsed in the current unit (cm or inch).',
    ratioMode:'Set Load (Ratio Mode)', ratioHint:'Set a ratio per carton to compute the max number of complete sets per container',
    ratio:'Ratio', ratioFill:'Fill leftover space', ratioFillNote:'Extra boxes are listed separately; ratio no longer exact',
    ratioSummary:'Ratio', ratioResult:'Set Load Result', ratioSets:'Sets in this plan',
    ratioPerSet:'Per Set', ratioTotal:'Total Boxes', ratioStrict:'Strict ratio', ratioFillMode:'With fill-in',
    ratioOver:'Over ratio', ratioNoFit:'This container cannot fit even one set — check dimensions or container type',
    ratioNoSet:'Set-type products are excluded from ratio calculation', ratioCalc:'Calculating set load…',
    ratioSetsUnit:'sets', ratioRemain:'Free space',
    ratioFillExtra:'Extra {name} filled into leftover space (not part of a set; shown in brackets above)',
    ratioFillNone:'No room left for extra boxes — same as strict ratio',
  }
};
let LANG='zh';
function t(k,v){ let s=(I18N[LANG]&&I18N[LANG][k])||(I18N.zh[k]||k);
  if(v) Object.keys(v).forEach(kk=>{s=s.replace('{'+kk+'}',v[kk]);}); return s; }
function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n'); if(I18N[LANG][k]) el.textContent=I18N[LANG][k];
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    const k=el.getAttribute('data-i18n-title'); if(I18N[LANG][k]) el.title=I18N[LANG][k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const k=el.getAttribute('data-i18n-html'); if(I18N[LANG][k]) el.innerHTML=I18N[LANG][k];
  });
  document.getElementById('langLabel').textContent = LANG==='zh'?'English':'中文';
  document.documentElement.lang = LANG==='zh'?'zh-CN':'en';
  updateUnitLabels();
  updateContainerViewUI();
  if (typeof refreshProducts==='function') refreshProducts();
  // 重新渲染依赖 LANG 的动态面板，使切换即时生效
  if (lastResult){
    try {
      if(lastResult.mode==='known') renderResultsKnown(lastResult);
      else if(lastResult.mode==='ratio') renderResultsRatio(lastResult);
      else renderResultsMax(lastResult);
    } catch(e){}
  }
  if (window.PalletOptimizer && typeof window.PalletOptimizer.rerender==='function'){
    try { window.PalletOptimizer.rerender(); } catch(e){}
  }
}
function toggleLang(){ LANG=LANG==='zh'?'en':'zh'; applyI18n(); }

// ---------- CONTAINERS (cm) ----------
const CONTAINERS = {
  '20GP': {L:589.8, W:235.2, H:239.3, name:"20' GP", maxWeight:28200},
  '40GP': {L:1203.2, W:235.2, H:239.3, name:"40' GP", maxWeight:26700},
  '40HQ': {L:1203.2, W:235.2, H:269.8, name:"40' HQ", maxWeight:26500},
  '45HQ': {L:1360.8, W:235.2, H:269.8, name:"45' HQ", maxWeight:25800}
};
const PALETTE = ['#377bb5','#e49638','#2b9b8f','#bd628b','#8270b4','#a48e50','#de7151','#617e96','#679c55','#a45f54'];

// =====================================================================
// UNITS — display layer only; internal computation core stays cm / kg
// =====================================================================
let UNIT = 'metric'; // 'metric' | 'imperial'
const CM_PER_IN = 2.54, KG_PER_LB = 0.45359237;
function toDispLen(cm){ return UNIT==='metric' ? +cm : cm/CM_PER_IN; }
function fromDispLen(v){ return UNIT==='metric' ? +v : v*CM_PER_IN; }
function toDispWt(kg){ return UNIT==='metric' ? +kg : kg/KG_PER_LB; }
function fromDispWt(v){ return UNIT==='metric' ? +v : v*KG_PER_LB; }
function lenUnit(){ return UNIT==='metric' ? 'cm' : 'in'; }
function wtUnit(){ return UNIT==='metric' ? 'kg' : 'lbs'; }
function fmtLen(cm,d){ if(cm==null||!isFinite(cm)) return '—';
  return formatNumber(UNIT==='metric'?+cm:cm/CM_PER_IN)+' '+lenUnit(); }
function fmtWt(kg,d){ if(kg==null||!isFinite(kg)) return '—';
  return formatNumber(UNIT==='metric'?+kg:kg/KG_PER_LB)+' '+wtUnit(); }
function fmtDims(L,W,H){ return `${fmtLen(L,1)} × ${fmtLen(W,1)} × ${fmtLen(H,1)}`; }
function wtLabel(){ return (LANG==='zh'?'重量':'Weight')+' ('+wtUnit()+')'; }
function formatNumber(n){return Number(n.toPrecision(12)).toString();}
function displayLen(n){return formatNumber(toDispLen(n));}
function displayWt(n){return formatNumber(toDispWt(n));}
function updateUnitLabels(){
  for(const [id,name] of [['contL','L'],['contW','W'],['contH','H'],['maxHeight',LANG==='zh'?'限高':'Max Height']]){
    const label=document.getElementById(id)?.previousElementSibling;
    if(label)label.textContent=name+' ('+lenUnit()+')';
  }
  const massLabel=document.getElementById('payloadLimit')?.previousElementSibling;if(massLabel)massLabel.textContent=(LANG==='zh'?'载重上限':'Payload limit')+' ('+wtUnit()+')';
}
function toggleUnit(){
  const oldUnit=UNIT;
  UNIT = UNIT==='metric' ? 'imperial' : 'metric';
  const b=document.getElementById('unitToggle'); if(b) b.textContent = UNIT==='metric'?'cm / kg':'inch / lbs';
  // 容器自定义输入显示换算
  ['contL','contW','contH','maxHeight'].forEach(id=>{
    const el=document.getElementById(id);
    if(el && el.value!=='') el.value = String(toDispLen(oldUnit==='metric'?+el.value:+el.value*CM_PER_IN));
    if(el && Number.isFinite(+el.placeholder) && +el.placeholder>0){
      el.dataset.defaultCm ??= String(oldUnit==='metric'?+el.placeholder:+el.placeholder*CM_PER_IN);
      el.placeholder=String(+toDispLen(+el.dataset.defaultCm).toFixed(6));
    }
  });
  const payload=document.getElementById('payloadLimit');if(payload&&payload.value!=='')payload.value=String(toDispWt(oldUnit==='metric'?+payload.value:+payload.value*KG_PER_LB));
  updateUnitLabels();
  refreshProducts();
  if(lastResult){
    if(lastResult.mode==='known') renderResultsKnown(lastResult);
    else if(lastResult.mode==='ratio') renderResultsRatio(lastResult);
    else renderResultsMax(lastResult);
  }
}

// ---------- COLOR HELPERS ----------
function _hexRgb(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; }
function _rgbHex(r,g,b){ return '#'+[r,g,b].map(c=>Math.max(0,Math.min(255,Math.round(c))).toString(16).padStart(2,'0')).join(''); }
function _lighten(hex,f){ const c=_hexRgb(hex); return _rgbHex(c[0]+(255-c[0])*f, c[1]+(255-c[1])*f, c[2]+(255-c[2])*f); }
function _darken(hex,f){ const c=_hexRgb(hex); return _rgbHex(c[0]*(1-f), c[1]*(1-f), c[2]*(1-f)); }

// ---------- STATE ----------
let productId = 1;
let products = [
  { id:productId++, type:'standard', name:'', L:null, W:null, H:null, weight:null, qty:null, uprightOnly:false }
];
let lastResult = null;
let selectedContainerIdx = 0;
// ---------- SET LOAD (按比例拼柜) ----------
// RATIO_MODE 开启后：产品卡的数量输入切换为「比例」，计算时测算单柜最大成套数。
// RATIO_FILL 默认关闭 —— 严格按比例只装完整套数，剩余空间留空（配比精确，便于配套发运）。
let RATIO_MODE = false;
let RATIO_FILL = false;

function defaultProductName(i){ return (LANG==='zh'?'外箱':'Carton')+(i+1); }
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function getName(p,i){ return escapeHTML((p.name && p.name.trim()) || defaultProductName(i)); }

// ---------- PRODUCT MANAGEMENT ----------
function addProduct(type){
  invalidatePlanA();
  const base = { id: productId++, type, name:'', uprightOnly:false, maxStack:null };
  if(type==='standard'){
    products.push({ ...base, L:null,W:null,H:null, weight:null, qty:null });
  } else if(type==='stack'){
    products.push({ ...base, L:null,W:null,H:null, weight:null, qty:null,
                    stackDir:'H', perStack:null, nestInc:null });
  } else if(type==='set'){
    products.push({ ...base, setsQty:null, maxStack:null, parts: [
      { name:'', L:null, W:null, H:null, weight:null, qtyPerSet:1, uprightOnly:false, maxStack:null }
    ]});
  }
  refreshProducts();
}
function delProduct(i){ if(products.length>1){ invalidatePlanA();products.splice(i,1); refreshProducts(); } }
function updProduct(i,k,v){
  products[i][k]=v;
  // 比例变更时同步刷新顶部比例串（不重渲染产品卡，避免输入框失焦）
  if(k==='ratio' && typeof RATIO_MODE!=='undefined' && RATIO_MODE) updateRatioSummary();
}
function updProductLen(i,k,v){ products[i][k] = v===''?null:fromDispLen(+v); }
function updProductWt(i,k,v){ products[i][k] = v===''?null:fromDispWt(+v); }
function updPart(i,pIdx,k,v){ products[i].parts[pIdx][k]=v; }
function updPartLen(i,pIdx,k,v){ products[i].parts[pIdx][k] = v===''?null:fromDispLen(+v); }
function updPartWt(i,pIdx,v){ products[i].parts[pIdx].weight=v===''?null:fromDispWt(+v); }

// =====================================================================
// BATCH IMPORT — paste rows copied from Excel (tab / comma / spaces)
// Columns: [name] L W H [qty] [weight] — name auto-detected (non-numeric)
// =====================================================================
function openBatchImport(){
  document.getElementById('batchModal').style.display='flex';
  const msg=document.getElementById('batchMsg');
  msg.textContent=''; msg.className='hint';
  setTimeout(()=>document.getElementById('batchText').focus(),50);
}
function closeBatchImport(){ document.getElementById('batchModal').style.display='none'; }
function parseBatchRow(line){
  const sep=line.includes('\t')?'\t':line.includes(',')?',':line.includes(';')?';':null;
  let tokens=[];
  if(sep){let field='',quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(quoted&&line[i+1]==='"'){field+='"';i++;}else quoted=!quoted;}else if(ch===sep&&!quoted){tokens.push(field.trim());field='';}else field+=ch;}if(quoted)return null;tokens.push(field.trim());}
  else tokens=line.trim().split(/\s+/);
  const numeric=s=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)&&Number.isFinite(+s);
  let name='';
  if(tokens[0]===''&&tokens.length===6)tokens.shift();
  else if(tokens[0]!==''&&!numeric(tokens[0]))name=tokens.shift();
  else if(tokens.at(-1)!==''&&!numeric(tokens.at(-1)))name=tokens.pop();
  if(tokens.some(s=>s!==''&&!numeric(s)))return null;
  const nums=tokens.map(s=>s===''?null:+s);
  const [L,W,H,qty=null,weight=null]=nums;
  if(nums.length<3||nums.length>5||![L,W,H].every(n=>Number.isFinite(n)&&n>0)||
    (qty!=null&&(!Number.isInteger(qty)||qty<0||qty>1000000))||
    (weight!=null&&(!Number.isFinite(weight)||weight<0)))return null;
  return {type:'standard',name,L:fromDispLen(L),W:fromDispLen(W),H:fromDispLen(H),
    weight:weight==null?null:fromDispWt(weight),qty,uprightOnly:false,maxStack:null};
}
function doBatchImport(){
  const txt=document.getElementById('batchText').value;
  const msg=document.getElementById('batchMsg');
  const zh=LANG==='zh';
  const lines=txt.split(/\r?\n/).filter(l=>l.trim()!=='');
  if(!lines.length){ msg.className='hint err'; msg.textContent=zh?'请先粘贴数据':'Paste data first'; return; }
  let ok=0, fail=0;const imported=[],invalidLines=[];
  lines.forEach((line,i)=>{
    const row=parseBatchRow(line);
    if(!row){fail++;invalidLines.push(i+1);return;}
    imported.push({...row,id:productId++});
    ok++;
  });
  if(fail||!ok){ msg.className='hint err';
    msg.textContent=(zh?'尚未导入。请修正无效行：':'Nothing imported. Correct invalid rows: ')+invalidLines.join(', ')+(zh?'。列顺序为 品名、长、宽、高、数量、重量；空数量请保留分隔符。':'. Use name, L, W, H, qty, weight; preserve empty columns.'); return; }
  const p=products[0];
  if(products.length===1&&p.type==='standard'&&!p.name&&!p.uprightOnly&&['L','W','H','weight','qty','maxStack','ratio'].every(k=>p[k]==null))products=[];
  invalidatePlanA();products.push(...imported);
  refreshProducts();
  msg.className='hint ok';
  msg.textContent=`✓ ${zh?'成功导入':'Imported'} ${ok} ${zh?'个外箱':'cartons'}`+
    (fail?`，${zh?'另有':'skipped'} ${fail} ${zh?'行无效已跳过':' invalid row(s)'}`:'');
  setTimeout(closeBatchImport, 900);
}
function addPart(i){
  invalidatePlanA();
  products[i].parts.push({ name:'', L:null,W:null,H:null, weight:null, qtyPerSet:1, uprightOnly:false, maxStack:null });
  refreshProducts();
}
function delPart(i,pIdx){
  if(products[i].parts.length>1){ invalidatePlanA();products[i].parts.splice(pIdx,1); refreshProducts(); }
}

function refreshProducts(){
  const box = document.getElementById('productList');
  if(!box) return;
  box.innerHTML = products.map((p,i)=>renderProductCard(p,i)).join('');
  updateRatioSummary();
}

// 数量输入框：按比例拼柜模式下自动切换为「比例」输入（同一位置，不改变卡片布局）
function qtyOrRatioField(p,i){
  if(RATIO_MODE){
    return `<div><label>${t('ratio')}</label><input type="number" min="1" step="1" value="${ratioOf(p)}" placeholder="1"
             oninput="updProduct(${i},'ratio',this.value===''?null:+this.value)" onfocus="this.select()"></div>`;
  }
  return `<div><label>${t('qty')}</label><input type="number" value="${p.qty??''}" placeholder="${t('blank')}"
           oninput="updProduct(${i},'qty',this.value===''?null:+this.value)" onfocus="this.select()"></div>`;
}

function renderProductCard(p,i){
  const color = PALETTE[i % PALETTE.length];
  const typeName = p.type==='standard' ? t('typeStd') : p.type==='stack' ? t('typeStk') : t('typeSet');
  const typeClass = p.type==='standard' ? '' : p.type==='stack' ? 'stack' : 'set';
  const header = `
    <button class="del" onclick="delProduct(${i})">×</button>
    <div style="margin-bottom:6px">
      <span class="type-badge ${typeClass}">${typeName}</span>
      <input type="text" value="${escapeHTML(p.name||'')}" placeholder="${defaultProductName(i)}"
        oninput="updProduct(${i},'name',this.value)" onfocus="this.select()"
        style="display:inline-block;width:calc(100% - 70px);padding:4px 8px;font-weight:600">
    </div>`;

  if(p.type==='standard'){
    const lu = lenUnit();
    return `<div class="item-card" style="border-left-color:${color}">
      ${header}
      <div class="row">
        <div><label>L (${lu})</label><input type="number" step="0.1" value="${p.L!=null?displayLen(p.L):''}" placeholder="${displayLen(60)}"
               oninput="updProductLen(${i},'L',this.value)" onfocus="this.select()"></div>
        <div><label>W (${lu})</label><input type="number" step="0.1" value="${p.W!=null?displayLen(p.W):''}" placeholder="${displayLen(40)}"
               oninput="updProductLen(${i},'W',this.value)" onfocus="this.select()"></div>
        <div><label>H (${lu})</label><input type="number" step="0.1" value="${p.H!=null?displayLen(p.H):''}" placeholder="${displayLen(30)}"
               oninput="updProductLen(${i},'H',this.value)" onfocus="this.select()"></div>
      </div>
      <div class="row-2" style="margin-top:6px">
        <div><label>${wtLabel()}</label><input type="number" step="0.1" value="${p.weight!=null?displayWt(p.weight):''}" placeholder="—"
               oninput="updProductWt(${i},'weight',this.value)" onfocus="this.select()"></div>
        ${qtyOrRatioField(p,i)}
      </div>
      <label class="single-check"><input type="checkbox" ${p.uprightOnly?'checked':''}
        onchange="updProduct(${i},'uprightOnly',this.checked)">${t('uprightOnly')}</label>
      <div class="row-2" style="margin-top:6px">
        <div><label>${t('maxStack')}</label><input type="number" min="1" step="1" value="${p.maxStack??''}" placeholder="∞"
               oninput="updProduct(${i},'maxStack',this.value===''?null:+this.value)" onfocus="this.select()"></div>
      </div>
    </div>`;
  }

  if(p.type==='stack'){
    const lu = lenUnit();
    return `<div class="item-card" style="border-left-color:${color}">
      ${header}
      <div class="row">
        <div><label>L (${lu})</label><input type="number" step="0.1" value="${p.L!=null?displayLen(p.L):''}" placeholder="${displayLen(56)}"
               oninput="updProductLen(${i},'L',this.value)" onfocus="this.select()"></div>
        <div><label>W (${lu})</label><input type="number" step="0.1" value="${p.W!=null?displayLen(p.W):''}" placeholder="${displayLen(52)}"
               oninput="updProductLen(${i},'W',this.value)" onfocus="this.select()"></div>
        <div><label>H (${lu})</label><input type="number" step="0.1" value="${p.H!=null?displayLen(p.H):''}" placeholder="${displayLen(82)}"
               oninput="updProductLen(${i},'H',this.value)" onfocus="this.select()"></div>
      </div>
      <div class="row-2" style="margin-top:6px">
        <div><label>${LANG==='zh'?'单件重量':'Per-piece weight'} (${wtUnit()})</label><input type="number" step="0.1" value="${p.weight!=null?displayWt(p.weight):''}" placeholder="—"
               oninput="updProductWt(${i},'weight',this.value)" onfocus="this.select()"></div>
        ${qtyOrRatioField(p,i)}
      </div>
      <div class="sub-section">
        <div class="row">
          <div><label>${t('stackDir')}</label>
            <select onchange="updProduct(${i},'stackDir',this.value)">
              <option value="H" ${p.stackDir==='H'?'selected':''}>↕ H</option>
              <option value="L" ${p.stackDir==='L'?'selected':''}>→ L</option>
              <option value="W" ${p.stackDir==='W'?'selected':''}>→ W</option>
            </select>
          </div>
          <div><label>${t('perStack')}</label><input type="number" value="${p.perStack??''}" placeholder="1"
                 oninput="updProduct(${i},'perStack',this.value===''?null:+this.value)" onfocus="this.select()"></div>
          <div><label>${t('nestInc')} (${lu})</label><input type="number" step="0.1" value="${p.nestInc!=null?displayLen(p.nestInc):''}" placeholder="0"
                 oninput="updProductLen(${i},'nestInc',this.value)" onfocus="this.select()"></div>
        </div>
      </div>
      <label class="single-check"><input type="checkbox" ${p.uprightOnly?'checked':''}
        onchange="updProduct(${i},'uprightOnly',this.checked)">${t('uprightOnly')}</label>
      <div class="row-2" style="margin-top:6px">
        <div><label>${t('maxStack')}</label><input type="number" min="1" step="1" value="${p.maxStack??''}" placeholder="∞"
               oninput="updProduct(${i},'maxStack',this.value===''?null:+this.value)" onfocus="this.select()"></div>
      </div>
    </div>`;
  }

  if(p.type==='set'){
    const parts = p.parts.map((pt,pIdx)=>`
      <div class="part-item">
        <button class="mini-del" onclick="delPart(${i},${pIdx})">×</button>
        <input type="text" value="${escapeHTML(pt.name||'')}" placeholder="${t('sub')+(pIdx+1)}"
               oninput="updPart(${i},${pIdx},'name',this.value)" onfocus="this.select()"
               style="padding:4px 8px;margin-bottom:4px">
        <div class="row-4">
          <div><label>L (${lenUnit()})</label><input type="number" step="0.1" value="${pt.L!=null?displayLen(pt.L):''}" placeholder="${displayLen(90)}"
                 oninput="updPartLen(${i},${pIdx},'L',this.value)" onfocus="this.select()"></div>
          <div><label>W (${lenUnit()})</label><input type="number" step="0.1" value="${pt.W!=null?displayLen(pt.W):''}" placeholder="${displayLen(85)}"
                 oninput="updPartLen(${i},${pIdx},'W',this.value)" onfocus="this.select()"></div>
          <div><label>H (${lenUnit()})</label><input type="number" step="0.1" value="${pt.H!=null?displayLen(pt.H):''}" placeholder="${displayLen(40)}"
                 oninput="updPartLen(${i},${pIdx},'H',this.value)" onfocus="this.select()"></div>
          <div><label>${t('qtyPerSet')}</label><input type="number" value="${pt.qtyPerSet??1}" placeholder="1"
                 oninput="updPart(${i},${pIdx},'qtyPerSet',+this.value)" onfocus="this.select()"></div>
          <div><label>${t('maxStack')}</label><input type="number" min="1" value="${pt.maxStack??''}" placeholder="∞"
                 oninput="updPart(${i},${pIdx},'maxStack',this.value===''?null:+this.value)" onfocus="this.select()"></div>
          <div><label>${wtLabel()}</label><input type="number" min="0" step="any" value="${pt.weight!=null?displayWt(pt.weight):''}" placeholder="—" oninput="updPartWt(${i},${pIdx},this.value)" onfocus="this.select()"></div>
        </div>
        <label class="single-check" style="margin-top:4px;font-size:11px">
          <input type="checkbox" ${pt.uprightOnly?'checked':''}
            onchange="updPart(${i},${pIdx},'uprightOnly',this.checked)">${t('uprightOnly')}</label>
      </div>`).join('');
    return `<div class="item-card" style="border-left-color:${color}">
      ${header}
      ${RATIO_MODE ? `<div class="hint" style="color:#d97706;margin-bottom:6px">${t('ratioNoSet')}</div>` : ''}
      <label>${t('sets')}</label>
      <input type="number" value="${p.setsQty??''}" placeholder="1"
             oninput="updProduct(${i},'setsQty',this.value===''?null:+this.value)" onfocus="this.select()">
      <div class="part-list">
        <div style="font-size:12px;font-weight:600;color:#425060;margin-bottom:6px">${t('parts')}</div>
        ${parts}
        <button class="btn-small btn-sec btn" style="width:auto;margin-top:4px" onclick="addPart(${i})">+ ${t('addPart')}</button>
      </div>
    </div>`;
  }
  return '';
}

// ---------- CONTAINER HELPERS ----------
function valOrPh(el){ if(!el) return 0; const v=el.value; if(v!==''&&v!=null) return +v; return +el.placeholder||0; }
function onContainerChange(){
  const v=document.getElementById('containerType').value;
  document.getElementById('customContainer').style.display = v==='custom'?'grid':'none';
  document.getElementById('autoHint').style.display = v==='auto'?'block':'none';
}
function getContainerCandidates(){
  const type = document.getElementById('containerType').value;
  const mhRaw = +document.getElementById('maxHeight').value;
  const mh = mhRaw>0 ? fromDispLen(mhRaw) : 0;
  const apply = c => { if(mh>0&&mh<c.H) c.H=mh; return c; };
  if(type==='auto') return ['20GP','40GP','40HQ','45HQ'].map(k=>apply({...CONTAINERS[k],key:k}));
  if(type==='custom'){
    const L=fromDispLen(valOrPh(document.getElementById('contL')));
    const W=fromDispLen(valOrPh(document.getElementById('contW')));
    const H=fromDispLen(valOrPh(document.getElementById('contH')));
    return [apply({L,W,H,name:'Custom',maxWeight:Infinity,key:'custom'})];
  }
  return [apply({...CONTAINERS[type],key:type})];
}

// ---------- EXPAND PRODUCTS TO PACKING UNITS ----------
// 空白默认 1；保留无效输入，由计算入口统一提示。
function ratioOf(p){ return +(p?.ratio ?? 1); }

function expandUnits(){
  const units = [];
  products.forEach((p,pIdx)=>{
    const color = PALETTE[pIdx % PALETTE.length];
    const pname = getName(p,pIdx);
    if(p.type==='standard'){
      const L=p.L??60, W=p.W??40, H=p.H??30;
      units.push({
        productIdx:pIdx, productName:pname, subName:pname,
        type:'standard', L, W, H, qty:p.qty,
        weight: p.weight, maxStack: p.maxStack,
        uprightOnly:p.uprightOnly, color, ratio: ratioOf(p)
      });
    } else if(p.type==='stack'){
      const L=p.L??56,W=p.W??52,H=p.H??82,n=p.perStack??1,nest=p.nestInc??0;
      if(![L,W,H].every(v=>Number.isFinite(v)&&v>0)||!Number.isInteger(n)||n<1||!Number.isFinite(nest)||nest<0||(n>1&&nest===0)||!['L','W','H'].includes(p.stackDir))throw new Error('叠装尺寸须为正数；每叠多件时必须填写大于 0 的叠加增量。 / Invalid nesting dimensions or increment.');
      if(p.qty!=null&&(!Number.isInteger(p.qty)||p.qty<0))throw new Error('叠装数量须为非负整数。 / Invalid nested quantity.');
      if(RATIO_MODE&&p.qty!=null&&p.qty%n)throw new Error('配比模式的叠装数量须为整叠；请清空数量或改为整叠数量。 / Set load needs complete nested stacks.');
      const addStack=(size,qty)=>{
        const dims={L,W,H};dims[p.stackDir]+=(size-1)*nest;
        units.push({productIdx:pIdx,productName:pname,subName:pname+' ('+size+'/叠)',type:'stack',...dims,qty,
          weight:p.weight==null?null:p.weight*size,maxStack:p.maxStack,uprightOnly:p.uprightOnly,color,ratio:ratioOf(p),
          stackMeta:{perStack:size,nestInc:nest,dir:p.stackDir,baseL:L,baseW:W,baseH:H,totalPieces:p.qty}});
      };
      if(p.qty==null)addStack(n,null);
      else{if(Math.floor(p.qty/n)>0)addStack(n,Math.floor(p.qty/n));if(p.qty%n)addStack(p.qty%n,1);if(p.qty===0)addStack(n,0);}
    } else if(p.type==='set'){
      const sets = p.setsQty??1;
      (p.parts||[]).forEach((pt,ptIdx)=>{
        const L=pt.L??90, W=pt.W??85, H=pt.H??40;
        const perSet = pt.qtyPerSet??1;
        if(!Number.isInteger(sets)||sets<0||!Number.isInteger(perSet)||perSet<1)throw new Error('套数与每套箱数须为有效整数。 / Invalid set quantities.');
        units.push({
          productIdx:pIdx, productName:pname,
          subName: `${pname} · ${escapeHTML(pt.name)||(t('sub')+(ptIdx+1))}`,
          type:'set', L, W, H, qty: perSet*sets,
          weight: pt.weight, maxStack: pt.maxStack,
          uprightOnly:pt.uprightOnly, color,
          partIdx: ptIdx
        });
      });
    }
  });
  return units;
}

// ---------- PACKING CONFIG (物理作业容差) ----------
// marginPct  : 装载余量/涨箱预留 (默认1.5%，0~5%) — 按比例缩减可用内尺寸
// doorClearCm: 箱门立柱+角件避让 (固定5cm) — 缩减可用长度，防止尾部过满关不上门
// warnLenPct : 重心长度方向偏移安全阈值 (%)
// warnSidePct: 重心左右偏重安全阈值 (%)
const PACK_CFG = { marginPct: 1.5, doorClearCm: 5, warnLenPct: 10, warnSidePct: 5 };

// ---------- PACKING CORE ----------

// Simple helpers for matrix calculation (max count per unit per container)
function allowedOrients(L,W,H,upOnly){
  if(upOnly) return [[L,W,H],[W,L,H]];
  const set = new Set(); const dims=[L,W,H]; const result=[];
  for(let i=0;i<3;i++) for(let j=0;j<3;j++){
    if(j===i) continue; const k=3-i-j;
    const key=`${dims[i]},${dims[j]},${dims[k]}`;
    if(!set.has(key)){ set.add(key); result.push([dims[i],dims[j],dims[k]]); }
  }
  return result;
}
function simpleBestFit(cx,cy,cz,L,W,H,upOnly){
  const ors = allowedOrients(L,W,H,upOnly);
  if(!ors.length) return {count:0};
  const minDim = Math.min(L,W,H);

  // Level-0: best uniform count for a rectangular space
  function uniMax(sx,sy,sz){
    let best=0;
    for(const [ol,ow,oh] of ors){
      const c=Math.floor(sx/ol)*Math.floor(sy/ow)*Math.floor(sz/oh);
      if(c>best) best=c;
    }
    return best;
  }

  // Level-1: strip-pack (main + 3 uniform remainders)
  function stripMax(sx,sy,sz){
    if(sx<minDim||sy<minDim||sz<minDim) return 0;
    let best=0;
    for(const [ol,ow,oh] of ors){
      const nx=Math.floor(sx/ol),ny=Math.floor(sy/ow),nz=Math.floor(sz/oh);
      if(nx<=0||ny<=0||nz<=0) continue;
      const main=nx*ny*nz;
      const uL=nx*ol,uW=ny*ow,uH=nz*oh;
      const r=(sx-uL>=minDim)?uniMax(sx-uL,sy,sz):0;
      const b=(sy-uW>=minDim)?uniMax(uL,sy-uW,sz):0;
      const t=(sz-uH>=minDim)?uniMax(uL,uW,sz-uH):0;
      if(main+r+b+t>best) best=main+r+b+t;
    }
    return best;
  }

  // Level-2: primary block + each remainder strip uses stripMax
  let bestCount=0, bestPrimary=null;
  for(const [ol,ow,oh] of ors){
    const nx=Math.floor(cx/ol), ny=Math.floor(cy/ow), nz=Math.floor(cz/oh);
    if(nx<=0||ny<=0||nz<=0) continue;
    const main=nx*ny*nz;
    const uL=nx*ol, uW=ny*ow, uH=nz*oh;

    const r = (cx-uL>=minDim) ? stripMax(cx-uL, cy, cz) : 0;
    const b = (cy-uW>=minDim) ? stripMax(uL, cy-uW, cz) : 0;
    const t = (cz-uH>=minDim) ? stripMax(uL, uW, cz-uH) : 0;

    const total=main+r+b+t;
    if(total>bestCount){
      bestCount=total;
      bestPrimary={ol,ow,oh,nx,ny,nz};
    }
  }

  return {
    count: bestCount,
    nx: bestPrimary?bestPrimary.nx:0,
    ny: bestPrimary?bestPrimary.ny:0,
    nz: bestPrimary?bestPrimary.nz:0,
    dims: bestPrimary?[bestPrimary.ol,bestPrimary.ow,bestPrimary.oh]:[L,W,H]
  };
}

// ─── Single-variety placement generator (2-level strip-packing) ─────────────
// Real logistics practice: fill main block, then fill 3 remainder strips,
// each strip itself uses strip-packing (not just uniform fill).
// This captures 2 levels of remainder utilization.
function singleVarietyPlace(cx,cy,cz,unit){
  const ors=allowedOrients(unit.L,unit.W,unit.H,unit.uprightOnly);
  if(!ors.length) return [];
  const minDim=Math.min(unit.L,unit.W,unit.H);
  const limit=isFinite(unit.remaining)?unit.remaining:1e7;

  // Level-0: best uniform fill for a space
  function uniInfo(sx,sy,sz){
    let best=0,bo=null;
    for(const [ol,ow,oh] of ors){
      const nx=Math.floor(sx/ol),ny=Math.floor(sy/ow),nz=Math.floor(sz/oh);
      const c=nx*ny*nz;
      if(c>best){best=c;bo={ol,ow,oh,nx,ny,nz};}
    }
    return bo?{count:best,...bo}:null;
  }

  // Level-1: strip-pack a sub-space (main + 3 uniform remainder strips)
  function stripCount(sx,sy,sz){
    if(sx<minDim||sy<minDim||sz<minDim) return 0;
    let best=0;
    for(const [ol,ow,oh] of ors){
      const nx=Math.floor(sx/ol),ny=Math.floor(sy/ow),nz=Math.floor(sz/oh);
      if(nx<=0||ny<=0||nz<=0) continue;
      const main=nx*ny*nz;
      const uL=nx*ol,uW=ny*ow,uH=nz*oh;
      const rC=(sx-uL>=minDim)?(uniInfo(sx-uL,sy,sz)||{count:0}).count:0;
      const bC=(sy-uW>=minDim)?(uniInfo(uL,sy-uW,sz)||{count:0}).count:0;
      const tC=(sz-uH>=minDim)?(uniInfo(uL,uW,sz-uH)||{count:0}).count:0;
      if(main+rC+bC+tC>best) best=main+rC+bC+tC;
    }
    return best;
  }

  // Level-2: For the primary split, each remainder strip uses stripCount
  let bestTotal=0,bestCfg=null;
  for(const [ol,ow,oh] of ors){
    const nx=Math.floor(cx/ol),ny=Math.floor(cy/ow),nz=Math.floor(cz/oh);
    if(nx<=0||ny<=0||nz<=0) continue;
    const main=nx*ny*nz;
    const uL=nx*ol,uW=ny*ow,uH=nz*oh;
    // Each remainder strip gets strip-packed (1 level of recursion)
    const rC=(cx-uL>=minDim)?stripCount(cx-uL,cy,cz):0;
    const bC=(cy-uW>=minDim)?stripCount(uL,cy-uW,cz):0;
    const tC=(cz-uH>=minDim)?stripCount(uL,uW,cz-uH):0;
    const total=main+rC+bC+tC;
    if(total>bestTotal){
      bestTotal=total;
      bestCfg={ol,ow,oh,nx,ny,nz,uL,uW,uH};
    }
  }
  if(!bestCfg) return [];

  // Generate placements: main block + recursive strip placements
  const placements=[];
  let placed=0;

  function addBlock(info,ox,oy,oz){
    if(!info||placed>=limit) return;
    const capZ = (unit.maxStack&&unit.maxStack>=1)?Math.min(info.nz, unit.maxStack):info.nz;
    for(let iz=0;iz<capZ&&placed<limit;iz++)
      for(let ix=0;ix<info.nx&&placed<limit;ix++)
        for(let iy=0;iy<info.ny&&placed<limit;iy++){
          placements.push({
            x:ox+ix*info.ol, y:oy+iy*info.ow, z:oz+iz*info.oh,
            L:info.ol, W:info.ow, H:info.oh,
            unitIdx:unit.unitIdx, productIdx:unit.productIdx,
            weight:unit.weight||0,
            productName:unit.productName||'', name:unit.subName||unit.productName||'',
            color:unit.color||'#888888', type:unit.type||'',
            stackMeta:unit.stackMeta||null,
          });
          placed++;
        }
  }

  // Recursively place strip: find best primary + uniform remainders, generate placements
  function placeStrip(sx,sy,sz,ox,oy,oz){
    if(sx<minDim||sy<minDim||sz<minDim||placed>=limit) return;
    let bestSt=null,bestStTotal=0;
    for(const [sol,sow,soh] of ors){
      const snx=Math.floor(sx/sol),sny=Math.floor(sy/sow),snz=Math.floor(sz/soh);
      if(snx<=0||sny<=0||snz<=0) continue;
      const smain=snx*sny*snz;
      const suL=snx*sol,suW=sny*sow,suH=snz*soh;
      const srI=(sx-suL>=minDim)?uniInfo(sx-suL,sy,sz):null;
      const sbI=(sy-suW>=minDim)?uniInfo(suL,sy-suW,sz):null;
      const stI=(sz-suH>=minDim)?uniInfo(suL,suW,sz-suH):null;
      const total=smain+(srI?srI.count:0)+(sbI?sbI.count:0)+(stI?stI.count:0);
      if(total>bestStTotal){
        bestStTotal=total;
        bestSt={sol,sow,soh,snx,sny,snz,suL,suW,suH,
                rI:srI?{...srI,ox:ox+suL,oy:oy,oz:oz}:null,
                bI:sbI?{...sbI,ox:ox,oy:oy+suW,oz:oz}:null,
                tI:stI?{...stI,ox:ox,oy:oy,oz:oz+suH}:null};
      }
    }
    if(!bestSt) return;
    addBlock({ol:bestSt.sol,ow:bestSt.sow,oh:bestSt.soh,
              nx:bestSt.snx,ny:bestSt.sny,nz:bestSt.snz},ox,oy,oz);
    if(bestSt.rI) addBlock(bestSt.rI, bestSt.rI.ox, bestSt.rI.oy, bestSt.rI.oz);
    if(bestSt.bI) addBlock(bestSt.bI, bestSt.bI.ox, bestSt.bI.oy, bestSt.bI.oz);
    if(bestSt.tI) addBlock(bestSt.tI, bestSt.tI.ox, bestSt.tI.oy, bestSt.tI.oz);
  }

  // Place main block
  addBlock({ol:bestCfg.ol,ow:bestCfg.ow,oh:bestCfg.oh,
            nx:bestCfg.nx,ny:bestCfg.ny,nz:bestCfg.nz},0,0,0);
  // Place remainder strips using strip-packing
  if(cx-bestCfg.uL>=minDim) placeStrip(cx-bestCfg.uL,cy,cz, bestCfg.uL,0,0);
  if(cy-bestCfg.uW>=minDim) placeStrip(bestCfg.uL,cy-bestCfg.uW,cz, 0,bestCfg.uW,0);
  if(cz-bestCfg.uH>=minDim) placeStrip(bestCfg.uL,bestCfg.uW,cz-bestCfg.uH, 0,0,bestCfg.uH);

  return placements;
}

// ─── Height-map for support validation ────────────────────────────────────────
const GRID_RES = 5;
class HeightMap {
  constructor(containerL, containerW){
    this.containerL=containerL; this.containerW=containerW;
    this.nx=Math.ceil(containerL/GRID_RES); this.ny=Math.ceil(containerW/GRID_RES);
    this.grid=[];
    for(let ix=0;ix<this.nx;ix++) this.grid[ix]=new Float32Array(this.ny);
  }
  addBox(x,y,z,L,W,H){
    const topZ=z+H;
    const ix0=Math.floor(x/GRID_RES), iy0=Math.floor(y/GRID_RES);
    const ix1=Math.min(Math.ceil((x+L)/GRID_RES),this.nx);
    const iy1=Math.min(Math.ceil((y+W)/GRID_RES),this.ny);
    for(let ix=ix0;ix<ix1;ix++) for(let iy=iy0;iy<iy1;iy++)
      if(this.grid[ix][iy]<topZ) this.grid[ix][iy]=topZ;
  }
  supportRatio(x,y,z,L,W){
    if(z<=0.01) return 1.0;
    const tol=0.5;
    const ix0=Math.floor(x/GRID_RES), iy0=Math.floor(y/GRID_RES);
    const ix1=Math.min(Math.ceil((x+L)/GRID_RES),this.nx);
    const iy1=Math.min(Math.ceil((y+W)/GRID_RES),this.ny);
    let supported=0, total=0;
    for(let ix=ix0;ix<ix1;ix++) for(let iy=iy0;iy<iy1;iy++){
      total++;
      if(this.grid[ix][iy]>=z-tol) supported++;
    }
    return total===0?0:supported/total;
  }
  maxHeightAt(x,y,L,W){
    const ix0=Math.floor(x/GRID_RES), iy0=Math.floor(y/GRID_RES);
    const ix1=Math.min(Math.ceil((x+L)/GRID_RES),this.nx);
    const iy1=Math.min(Math.ceil((y+W)/GRID_RES),this.ny);
    let maxH=0;
    for(let ix=ix0;ix<ix1;ix++) for(let iy=iy0;iy<iy1;iy++)
      if(this.grid[ix][iy]>maxH) maxH=this.grid[ix][iy];
    return maxH;
  }
}

// ─── Layer-block best-fit helpers ────────────────────────────────────────────
function layerBestFit(unit, spaceL, spaceW, maxH){
  const orients=allowedOrients(unit.L,unit.W,unit.H,unit.uprightOnly);
  let best=null, bestCount=0;
  for(const [oL,oW,oH] of orients){
    if(oH>maxH) continue;
    const nx=Math.floor(spaceL/oL), ny=Math.floor(spaceW/oW);
    if(nx<=0||ny<=0) continue;
    if(nx*ny>bestCount){ bestCount=nx*ny; best={oL,oW,oH,nx,ny}; }
  }
  return best;
}

function sortUnits(units){
  return units.slice().sort((a,b)=>{
    const wa=a.weight||0, wb=b.weight||0;
    if(wb!==wa) return wb-wa;
    const va=a.L*a.W*a.H, vb=b.L*b.W*b.H;
    if(vb!==va) return vb-va;
    return (a.unitIdx||0)-(b.unitIdx||0);
  });
}

// ─── Main packing: SKU-driven wall-building (人工装柜逻辑) ─────────────────
// Rules enforced:
//   1. 柜尾→柜门 (x=0 → x=CL), 下→上 (z=0 → z=CH), 大→小
//   2. 一层未铺满80%宽度 → 禁止上层放箱
//   3. 同SKU连续装，形成整面墙
//   4. 大箱/重箱优先底部
//   5. 上层支撑面 ≥75%
//   6. 禁止单箱补洞 (≥2箱连续)
//   7. 优先规则矩形排布 (整行整列)
// ──────────────────────────────────────────────────────────────────────────────
function legacyPackContainer(container, units){
  // ── 物理作业容差：装载余量(涨箱) + 箱门/角件避让 ──
  const margin = (PACK_CFG.marginPct||0)/100;
  const doorClr = (PACK_CFG.doorClearCm||0);
  const CL=Math.max(1, container.L*(1-margin) - doorClr); // 可用长度 (扣除关门避让)
  const CW=Math.max(1, container.W*(1-margin));            // 可用宽度
  const CH=Math.max(1, container.H*(1-margin));            // 可用高度
  const containerVolume=container.L*container.W*container.H; // 原始体积(用于装载率)

  // ── Single-variety fast path: use dedicated strip-packing ──
  if(units.length===1){
    const u0=units[0];
    const totalQty=(u0.qty===null||u0.qty===undefined)?Infinity:u0.qty;
    const svPlacements=singleVarietyPlace(CL,CW,CH,{
      ...u0,
      unitIdx: u0.unitIdx!==undefined?u0.unitIdx:0,
      remaining: totalQty
    });
    return { placements:svPlacements, steps:generateSteps(svPlacements) };
  }
  // Multiple units with same dimensions: use strip packing then distribute spatially
  const distinctDims=new Set(units.map(u=>`${u.L},${u.W},${u.H},${!!u.uprightOnly},${u.maxStack},${u.weight}`));
  if(distinctDims.size===1){
    const u0=units[0];
    const totalQty=units.reduce((s,u)=>{
      const q=(u.qty===null||u.qty===undefined)?Infinity:u.qty;
      return isFinite(s)&&isFinite(q)?s+q:Infinity;
    },0);
    const svPlacements=singleVarietyPlace(CL,CW,CH,{
      ...u0, unitIdx:0, remaining:totalQty
    });
    // Distribute placements across units in spatial order (each unit gets a contiguous wall section)
    svPlacements.sort((a,b)=>Math.abs(a.x-b.x)>1?a.x-b.x:Math.abs(a.z-b.z)>1?a.z-b.z:a.y-b.y);
    const quotas=units.map(u=>{
      const q=(u.qty===null||u.qty===undefined)?Infinity:u.qty;
      return isFinite(q)?q:null;
    });
    const hasFinite=quotas.some(q=>q!==null);
    let idx=0;
    for(let ui=0;ui<units.length&&idx<svPlacements.length;ui++){
      const u=units[ui];
      const quota=quotas[ui];
      const remaining=svPlacements.length-idx;
      const unitsLeft=units.length-ui;
      const n=quota!==null?Math.min(quota,remaining):
              (hasFinite?remaining:Math.ceil(remaining/unitsLeft));
      for(let i=0;i<n&&idx<svPlacements.length;i++,idx++){
        const p=svPlacements[idx];
        p.unitIdx=u.unitIdx!==undefined?u.unitIdx:ui;
        p.productIdx=u.productIdx!==undefined?u.productIdx:ui;
        p.productName=u.productName||'';
        p.name=u.subName||u.productName||'';
        p.color=u.color||'#888888';
        p.type=u.type||'';
        p.stackMeta=u.stackMeta||null;
      }
    }
    return { placements:svPlacements, steps:generateSteps(svPlacements) };
  }

  // ── Multi-variety: SKU-driven wall-building (人工装柜逻辑) ──
  // Outer loop iterates SKUs (not spaces).
  // Each SKU builds contiguous walls before the next SKU starts.

  const workUnits=units.map((u,i)=>({
    ...u,
    unitIdx: u.unitIdx!==undefined?u.unitIdx:i,
    remaining:(u.qty===null||u.qty===undefined)?Infinity:u.qty,
    volume:u.L*u.W*u.H,
    weight:u.weight||0,
    uprightOnly:!!u.uprightOnly,
  }));

  const finiteUnits=workUnits.filter(u=>isFinite(u.remaining));
  const infiniteUnits=workUnits.filter(u=>!isFinite(u.remaining));

  // For unlimited SKUs: give generous remaining (full container capacity).
  // Phase 1 X-range limit is controlled by maxX per SKU, not remaining count.
  // remaining only serves as a safety counter for Phase 2/3 gap-filling.
  if(infiniteUnits.length>0){
    for(const u of infiniteUnits){
      const orients=allowedOrients(u.L,u.W,u.H,u.uprightOnly);
      let maxFit=0;
      for(const [oL,oW,oH] of orients){
        const nx=Math.floor(CL/oL), ny=Math.floor(CW/oW), nz=Math.floor(CH/oH);
        if(nx>0&&ny>=1&&nz>=1) maxFit=Math.max(maxFit, nx*ny*nz);
      }
      u.remaining=Math.max(10, maxFit);
    }
  }

  // Calculate X-range allocation for Phase 1 (per-SKU wall territory).
  // Real practice: supervisor divides container length among products.
  // Finite-qty SKUs get estimated X, unlimited split the remainder equally.
  let phase1XRanges={};
  {
    let finiteXEst=0;
    for(const u of finiteUnits){
      const orients=allowedOrients(u.L,u.W,u.H,u.uprightOnly);
      let bestPerCol=1, bestOL=u.L;
      for(const [oL,oW,oH] of orients){
        const ny=Math.floor(CW/oW), nz=Math.floor(CH/oH);
        if(ny>=2&&nz>=1&&ny*nz>bestPerCol){bestPerCol=ny*nz;bestOL=oL;}
      }
      const xNeeded=Math.ceil(u.remaining/bestPerCol)*bestOL;
      phase1XRanges[u.unitIdx]=xNeeded;
      finiteXEst+=xNeeded;
    }
    const remainingX=Math.max(0, CL-finiteXEst);
    const infShare=infiniteUnits.length>0 ? remainingX/infiniteUnits.length : 0;
    for(const u of infiniteUnits){
      phase1XRanges[u.unitIdx]=Math.max(infShare, CL/workUnits.length);
    }
  }

  // Sort: heavy first → large first (大箱/重箱优先底部)
  const skuOrder=[...finiteUnits,...infiniteUnits].sort((a,b)=>{
    const wa=a.weight||0, wb=b.weight||0;
    if(Math.abs(wb-wa)>0.01) return wb-wa;
    return b.volume-a.volume;
  });

  const heightMap=new HeightMap(CL,CW);
  // Per-SKU heightMaps: collision check queries OTHER SKUs only,
  // automatically ignoring same-SKU grid boundary contamination.
  const skuHMs={};
  for(const sku of skuOrder) skuHMs[sku.unitIdx]=new HeightMap(CL,CW);
  // Per-SKU vertical stack counters (counts THIS sku's boxes stacked in each column)
  // Used to enforce maxStack (承重/抗压约束) across all phases.
  const skuStack={};
  for(const sku of skuOrder){
    const nx=Math.ceil(CL/GRID_RES), ny=Math.ceil(CW/GRID_RES);
    const g=[]; for(let ix=0;ix<nx;ix++) g.push(new Float32Array(ny));
    skuStack[sku.unitIdx]={nx,ny,grid:g};
  }
  function colCountAbove(unitIdx, x, y, L, W){
    const sg=skuStack[unitIdx]; if(!sg) return 0;
    const ix0=Math.floor(x/GRID_RES), iy0=Math.floor(y/GRID_RES);
    const ix1=Math.min(Math.ceil((x+L)/GRID_RES), sg.nx);
    const iy1=Math.min(Math.ceil((y+W)/GRID_RES), sg.ny);
    let m=0;
    for(let ix=ix0;ix<ix1;ix++) for(let iy=iy0;iy<iy1;iy++) if(sg.grid[ix][iy]>m) m=sg.grid[ix][iy];
    return m;
  }
  function colSet(unitIdx, x, y, L, W, val){
    const sg=skuStack[unitIdx]; if(!sg) return;
    const ix0=Math.floor(x/GRID_RES), iy0=Math.floor(y/GRID_RES);
    const ix1=Math.min(Math.ceil((x+L)/GRID_RES), sg.nx);
    const iy1=Math.min(Math.ceil((y+W)/GRID_RES), sg.ny);
    for(let ix=ix0;ix<ix1;ix++) for(let iy=iy0;iy<iy1;iy++) sg.grid[ix][iy]=val;
  }
  // Helper: max height from all SKUs EXCEPT the given one
  function otherSkuMaxH(excludeIdx, x, y, L, W){
    let maxH=0;
    for(const [idx,hm] of Object.entries(skuHMs)){
      if(+idx===excludeIdx) continue;
      const h=hm.maxHeightAt(x,y,L,W);
      if(h>maxH) maxH=h;
    }
    return maxH;
  }
  const placements=[];

  // Choose best orientation for wall-building:
  // maximize width coverage (≥80% required), then height, then total count
  function chooseBestWallOrient(sku, availH){
    const orients=allowedOrients(sku.L,sku.W,sku.H,sku.uprightOnly);
    let best=null, bestScore=-1;
    for(const [oL,oW,oH] of orients){
      if(oH>availH) continue;
      const ny=Math.floor(CW/oW);
      const nz=Math.floor(availH/oH);
      if(ny<2||nz<1) continue; // ≥2 boxes per layer required
      const widthFill=(ny*oW)/CW;
      const heightFill=(nz*oH)/availH;
      let score=0;
      score+= widthFill>=0.80 ? 10000 : widthFill*5000;
      score+= heightFill*3000;
      score+= ny*nz*10;
      score+= widthFill*heightFill*2000;
      if(score>bestScore){ bestScore=score; best={oL,oW,oH,ny,nz}; }
    }
    return best;
  }

  // ── Phase 1: SKU-driven primary wall building ──
  // Each SKU fills entire cross-section walls from back (x=0) toward door
  // Shared wall frontier: each SKU starts where the previous one left off
  // This prevents gaps between SKU walls (人工装柜: adjacent walls, no gaps)
  let globalSearchX=0;

  for(const sku of skuOrder){
    if(sku.remaining<2) continue;

    const orient=chooseBestWallOrient(sku, CH);
    if(!orient) continue;
    const {oL,oW,oH,ny}=orient;

    // Start from shared wall frontier, not 0
    let searchX=globalSearchX;
    const skuStartX=searchX;
    // Last SKU extends to container door (CL) — fill remaining space completely
    const isLastSku=(sku===skuOrder[skuOrder.length-1]);
    const skuMaxX=isLastSku ? CL : skuStartX+(phase1XRanges[sku.unitIdx]||CL);

    while(sku.remaining>=2 && searchX+oL<=CL+0.01 && searchX<skuMaxX+0.01){
      // Find next valid X position where ≥2 boxes can be placed.
      // Use FULL heightMap check (detects real obstacles from other SKUs).
      let wallX=-1;
      // Scan at GRID_RES (5cm) steps for tight wall placement (no big gaps)
      for(let x=searchX; x+oL<=CL+0.01; x+=GRID_RES){
        let canPlace=0;
        for(let iy=0;iy<ny;iy++){
          const py=iy*oW;
          const baseZ=heightMap.maxHeightAt(x,py,oL,oW);
          if(baseZ+oH>CH+0.01) continue;
          if(baseZ>0.01 && heightMap.supportRatio(x,py,baseZ,oL,oW)<0.75) continue;
          canPlace++;
        }
        if(canPlace>=2){ wallX=x; break; }
      }
      if(wallX<0) break;

      // Build wall: multiple X columns, each column stacks layers bottom-up
      let totalPlacedInWall=0, colsUsed=0;
      let wallBaseZ=-1; // Base height for first column; reused for consecutive columns

      for(let ix=0; wallX+ix*oL+oL<=CL+0.01 && wallX+ix*oL<skuMaxX+0.01 && sku.remaining>=2; ix++){
        const colX=wallX+ix*oL;
        let placedInCol=0, prevLayerCount=0;

        // Determine base height for this column.
        // ix=0: use heightBins (global heightMap) to find most common surface height.
        // ix>0: reuse wallBaseZ for consistent wall height (人工装柜 stability).
        let baseZ;
        if(ix===0){
          const heightBins={};
          for(let iy=0;iy<ny;iy++){
            const h=Math.round(heightMap.maxHeightAt(colX,iy*oW,oL,oW)*10)/10;
            heightBins[h]=(heightBins[h]||0)+1;
          }
          baseZ=0; let baseCount=0;
          for(const [h,cnt] of Object.entries(heightBins)){
            if(cnt>baseCount||(cnt===baseCount&&+h<baseZ)){
              baseZ=+h; baseCount=cnt;
            }
          }
          wallBaseZ=baseZ;
        } else {
          baseZ=wallBaseZ;
        }

        // Build layers from baseZ upward
        for(let iz=0; baseZ+iz*oH+oH<=CH+0.01 && sku.remaining>=2; iz++){
          const layerZ=baseZ+iz*oH;

          // 80% rule: previous layer must be ≥80% filled before adding upper layer
          if(iz>0 && prevLayerCount/ny<0.80) break;

          // Collect valid Y positions for this layer
          const layerBoxes=[];
          for(let iy=0;iy<ny;iy++){
            const py=iy*oW;

            // Collision check using per-SKU heightMaps:
            // ix=0: use global heightMap (no same-SKU predecessor to contaminate)
            // ix>0: check OTHER SKUs only (ignores same-SKU grid boundary contamination)
            if(ix===0){
              const actualH=heightMap.maxHeightAt(colX,py,oL,oW);
              if(actualH>layerZ+1) continue;
            } else {
              const otherH=otherSkuMaxH(sku.unitIdx,colX,py,oL,oW);
              if(otherH>layerZ+1) continue;
            }

            if(layerZ+oH>CH+0.01) continue;

            // Support check (≥75%)
            if(layerZ>0.01){
              const support=heightMap.supportRatio(colX,py,layerZ,oL,oW);
              if(support<0.75) continue;
            }

            layerBoxes.push({x:colX, y:py, z:layerZ});
          }

          // ≥2 box rule: no single-box placement
          if(layerBoxes.length<2) break;

          // 80% rule for current layer
          if(iz>0 && layerBoxes.length/ny<0.80) break;

          // Place boxes in this layer
          const toPlace=Math.min(layerBoxes.length, sku.remaining);
          for(let bi=0;bi<toPlace;bi++){
            const pos=layerBoxes[bi];
            // 承重约束：本SKU该列已堆高度 + 1 不得超过 maxStack
            const newCount=colCountAbove(sku.unitIdx, pos.x, pos.y, oL, oW)+1;
            if(sku.maxStack && sku.maxStack>=1 && newCount>sku.maxStack) continue;
            placements.push({
              x:pos.x, y:pos.y, z:pos.z, L:oL, W:oW, H:oH,
              unitIdx:sku.unitIdx, productIdx:sku.productIdx,
              weight:sku.weight||0,
              productName:sku.productName||'', name:sku.subName||sku.productName||'',
              color:sku.color||'#888888', type:sku.type||'',
              stackMeta:sku.stackMeta||null,
            });
            heightMap.addBox(pos.x,pos.y,pos.z,oL,oW,oH);
            skuHMs[sku.unitIdx].addBox(pos.x,pos.y,pos.z,oL,oW,oH);
            colSet(sku.unitIdx, pos.x, pos.y, oL, oW, newCount);
            sku.remaining--;
            placedInCol++;
            totalPlacedInWall++;
          }

          prevLayerCount=layerBoxes.length;
        }

        if(placedInCol>0) colsUsed++;
        else break; // can't extend wall further in X
      }

      if(totalPlacedInWall===0){
        searchX+=GRID_RES; // skip this position
      } else {
        searchX=wallX+colsUsed*oL;
        // Update shared frontier so next SKU starts adjacent
        globalSearchX=Math.max(globalSearchX, searchX);
      }
    }
  }

  // Re-allocate unlimited SKUs for Phase 2/3: generous remaining so
  // top-fill and gap-fill can pack every remaining space.
  // Estimate remaining capacity from heightMap to avoid over-allocating.
  for(const sku of skuOrder){
    const isUnlimited = (sku.qty===null || sku.qty===undefined);
    if(isUnlimited && sku.remaining<=5){
      const orients=allowedOrients(sku.L,sku.W,sku.H,sku.uprightOnly);
      let maxFit=0;
      for(const [oL,oW,oH] of orients){
        const nx=Math.floor(CL/oL), ny=Math.floor(CW/oW), nz=Math.floor(CH/oH);
        if(nx>0&&ny>0&&nz>0) maxFit=Math.max(maxFit, nx*ny*nz);
      }
      // 40% of full container — generous enough for gap-filling
      sku.remaining=Math.max(20, Math.ceil(maxFit*0.4));
    }
  }

  // ── Phase 2: Layer-based top-fill ──
  // Place full/partial layers on top of Phase 1 walls.
  // Relaxed rules: ≥2 boxes, ≥50% width, height tolerance ±5cm.
  // Real practice: workers stack boxes on existing walls wherever there's support.
  let phase2Changed=true;
  let phase2Passes=0;
  while(phase2Changed && phase2Passes<20){
    phase2Changed=false;
    phase2Passes++;

    for(const sku of skuOrder){
      if(sku.remaining<2) continue;
      const orients=allowedOrients(sku.L,sku.W,sku.H,sku.uprightOnly);

      for(const [oL,oW,oH] of orients){
        if(sku.remaining<2) break;
        const ny=Math.floor(CW/oW);
        if(ny<2) continue;

        for(let x=0; x+oL<=CL+0.01 && sku.remaining>=2; x+=GRID_RES){
          // Find valid positions across width at this X
          const layerBoxes=[];
          for(let iy=0;iy<ny;iy++){
            const py=iy*oW;
            const baseZ=heightMap.maxHeightAt(x,py,oL,oW);
            if(baseZ+oH>CH+0.01) continue;
            if(baseZ>0.01){
              const support=heightMap.supportRatio(x,py,baseZ,oL,oW);
              if(support<0.70) continue;
            }
            layerBoxes.push({x, y:py, z:baseZ});
          }

          if(layerBoxes.length<2) continue;
          // 50% width rule (relaxed from 80% — allows partial layers on uneven surfaces)
          if(layerBoxes.length/ny<0.50) continue;

          // Group by similar height (±5cm tolerance for uneven walls)
          const heightGroups={};
          for(const b of layerBoxes){
            const hKey=Math.round(b.z/5)*5; // 5cm bins
            if(!heightGroups[hKey]) heightGroups[hKey]=[];
            heightGroups[hKey].push(b);
          }
          // Place the largest consistent group
          const groups=Object.values(heightGroups).sort((a,b)=>b.length-a.length);
          for(const group of groups){
            if(group.length<2) continue;
            const toPlace=Math.min(group.length, sku.remaining);
            for(let bi=0;bi<toPlace;bi++){
              const pos=group[bi];
              const newCount=colCountAbove(sku.unitIdx, pos.x, pos.y, oL, oW)+1;
              if(sku.maxStack && sku.maxStack>=1 && newCount>sku.maxStack) continue;
              placements.push({
                x:pos.x, y:pos.y, z:pos.z, L:oL, W:oW, H:oH,
                unitIdx:sku.unitIdx, productIdx:sku.productIdx,
              weight:sku.weight||0,
                productName:sku.productName||'', name:sku.subName||sku.productName||'',
                color:sku.color||'#888888', type:sku.type||'',
                stackMeta:sku.stackMeta||null,
              });
              heightMap.addBox(pos.x,pos.y,pos.z,oL,oW,oH);
              if(skuHMs[sku.unitIdx]) skuHMs[sku.unitIdx].addBox(pos.x,pos.y,pos.z,oL,oW,oH);
              colSet(sku.unitIdx, pos.x, pos.y, oL, oW, newCount);
              sku.remaining--;
              phase2Changed=true;
            }
            break; // only place the best group per X position per pass
          }
        }
      }
    }
  }

  // ── Phase 3: Aggressive gap-fill (补空隙) ──
  // Real warehouse practice: after main walls and layers, workers fill any
  // remaining gaps with individual boxes. No minimum count, no width rule.
  // Only requirement: ≥70% support and fits within container.
  // Tries all orientations to find boxes that fit into remaining spaces.
  let phase3Changed=true;
  let phase3Passes=0;
  while(phase3Changed && phase3Passes<10){
    phase3Changed=false;
    phase3Passes++;

    for(const sku of skuOrder){
      if(sku.remaining<=0) continue;
      const orients=allowedOrients(sku.L,sku.W,sku.H,sku.uprightOnly);

      for(const [oL,oW,oH] of orients){
        if(sku.remaining<=0) break;

        for(let gx=0; gx+oL<=CL+0.01 && sku.remaining>0; gx+=GRID_RES){
          for(let gy=0; gy+oW<=CW+0.01 && sku.remaining>0; gy+=GRID_RES){
            const baseZ=heightMap.maxHeightAt(gx,gy,oL,oW);
            if(baseZ+oH>CH+0.01) continue;
            if(baseZ>0.01 && heightMap.supportRatio(gx,gy,baseZ,oL,oW)<0.70) continue;
            const newCount=colCountAbove(sku.unitIdx, gx, gy, oL, oW)+1;
            if(sku.maxStack && sku.maxStack>=1 && newCount>sku.maxStack) continue;

            placements.push({
              x:gx, y:gy, z:baseZ, L:oL, W:oW, H:oH,
              unitIdx:sku.unitIdx, productIdx:sku.productIdx,
              weight:sku.weight||0,
              productName:sku.productName||'', name:sku.subName||sku.productName||'',
              color:sku.color||'#888888', type:sku.type||'',
              stackMeta:sku.stackMeta||null,
            });
            heightMap.addBox(gx,gy,baseZ,oL,oW,oH);
            if(skuHMs[sku.unitIdx]) skuHMs[sku.unitIdx].addBox(gx,gy,baseZ,oL,oW,oH);
            colSet(sku.unitIdx, gx, gy, oL, oW, newCount);
            sku.remaining--;
            phase3Changed=true;
          }
        }
      }
    }
  }

  return { placements, steps: generateSteps(placements) };
}

// ─── Step generation: worker-friendly instructions ───────────────────────────
// Groups placements by SKU (same SKU = one step), ordered by loading sequence.
// Format: "底层起装 [产品名] [列]×[排]×[层] (N箱)"
function generateSteps(placements){
  // Candidate scoring only. Final results get dependency-checked end-door order.
  return LoadingSequence.steps([...placements].sort((a,b)=>a.x-b.x||a.z-b.z||a.y-b.y));
}

// ─── Scoring function ────────────────────────────────────────────────────────
function scorePackingResult(container, placements, steps){
  const containerVol=container.L*container.W*container.H;
  let usedVol=0;
  for(const p of placements) usedVol+=p.L*p.W*p.H;
  const utilization=containerVol>0?usedVol/containerVol:0;

  let skuSwitches=0;
  for(let i=1;i<steps.length;i++) if(steps[i].unitIdx!==steps[i-1].unitIdx) skuSwitches++;
  const stepPenalty=Math.min(steps.length/20,1);
  const switchPenalty=Math.min(skuSwitches/10,1);
  const avgBlockSize=steps.length>0?steps.reduce((s,st)=>s+st.count,0)/steps.length:0;
  const blockRegularity=Math.min(avgBlockSize/10,1);
  const simplicity=Math.max(0,1-stepPenalty*0.4-switchPenalty*0.3)*0.5+blockRegularity*0.5;

  let bottomArea=0, heavyAtBottom=0, totalWeight=0;
  const maxZ=placements.reduce((m,p)=>Math.max(m,p.z+p.H),0);
  for(const p of placements){
    if(p.z<1) bottomArea+=p.L*p.W;
    const w=p.weight||0;
    totalWeight+=w;
    if(w>0&&maxZ>0) heavyAtBottom+=w*(1-p.z/maxZ);
  }
  const floorCoverage=Math.min(bottomArea/(container.L*container.W),1);
  const weightDist=totalWeight>0?heavyAtBottom/totalWeight:1;
  const stability=floorCoverage*0.6+weightDist*0.4;

  const score=utilization*0.5+simplicity*0.3+stability*0.2;
  return {score,utilization,simplicity,stability};
}

// ─── Center of Gravity (三维复合重心) ────────────────────────────────────────
// 计算每个箱体重心贡献：CoG = Σ(mᵢ·cᵢ) / Σmᵢ，cᵢ = 箱体中心坐标。
// 未录入重量时退化为几何中心（等质量），并在结果中标注。
function computeCoG(placements, container){
  const L=container.L, W=container.W, H=container.H;
  let M=0, sx=0, sy=0, sz=0;
  const hasWeight=placements.length>0 && placements.every(p=>p.weight>0 && isFinite(p.weight));
  for(const p of placements){
    const w=(p.weight && isFinite(p.weight) && p.weight>0) ? p.weight : 0;
    
    const m = hasWeight ? w : p.L*p.W*p.H; // 无重量时按等质量求几何中心
    M += m;
    sx += m*(p.x + p.L/2);
    sy += m*(p.y + p.W/2);
    sz += m*(p.z + p.H/2);
  }
  if(M<=0) return null;
  const cog={ x:sx/M, y:sy/M, z:sz/M };
  // 偏移百分比：相对集装箱几何中心
  const offX=((cog.x - L/2)/(L/2))*100;   // 长度方向 (柜尾→柜门)
  const offY=((cog.y - W/2)/(W/2))*100;   // 左右偏重
  const offZ=((cog.z - H/2)/(H/2))*100;   // 高度 (越低越稳)
  const lenWarn = Math.abs(offX) > PACK_CFG.warnLenPct;
  const sideWarn = Math.abs(offY) > PACK_CFG.warnSidePct;
  return { cog, offX, offY, offZ, lenWarn, sideWarn, hasWeight,
           tipRisk: lenWarn||sideWarn };
}

// ─── Backward-compatible wrapper ─────────────────────────────────────────────
function packMixedShelf(container, units){
  const result=packContainer(container, units);
  packMixedShelf._lastSteps=result.steps;
  return result.placements;
}

function simulateKnown(units){
  const containerType = document.getElementById('containerType').value;
  const mhRaw = +document.getElementById('maxHeight').value;
  const mh = mhRaw>0 ? fromDispLen(mhRaw) : 0;
  const containersUsed = [];
  const targets = units.map(u=>({ ...u, remaining: u.qty }));

  let availableKeys;
  if(containerType==='auto') availableKeys = ['20GP','40GP','40HQ','45HQ'];
  else if(containerType==='custom'){
    const L=fromDispLen(valOrPh(document.getElementById('contL')));
    const W=fromDispLen(valOrPh(document.getElementById('contW')));
    const H=fromDispLen(valOrPh(document.getElementById('contH')));
    return simulateKnownSingle({L,W,H,name:'Custom',key:'custom',maxWeight:Infinity}, targets);
  } else {
    const c = {...CONTAINERS[containerType], key:containerType};
    if(mh>0&&mh<c.H) c.H=mh;
    return simulateKnownSingle(c, targets);
  }

  const byKey = {};
  availableKeys.forEach(k=>{
    const c = {...CONTAINERS[k], key:k};
    if(mh>0&&mh<c.H) c.H=mh;
    byKey[k] = c;
  });

  let safety = 100;
  const hasFiniteRemaining = () => targets.some(t=>!t.isUnlimited && t.remaining>0);
  while(hasFiniteRemaining() && safety-->0){
    const activeUnits = targets.filter(t=>t.remaining>0)
      .map(t=>({...t, unitIdx: t.__unitIdx, qty: t.remaining}));
    let picked = null;
    for(const k of ['20GP','40GP','40HQ','45HQ']){
      const c = byKey[k];
      const pr = packContainer(c, activeUnits);
      const counts = {};
      pr.placements.forEach(p=>{ counts[p.unitIdx]=(counts[p.unitIdx]||0)+1; });
      const fitsAll = activeUnits.every(u=> (counts[u.unitIdx]||0) >= u.remaining);
      if(fitsAll){
        picked = { container:c, placements:pr.placements, steps:pr.steps, counts };
        break;
      }
    }
    if(!picked){
      const c = byKey['45HQ'];
      const pr = packContainer(c, activeUnits);
      const counts = {};
      pr.placements.forEach(p=>{ counts[p.unitIdx]=(counts[p.unitIdx]||0)+1; });
      picked = { container:c, placements:pr.placements, steps:pr.steps, counts };
    }
    if(picked.placements.length===0) break;
    Object.keys(picked.counts).forEach(k=>{
      const tg = targets.find(t=>t.__unitIdx===+k);
      if(tg) tg.remaining -= picked.counts[k];
    });
    const vol = picked.placements.reduce((s,p)=>s+p.L*p.W*p.H,0);
    picked.volume = vol;
    picked.fillRate = vol/(picked.container.L*picked.container.W*picked.container.H);
    containersUsed.push(picked);
  }
  return containersUsed;
}

function simulateKnownSingle(container, targets){
  const used = [];
  let safety = 100;
  const hasFiniteRemaining = () => targets.some(t=>!t.isUnlimited && t.remaining>0);
  while(hasFiniteRemaining() && safety-->0){
    const activeUnits = targets.filter(t=>t.remaining>0)
      .map(t=>({...t, unitIdx: t.__unitIdx, qty: t.remaining}));
    const pr = packContainer(container, activeUnits);
    const counts = {};
    pr.placements.forEach(p=>{ counts[p.unitIdx]=(counts[p.unitIdx]||0)+1; });
    if(pr.placements.length===0) break;
    Object.keys(counts).forEach(k=>{
      const tg = targets.find(t=>t.__unitIdx===+k);
      if(tg) tg.remaining -= counts[k];
    });
    const vol = pr.placements.reduce((s,p)=>s+p.L*p.W*p.H,0);
    used.push({
      container, placements:pr.placements, steps:pr.steps, counts,
      volume: vol,
      fillRate: vol/(container.L*container.W*container.H)
    });
  }
  return used;
}

// ---------- OPTIMIZE ----------
function syncPackCfg(){
  const raw=document.getElementById('loadMargin')?.value;
  const m=raw===''?NaN:Number(raw);
  if(!Number.isFinite(m)||m<0||m>5)throw new Error('装载余量须为 0–5%。 / Margin must be 0–5%.');
  PACK_CFG.marginPct=m;
}

let activePackingWorker=null;
let inputRevisionA=0;
function invalidatePlanA(){
  inputRevisionA++;if(activePackingWorker)activePackingWorker.cancel();
  const hadResult=!!lastResult;lastResult=null;
  if(!hadResult)return;
  const result=document.getElementById('results'),kpi=document.getElementById('kpiA');
  if(result)result.innerHTML='<div class="empty-state">输入已变更，请重新计算。 / Inputs changed; calculate again.</div>';
  if(kpi)kpi.innerHTML='';clearScene();hideReplay();animate();
}
async function runOptimize(){
  if(activePackingWorker){ activePackingWorker.cancel(); return; }
  invalidatePlanA();const revision=inputRevisionA;
  try {
    syncPackCfg();
    const mh=document.getElementById('maxHeight');if(mh.value!==''&&(!Number.isFinite(+mh.value)||+mh.value<=0))throw new Error('限高必须大于 0，或留空。 / Height limit must be positive or blank.');
    const all=expandUnits(), units=RATIO_MODE?all.filter(u=>u.type!=='set'):all;
    const req={units,containers:ratioContainers(),config:{...PACK_CFG},
      mode:RATIO_MODE?'ratio':units.some(u=>u.qty!=null)?'known':'max',fill:RATIO_FILL,ignoredSets:all.length-units.length,inputWarnings:[]};
    if(products.some(p=>p.type==='set'?p.parts.some(pt=>['L','W','H'].some(k=>pt[k]==null)):['L','W','H'].some(k=>p[k]==null)))req.inputWarnings.push('有尺寸留空，使用界面示例尺寸：此结果仅供演示，实际货物需填写实测尺寸。 / Missing dimensions use example values: demonstration only.');
    req.containers.forEach(c=>PackingGeometry.validateInput(c,units));
    setPackingBusy(true);
    const result=await new Promise((resolve,reject)=>{
      if(typeof Worker==='undefined'||location.protocol==='file:') {reject(new Error('请通过 HTTP 服务打开项目，以启用独立计算线程。 / Open via the included HTTP server.'));return;}
      const worker=new Worker('optimizer-worker.js?v=20261212A');activePackingWorker=worker;
      const timer=setTimeout(()=>{worker.terminate();reject(new Error('计算超过 60 秒，已停止。请减少货物种类或拆分任务。 / Calculation timed out.'));},60000);
      worker.cancel=()=>{clearTimeout(timer);worker.terminate();reject(new Error('已停止 / Stopped'));};
      worker.onmessage=e=>{if(e.data.progress){showRatioBusy(true,'计算中 / Computing · '+e.data.progress);return;}
        clearTimeout(timer);worker.terminate();if(e.data.error)reject(new Error(e.data.error));else resolve(e.data.result);};
      worker.onerror=e=>{clearTimeout(timer);worker.terminate();reject(new Error(e.message||'计算线程加载失败 / Worker failed'));};
      worker.postMessage(req);
    });
    if(revision!==inputRevisionA)return;
    lastResult=result;selectedContainerIdx=0;
    if(result.mode==='known')renderResultsKnown(result);
    else if(result.mode==='ratio')renderResultsRatio(result);
    else renderResultsMax(result);
    renderPlanWarnings(result);
    const first=result.mode==='known'?result.containersUsed[0]:result.mode==='ratio'?result:result.best;
    if(first)render3DContainer(first);else{clearScene();hideReplay();}
    if(window.innerWidth<=960)document.getElementById('viewport').scrollIntoView({behavior:'smooth',block:'start'});
  } catch(e){ if(revision===inputRevisionA)alert(e.message); }
  finally{activePackingWorker=null;setPackingBusy(false);}
}
function setPackingBusy(on){
  const btn=document.getElementById('optimizeA');
  if(btn)btn.textContent=on?'停止计算 / Stop':t('optimize');
  showRatioBusy(on,'正在检查摆放与约束 / Checking placements…');
}
function renderPlanWarnings(r){
  const parent=document.getElementById('results');
  parent.querySelector('.plan-notices')?.remove();
  const node=document.createElement('div');node.className='plan-notices';
  const status=document.createElement('p');status.className='plan-warning';status.textContent='已核对输入约束与数量一致性；未校验装卸通道、抗压、绑扎或轴荷。 / Checked input constraints and counts; handling access, strength, securing and axle loads are not verified.';node.appendChild(status);
  for(const msg of r.warnings||[]){const el=document.createElement('p');el.className='plan-warning';el.textContent=msg;node.appendChild(el);}
  for(const item of r.unplaced||[]){const el=document.createElement('p');el.className='plan-warning';el.textContent=`未装 / Unpacked: ${item.name} × ${item.qty}`;node.appendChild(el);}
  parent.prepend(node);
}

// =====================================================================
// SET LOAD — 按比例拼柜（套装装载）
// =====================================================================
// 需求：给定各外箱固定比例（如 外箱1 : 外箱2 = 1 : 2），测算单柜最多能装多少「完整套」。
// 做法：**不改动 packContainer 的摆放逻辑**，只在它外层做套数搜索，摆放规则与原来完全一致：
//   ① 按柜容（留 5% 余量）与载重估算套数上界 kUp
//   ② 在 [1, kUp] 上二分：把 ratio×k 当作各 SKU 的目标数量交给 packContainer 试装，
//      各款全部装下 → 该套数可行，否则不可行
//   ③ 二分后再向上线性补探至多 3 次，补偿启发式算法可能出现的非单调
// 全程约 10~16 次 packContainer 调用；每次调用后 await 让出主线程，界面不会假死。
//
// 补装模式（RATIO_FILL，默认关闭）：保住 k 套不变，只用柜内剩余空间多塞箱子，
// 套数不下降则配比仍然精确，只是某款会多出「超装部分」（策略细节见 fillRatioFit 注释）。
// =====================================================================

// 让出主线程，给浏览器机会刷新进度提示（装箱是同步计算，必须主动分片）
function ratioUIYield(){
  return new Promise(res => requestAnimationFrame(()=> setTimeout(res, 0)));
}

// 目标柜型：指定柜型返回 1 个；auto 返回 4 个候选（随后按理论上界挑最优）
function ratioContainers(){
  const rawPayload=document.getElementById('payloadLimit')?.value;
  const payload=rawPayload==null||rawPayload===''?null:fromDispWt(+rawPayload);
  if(payload!=null&&(!Number.isFinite(payload)||payload<=0))throw new Error('载重上限须大于 0。 / Payload must be positive.');
  const containerType = document.getElementById('containerType').value;
  const mhRaw = +document.getElementById('maxHeight').value;
  const mh = mhRaw>0 ? fromDispLen(mhRaw) : 0;
  if(containerType==='custom'){
    const L=fromDispLen(valOrPh(document.getElementById('contL')));
    const W=fromDispLen(valOrPh(document.getElementById('contW')));
    const H=fromDispLen(valOrPh(document.getElementById('contH')));
    return [{ L, W, H:mh>0?Math.min(H,mh):H, name:t('custom'), key:'custom', maxWeight:payload??Infinity }];
  }
  const keys = containerType==='auto' ? ['20GP','40GP','40HQ','45HQ'] : [containerType];
  return keys.map(k=>{
    const c = { ...CONTAINERS[k], key:k };
    if(mh>0 && mh<c.H) c.H = mh;
    if(payload!=null)c.maxWeight=payload;
    return c;
  });
}

// 试装 k 套：把比例放大 k 倍作为各 SKU 的目标数量，交给原装箱算法
function tryRatioFit(container, units, ratios, k){
  const targetUnits = units.map((u,i)=>({ ...u, unitIdx:i, qty: ratios[i]*k, isUnlimited:false }));
  const pr = packContainer(container, targetUnits);
  const counts = {};
  pr.placements.forEach(p=>{ counts[p.unitIdx]=(counts[p.unitIdx]||0)+1; });
  const ok = targetUnits.every((u,i)=> (counts[i]||0) >= u.qty);
  const vol = pr.placements.reduce((s,p)=>s+p.L*p.W*p.H,0);
  return { ok, placements:pr.placements, steps:pr.steps, counts,
           volume:vol, fillRate: vol/(container.L*container.W*container.H) };
}

// 补装（RATIO_FILL）：在「保住 k 套」的前提下，用柜内剩余空间尽量多塞箱子。
// 关键点：**不能**直接不限量重装 —— 那样算法会优先抢装好装的款，导致比例失衡、可配套数暴跌
// （实测 1:1 用例会从 224 套掉到 128 套）。正确做法是：
//   把「参与成套的其他款」配额锁定为 ratio×k，只放开其中一款不限量去填剩余空间，
//   逐款试一遍，只接受「套数不下降且箱数增加」的方案，取箱数最多者。
// 若没有任何一款能多塞（柜子确实满了），fillUnit 保持 null，结果等同严格模式。
function fillRatioFit(container, units, ratios, kBase){
  const base = tryRatioFit(container, units, ratios, kBase);
  let best = { placements:base.placements, steps:base.steps, counts:base.counts,
               sets:kBase, volume:base.volume, fillRate:base.fillRate, fillUnit:null };
  for(let j=0; j<units.length; j++){
    const tu = units.map((u,i)=>({ ...u, unitIdx:i, qty: i===j ? null : ratios[i]*kBase }));
    const pr = packContainer(container, tu);
    const counts = {};
    pr.placements.forEach(p=>{ counts[p.unitIdx]=(counts[p.unitIdx]||0)+1; });
    let sets = Infinity;
    units.forEach((u,i)=>{ sets = Math.min(sets, Math.floor((counts[i]||0)/ratios[i])); });
    if(!isFinite(sets)) sets = 0;
    if(sets < kBase) continue;                                  // 套数下降 → 弃用
    if(pr.placements.length <= best.placements.length) continue; // 没多装 → 弃用
    const vol = pr.placements.reduce((s,p)=>s+p.L*p.W*p.H,0);
    best = { placements:pr.placements, steps:pr.steps, counts, sets,
             volume:vol, fillRate: vol/(container.L*container.W*container.H), fillUnit:j };
  }
  return best;
}

function showRatioBusy(on, msg){
  const el = document.getElementById('ratioBusy');
  if(!el) return;
  el.textContent = msg || t('ratioCalc');
  el.style.display = on ? 'block' : 'none';
}

async function runRatioOptimize(){
  const allUnits = expandUnits();
  const ignoredSets = allUnits.filter(u=>u.type==='set').length;
  const units = allUnits.filter(u=>u.type!=='set');
  if(!units.length){ alert(t('ratioNoFit')); return; }
  units.forEach((u,i)=>{ u.unitIdx=i; u.__unitIdx=i; u.isUnlimited=false; });
  const ratios = units.map(u=> u.ratio||1);

  const cands = ratioContainers();
  const groupVol = units.reduce((s,u,i)=> s + ratios[i]*u.L*u.W*u.H, 0);
  const groupWt  = units.reduce((s,u,i)=> s + ratios[i]*(u.weight||0), 0);

  // 套数上界：受柜容（留 5% 余量）与载重双重约束
  const upperOf = c=>{
    let k = Math.floor(c.L*c.W*c.H*0.95/groupVol);
    if(groupWt>0 && isFinite(c.maxWeight)) k = Math.min(k, Math.floor(c.maxWeight/groupWt));
    return Math.max(1, Math.min(k, 20000));
  };
  let container = cands[0], kUp = upperOf(cands[0]);
  if(cands.length>1){
    cands.forEach(c=>{ const k=upperOf(c); if(k>kUp){ kUp=k; container=c; } });
  }

  showRatioBusy(true);
  try{
    await ratioUIYield();
    let lo=1, hi=kUp, best=0, bestRes=null, calls=0;
    while(lo<=hi){
      const mid = (lo+hi)>>1;
      const r = tryRatioFit(container, units, ratios, mid); calls++;
      await ratioUIYield();
      if(r.ok){ best=mid; bestRes=r; lo=mid+1; } else { hi=mid-1; }
    }
    for(let k=best+1; k<=Math.min(best+3, kUp); k++){
      const r = tryRatioFit(container, units, ratios, k); calls++;
      await ratioUIYield();
      if(r.ok){ best=k; bestRes=r; } else break;
    }
    if(!bestRes){
      renderRatioNone(container, units, ratios, ignoredSets);
      return;
    }
    let result = {
      mode:'ratio', container, units, ratios,
      sets:best, counts:bestRes.counts, placements:bestRes.placements,
      steps:bestRes.steps, volume:bestRes.volume, fillRate:bestRes.fillRate,
      strict:!RATIO_FILL, calls, upper:kUp, ignoredSets
    };
    if(RATIO_FILL){
      // 补装：保住 k 套不变，逐款尝试用柜内剩余空间多塞箱子（策略详见 fillRatioFit 注释）
      const strictBoxes = bestRes.placements.length;
      const f = fillRatioFit(container, units, ratios, best);
      calls += units.length + 1;
      await ratioUIYield();
      result = { ...result, sets:f.sets, counts:f.counts, placements:f.placements,
                 steps:f.steps, volume:f.volume, fillRate:f.fillRate, calls,
                 strict:false, strictBoxes, fillUnit:f.fillUnit };
    }
    lastResult = result;
    renderResultsRatio(result);
    render3DContainer(result);
  } finally {
    showRatioBusy(false);
  }
}

function renderRatioNone(container, units, ratios, ignoredSets){
  const box = document.getElementById('results');
  box.innerHTML = `<div class="result-box">
    <h4>🧩 ${t('ratioResult')}</h4>
    <div class="result-row warn"><span>${t('ratioNoFit')}</span><span class="val">0</span></div>
    <div class="result-row"><span>${t('ratioSummary')}</span><span class="val">${ratios.join(' : ')}</span></div>
    <div class="result-row"><span>${t('containerType')}</span><span class="val">${container.name}</span></div>
    ${ignoredSets?`<div class="hint" style="color:#d97706;margin-top:6px">${t('ratioNoSet')}</div>`:''}
  </div>`;
  renderKPI({ fillRate:0, totalPcs:0, totalCbm:0, totalWeight:0, maxWeight:null });
}

function renderResultsRatio(r){
  const box = document.getElementById('results');
  let totalW=0, totalCbm=0;
  (r.placements||[]).forEach(p=>{ totalW += (p.weight||0); totalCbm += p.L*p.W*p.H/1e6; });
  const totalPcs = (r.placements||[]).length;
  renderKPI({
    fillRate: r.fillRate,
    totalPcs,
    totalCbm, totalWeight: totalW,
    maxWeight: (r.container.maxWeight && isFinite(r.container.maxWeight)) ? r.container.maxWeight : null
  });
  const ratioStr = r.ratios.join(' : ');
  let html = `<div class="result-box">
    <h4>🧩 ${t('ratioResult')} <span class="tag">${r.strict?t('ratioStrict'):t('ratioFillMode')}</span></h4>
    <div class="result-row good"><span>${t('ratioSets')}</span>
      <span class="val" style="font-size:15px">${fmt(r.sets)} ${t('ratioSetsUnit')}</span></div>
    <div class="result-row"><span>${t('ratioSummary')}</span><span class="val">${ratioStr}</span></div>
    <div class="result-row"><span>${t('containerType')}</span><span class="val">${r.container.name}</span></div>
    <div class="result-row ${rateClass(r.fillRate)}"><span>${t('avgFill')}</span>
      <span class="val">${rateBadge(r.fillRate)}</span></div>
    <div class="progress"><div class="progress-bar" style="width:${Math.min(100,r.fillRate*100)}%"></div></div>
    ${r.strict
      ? `<div class="hint" style="margin-top:6px">${t('ratioRemain')}: ${pct(Math.max(0,1-r.fillRate))}</div>`
      : `<div class="hint" style="margin-top:6px;color:#d97706">${t('ratioFillNote')}</div>`}
  </div>`;
  html += `<div class="result-box"><h4>📦 ${t('ratioPerSet')}</h4>`;
  r.units.forEach((u,i)=>{
    const per = r.ratios[i], total = r.counts[i]||0;
    const over = r.strict ? 0 : Math.max(0, total - per*r.sets);
    html += `<div class="result-row">
      <span><span class="legend-swatch" style="display:inline-block;width:10px;height:10px;background:${u.color};border-radius:2px;margin-right:5px"></span>${u.subName}</span>
      <span class="val">${fmt(per)} × ${fmt(r.sets)} = <strong>${fmt(total)}</strong>${over>0?` <span style="color:#d97706">(+${fmt(over)})</span>`:''}</span></div>`;
  });
  html += `<div class="hint" style="margin-top:6px">${t('ratioTotal')}: ${fmt(totalPcs)}</div>`;
  if(!r.strict){
    html += (r.fillUnit!=null)
      ? `<div class="hint" style="margin-top:4px;color:#b45309">${t('ratioFillExtra', { name: (r.units[r.fillUnit]||{}).subName || '' })}</div>`
      : `<div class="hint" style="margin-top:4px">${t('ratioFillNone')}</div>`;
  }
  if(r.ignoredSets) html += `<div class="hint" style="color:#d97706">${t('ratioNoSet')}</div>`;
  html += `</div>`;
  if(r.steps) html += renderSteps(r.steps);
  html += renderCoGBox(computeCoG(r.placements||[], r.container));
  box.innerHTML = html + renderLegend(r.units);
  renderPlanWarnings(r);
}

// 切换「按比例拼柜」模式：产品卡的数量输入 → 比例输入
function toggleRatioMode(on){
  RATIO_MODE = (on!==undefined) ? !!on : !RATIO_MODE;
  const panel = document.getElementById('ratioPanel');
  if(panel) panel.style.display = RATIO_MODE ? 'block' : 'none';
  const cb = document.getElementById('ratioMode');
  if(cb) cb.checked = RATIO_MODE;
  refreshProducts();
  updateRatioSummary();
}

// 顶部实时显示当前比例串（1 : 2）
function updateRatioSummary(){
  const el = document.getElementById('ratioSummary');
  if(!el) return;
  if(!RATIO_MODE){ el.textContent = ''; return; }
  let us;try{us=expandUnits().filter(u=>u.type!=='set');}catch(e){el.textContent=LANG==='zh'?'请完成有效参数':'Complete valid inputs';return;}
  el.textContent = us.length ? t('ratioSummary') + ': ' + us.map(u=>u.ratio||1).join(' : ') : '';
}

// ---------- RESULT RENDERING ----------
function fmt(n,d){ return (n==null||!isFinite(n))?'-':n.toLocaleString(undefined,{maximumFractionDigits:d??0}); }
function pct(n){ return (n*100).toFixed(1)+'%'; }
function getTargetRate(){ const v=+document.getElementById('targetRate').value; return (v>0&&v<=100)?v/100:null; }
function rateClass(r){ const tg=getTargetRate(); if(tg==null) return ''; return r>=tg?'good':'warn'; }
function rateBadge(r){ const tg=getTargetRate(); if(tg==null) return pct(r);
  return `${pct(r)} ${r>=tg?'✓':'⚠'} (${t('target')} ${(tg*100).toFixed(0)}%)`; }

function summarizeMix(containersUsed){
  const counts={};
  containersUsed.forEach(c=>{ counts[c.container.name]=(counts[c.container.name]||0)+1; });
  return Object.keys(counts).map(k=>`${counts[k]}×${k}`).join(' + ');
}

function renderLegend(units){
  const byProd = {};
  units.forEach(u=>{
    if(!byProd[u.productIdx]){
      byProd[u.productIdx] = { name: u.productName, color: u.color, type: u.type, units: [] };
    }
    byProd[u.productIdx].units.push(u);
  });
  let html = `<div class="result-box"><h4>🎨 ${LANG==='zh'?'图例':'Legend'}</h4>`;
  Object.values(byProd).forEach(g=>{
    const typeName = g.type==='standard'?t('typeStd'):g.type==='stack'?t('typeStk'):t('typeSet');
    html += `<div class="legend-item">
      <div class="legend-swatch" style="background:${g.color}"></div>
      <div><strong>${g.name}</strong>
        <span style="color:#8b95a8;font-size:11px">[${typeName}]</span>
        <div style="color:#8b95a8;font-size:11px">
          ${g.units.map(u=>{
            const dims = fmtDims(u.L,u.W,u.H);
            if(u.type==='stack' && u.stackMeta){
              return `${u.subName}: ${dims} (${t('stackedDim')})`;
            }
            return `${u.subName}: ${dims}`;
          }).join('<br>')}
        </div>
      </div>
    </div>`;
  });
  html += `</div>`;
  return html;
}

function renderCoGBox(cog){
  if(!cog) return '';
  const cls = cog.tipRisk ? 'warn' : 'good';
  const warnTxt = cog.tipRisk
    ? `<span style="color:#ef4444;font-weight:700">⚠ ${LANG==='zh'?'偏移超过设定阈值':'Offset above threshold'}</span>`
    : `<span style="color:#10b981;font-weight:700">✓ ${LANG==='zh'?'偏移在设定阈值内':'Offset within threshold'}</span>`;
  const wtNote = cog.hasWeight ? '' : ` <span style="color:#b45309">(${LANG==='zh'?'重量不完整·体积中心':'Incomplete weights · volume centre'})</span>`;
  return `<div class="result-box"><h4>⚖️ ${LANG==='zh'?'三维重心 CoG':'Center of Gravity'}</h4>
    <div class="result-row"><span>${LANG==='zh'?'状态':'Status'}</span><span class="val ${cls}">${warnTxt}${wtNote}</span></div>
    <div class="result-row"><span>CoG (X, Y, Z)</span><span class="val">${fmtLen(cog.cog.x)}, ${fmtLen(cog.cog.y)}, ${fmtLen(cog.cog.z)}</span></div>
    <div class="result-row ${Math.abs(cog.offX)>PACK_CFG.warnLenPct?'warn':''}"><span>${LANG==='zh'?'长度偏移':'Length off'}</span><span class="val">${cog.offX.toFixed(1)}% (≤${PACK_CFG.warnLenPct}%)</span></div>
    <div class="result-row ${Math.abs(cog.offY)>PACK_CFG.warnSidePct?'warn':''}"><span>${LANG==='zh'?'左右偏重':'Side off'}</span><span class="val">${cog.offY.toFixed(1)}% (≤${PACK_CFG.warnSidePct}%)</span></div>
    <div class="result-row"><span>${LANG==='zh'?'高度偏移':'Height off'}</span><span class="val">${cog.offZ.toFixed(1)}%</span></div>
  </div>`;
}

function renderSteps(steps){
  if(!steps||!steps.length) return '';
  const zh = LANG==='zh';
  let html = `<div class="result-box"><h4>📋 ${zh?'端门装柜步骤':'End-door Loading Steps'}</h4>
    <div class="steps-list">`;
  steps.forEach(s=>{
    const instr = zh
      ? `${t('wordLoad')} ${escapeHTML(s.name)} ${s.count}${t('wordBox')}`
      : `${t('wordLoad')} ${escapeHTML(s.name)}: ${s.count} ${t('wordBox')}s`;
    const detail = zh
      ? `距封闭端 ${fmtLen(s.minX)} · 底面高度 ${fmtLen(s.minZ)} · ${t('wordOrient')} ${fmtDims(s.dims[0],s.dims[1],s.dims[2])}`
      : `From closed end ${fmtLen(s.minX)} · Base height ${fmtLen(s.minZ)} · ${t('wordOrient')} ${fmtDims(s.dims[0],s.dims[1],s.dims[2])}`;
    html += `<div class="step-item">
      <span class="step-num">${s.step}</span>
      <div class="step-body">
        <div class="step-instr">${instr}</div>
        <div class="step-detail">${detail}</div>
      </div>
    </div>`;
  });
  html += `</div></div>`;
  return html;
}

function renderResultsKnown(r){
  const box = document.getElementById('results');
  const mixSummary = summarizeMix(r.containersUsed);
  // KPI dashboard
  let totalW=0, totalCbm=0;
  r.containersUsed.forEach(cu=>{
    (cu.placements||[]).forEach(p=>{ totalW += (p.weight||0); totalCbm += p.L*p.W*p.H/1e6; });
  });
  renderKPI({
    fillRate: r.avgFillRate,
    totalPcs: Object.values(r.totalCounts).reduce((s,v)=>s+v,0),
    totalCbm, totalWeight: totalW,
    maxWeight: r.containersUsed.length===1?r.containersUsed[0].container.maxWeight:null
  });
  let html = '';
  html += `<div class="result-box">
    <h4>🏆 ${t('bestPlan')} <span class="tag">${t('knownMode')}</span></h4>
    <div class="result-row good"><span>${t('containersNeeded')}</span>
      <span class="val">${fmt(r.containersNeeded)} ${t('containerUnit')} · ${mixSummary}</span></div>
    <div class="result-row ${rateClass(r.avgFillRate)}"><span>${t('avgFill')}</span>
      <span class="val">${rateBadge(r.avgFillRate)}</span></div>
    <div class="progress"><div class="progress-bar" style="width:${Math.min(100,r.avgFillRate*100)}%"></div></div>
  </div>`;
  html += `<div class="result-box"><h4>🚚 ${t('perContainerPlan')}</h4>
    <div class="hint" style="margin-bottom:6px">${t('clickToView')}</div>`;
  r.containersUsed.forEach((cu,i)=>{
    const sel = i===selectedContainerIdx;
    const total = Object.values(cu.counts).reduce((s,v)=>s+v,0);
    html += `<div class="container-card ${sel?'selected':''}" onclick="selectContainer(${i})">
      <div class="result-row" style="font-weight:600">
        <span>${LANG==='zh'?t('first')+(i+1)+t('secContainer'):t('first')+(i+1)} · ${cu.container.name}</span>
        <span class="val">${fmt(total)} ${LANG==='zh'?'箱':'boxes'}</span>
      </div>
      <div class="result-row"><span>${t('utilisation')}</span><span class="val">${pct(cu.fillRate)}</span></div>
      <div style="margin-top:4px;line-height:1.7">`;
    Object.keys(cu.counts).forEach(k=>{
      const unit = r.units[+k];
      if(!unit) return;
      html += `<span style="display:inline-block;margin-right:8px;font-size:11px">
        <span class="legend-swatch" style="display:inline-block;width:9px;height:9px;background:${unit.color};border-radius:2px;margin-right:3px;vertical-align:middle"></span>${unit.subName}: <strong>${cu.counts[k]}</strong></span>`;
    });
    html += `</div></div>`;
  });
  html += `</div>`;
  // Loading steps for selected container
  const selCu = r.containersUsed[selectedContainerIdx];
  if(selCu && selCu.steps) html += renderSteps(selCu.steps);
  html += `<div class="result-box"><h4>📦 ${t('byProduct')}</h4>`;
  r.units.forEach((u,idx)=>{
    const total = r.totalCounts[idx] || 0;
    const isUnlimited = u.isUnlimited;
    const target = isUnlimited ? null : u.qty;
    const done = !isUnlimited && total >= (target||0);
    let extra = '';
    if(u.type==='stack' && u.stackMeta){
      const pieces = total * u.stackMeta.perStack;
      extra = ` (${fmt(pieces)} ${LANG==='zh'?'件':'pcs'} · ${u.stackMeta.perStack}/${LANG==='zh'?'叠':'stack'})`;
    }
    const valStr = isUnlimited
      ? `${fmt(total)} ${LANG==='zh'?'(填充剩余空间)':'(fill remaining)'}`
      : `${fmt(total)} / ${fmt(target)} ${done?'✓':''}`;
    html += `<div class="result-row">
      <span><span class="legend-swatch" style="display:inline-block;width:10px;height:10px;background:${u.color};border-radius:2px;margin-right:5px"></span>${u.subName}</span>
      <span class="val ${done?'good':''}">${valStr}${extra}</span></div>`;
  });
  html += `</div>`;
  const selCuR = r.containersUsed[selectedContainerIdx];
  if(selCuR) html += renderCoGBox(computeCoG(selCuR.placements||[], selCuR.container));
  box.innerHTML = html + renderLegend(r.units);
  renderPlanWarnings(r);
}

function renderResultsMax(r){
  const box = document.getElementById('results');
  const best = r.best;
  // KPI dashboard
  let totalW=0, totalCbm=0;
  (best.placements||[]).forEach(p=>{ totalW += (p.weight||0); totalCbm += p.L*p.W*p.H/1e6; });
  renderKPI({
    fillRate: best.fillRate,
    totalPcs: best.mixTotal,
    totalCbm, totalWeight: totalW,
    maxWeight: (best.container.maxWeight && isFinite(best.container.maxWeight)) ? best.container.maxWeight : null
  });
  let html = '';
  html += `<div class="result-box">
    <h4>🏆 ${t('bestPlan')} <span class="tag">${t('maxMode')}</span> — ${best.container.name}</h4>
    <div class="result-row good"><span>${LANG==='zh'?'本次方案可装':'Mixed Max'}</span>
      <span class="val">${fmt(best.mixTotal)} ${LANG==='zh'?'箱':'boxes'}</span></div>
    <div class="result-row ${rateClass(best.fillRate)}"><span>${t('utilisation')}</span>
      <span class="val">${rateBadge(best.fillRate)}</span></div>
    <div class="progress"><div class="progress-bar" style="width:${Math.min(100,best.fillRate*100)}%"></div></div>
  </div>`;
  html += `<div class="result-box"><h4>📊 ${t('maxMatrix')}</h4>
    <div class="hint" style="margin-bottom:6px">${t('maxMatrixHint')}</div>
    <table class="matrix">
      <tr><th>${LANG==='zh'?'外箱':'Carton'}</th>`;
  r.byContainer.forEach(bc=>{ html += `<th>${bc.container.name}</th>`; });
  html += `</tr>`;
  r.units.forEach((u,idx)=>{
    html += `<tr><td>
      <span class="legend-swatch" style="display:inline-block;width:10px;height:10px;background:${u.color};border-radius:2px;margin-right:4px;vertical-align:middle"></span>${u.subName}</td>`;
    r.byContainer.forEach(bc=>{
      const perU = bc.perUnit.find(pu=>pu.unit.unitIdx===u.unitIdx);
      html += `<td>${fmt(perU?perU.count:0)}</td>`;
    });
    html += `</tr>`;
  });
  html += `<tr class="mix-row"><td>${t('mixed')}</td>`;
  r.byContainer.forEach(bc=>{ html += `<td>${fmt(bc.mixTotal)}</td>`; });
  html += `</tr></table></div>`;
  if(r.byContainer.length>1){
    html += `<div class="result-box"><h4>🚚 ${LANG==='zh'?'选择集装箱查看 3D':'Select Container'}</h4>`;
    r.byContainer.forEach((bc,i)=>{
      const sel = bc.container.name===r.best.container.name && selectedContainerIdx===i;
      html += `<div class="container-card ${sel?'selected':''}" onclick="selectMaxContainer(${i})">
        <div class="result-row" style="font-weight:600">
          <span>${bc.container.name}</span>
          <span class="val">${fmt(bc.mixTotal)} ${LANG==='zh'?'箱':'boxes'} · ${pct(bc.fillRate)}</span>
        </div></div>`;
    });
    html += `</div>`;
  }
  // Loading steps for best container
  if(best.steps) html += renderSteps(best.steps);
  // Scoring detail
  if(best.scoring){
    const sc = best.scoring;
    html += `<div class="result-box"><h4>⚖️ ${LANG==='zh'?'综合评分':'Score'}</h4>
      <div class="result-row"><span>${LANG==='zh'?'综合得分':'Total'}</span><span class="val">${(sc.score*100).toFixed(1)}</span></div>
      <div class="result-row"><span>${LANG==='zh'?'装载率':'Utilization'} (50%)</span><span class="val">${pct(sc.utilization)}</span></div>
      <div class="result-row"><span>${LANG==='zh'?'操作简洁性':'Simplicity'} (30%)</span><span class="val">${(sc.simplicity*100).toFixed(1)}</span></div>
      <div class="result-row"><span>${LANG==='zh'?'占地与配重评分':'Footprint / weight score'} (20%)</span><span class="val">${(sc.stability*100).toFixed(1)}</span></div>
    </div>`;
  }
  if(best) html += renderCoGBox(computeCoG(best.placements||[], best.container));
  box.innerHTML = html + renderLegend(r.units);
  renderPlanWarnings(r);
}

function selectContainer(i){
  selectedContainerIdx = i;
  if(lastResult && lastResult.mode==='known'){
    renderResultsKnown(lastResult);
    render3DContainer(lastResult.containersUsed[i]);
  }
}
function selectMaxContainer(i){
  selectedContainerIdx = i;
  if(lastResult && lastResult.mode==='max'){
    lastResult.best = lastResult.byContainer[i];
    renderResultsMax(lastResult);
    render3DContainer(lastResult.byContainer[i]);
  }
}

// ---------- 3D ----------
let scene, camera, renderer, controls, boxesGroup, containerMesh;

function initThree(){
  const canvas=document.getElementById('canvas'),vp=document.getElementById('viewport');
  const w=vp.clientWidth||800,h=vp.clientHeight||500;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,w/h,.1,50000);
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});renderer.setSize(w,h,false);
  SceneKit.setup(scene,renderer,1400);
  controls=new THREE.OrbitControls(camera,canvas);controls.enableDamping=false;controls.addEventListener('change',animate);
  boxesGroup=new THREE.Group();scene.add(boxesGroup);
  drawContainer(589.8,235.2,239.3);frameCamera(589.8,235.2,239.3);
  initPick();new ResizeObserver(onResize).observe(vp);animate();
}
function onResize(){
  if(!renderer)return;
  const vp=document.getElementById('viewport');if(!vp.clientWidth||!vp.clientHeight)return;
  camera.aspect=vp.clientWidth/vp.clientHeight;camera.updateProjectionMatrix();renderer.setSize(vp.clientWidth,vp.clientHeight,false);
  if(currentSceneContainer)frameCamera(currentSceneContainer.L,currentSceneContainer.W,currentSceneContainer.H);
  animate();
}
function animate(){if(renderer&&scene&&camera&&document.getElementById('modeAView')?.style.display!=='none')renderer.render(scene,camera);}
function clearScene(){
  if(!scene)return;stopReplay();hlEdge=null;hideTooltip();
  SceneKit.clear(boxesGroup);if(containerMesh){SceneKit.dispose(containerMesh);containerMesh=null;}
  scene.children.filter(c=>c.userData?.tempHelper).forEach(SceneKit.dispose);animate();
}
let currentSceneContainer=null;
let containerCutaway=true;
function updateContainerViewUI(){
  const button=document.getElementById('cutawayToggle');if(button){button.textContent=containerCutaway?(LANG==='zh'?'查看外观':'Show exterior'):(LANG==='zh'?'查看剖视':'Show cutaway');button.setAttribute('aria-pressed',String(!containerCutaway));}
  const note=document.getElementById('endDoorNote');if(note)note.textContent=LANG==='zh'
    ? (containerCutaway?'端门装卸：柜内深处 → 门口。侧壁、顶板仅作剖视隐藏。':'端门装卸：柜内深处 → 门口。当前为完整外观，可切换剖视查看货物。')
    : (containerCutaway?'End-door loading: closed end → doors. Side wall and roof are hidden only for the cutaway.':'End-door loading: closed end → doors. Exterior view; switch to cutaway to see cargo.');
}
function toggleContainerCutaway(){containerCutaway=!containerCutaway;SceneKit.setCutaway(containerMesh,containerCutaway);updateContainerViewUI();animate();}

function makeLabelSprite(text, bg){
  const canvas = document.createElement('canvas');
  canvas.width=256; canvas.height=80;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg || 'rgba(30,42,68,0.9)';
  ctx.fillRect(0,0,256,80);
  ctx.font = 'bold 42px -apple-system, "PingFang SC", sans-serif';
  ctx.fillStyle = '#fff'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text, 128, 40);
  const tex = new THREE.CanvasTexture(canvas); tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({map:tex, transparent:true, depthTest:false});
  return new THREE.Sprite(mat);
}

function drawContainer(L,W,H){
  if(!scene)return;
  currentSceneContainer={L,W,H};containerMesh=new THREE.Group();SceneKit.container(containerMesh,L,W,H);SceneKit.setCutaway(containerMesh,containerCutaway);scene.add(containerMesh);updateContainerViewUI();
}

function drawBox(x,y,z,L,W,H,color,label,meta){
  const geo = new THREE.BoxGeometry(L,H,W);
  const po = {polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1};
  const topCol = _lighten(color, 0.35);
  const sideCol = _darken(color, 0.18);
  const matSide  = new THREE.MeshLambertMaterial({color:sideCol, ...po});
  const matTop   = new THREE.MeshLambertMaterial({color:topCol, ...po});
  const matFront = new THREE.MeshLambertMaterial({color:color, ...po});
  // BoxGeometry face order: +X, -X, +Y, -Y, +Z, -Z
  const materials = [matSide, matSide, matTop, matSide, matFront, matFront];
  const mesh = new THREE.Mesh(geo, materials);
  mesh.position.set(x+L/2, z+H/2, y+W/2);
  const mdata = Object.assign({ pickable:true, z:z, x:x, boxColor:color }, meta||{});
  mesh.userData = mdata;
  boxesGroup.add(mesh);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({color:0x1A1A1A, transparent:true, opacity:0.5}));
  mesh.add(edges);
  // L-direction stripe on top face (child of mesh → visibility follows box)
  const stripeW = Math.max(L*0.06, 2);
  const stripeGeo = new THREE.PlaneGeometry(stripeW, W*0.7);
  const stripeMat = new THREE.MeshBasicMaterial({color:_darken(color,0.45), side:THREE.DoubleSide, depthWrite:false});
  const stripe = new THREE.Mesh(stripeGeo, stripeMat);
  stripe.rotation.x = -Math.PI/2;
  stripe.position.set(stripeW/2 + L*0.04 - L/2, H/2 + 0.3, 0);
  mesh.add(stripe);
  if(label){
    const sp = makeLabelSprite(label, 'rgba(30,42,68,0.92)');
    const sz = Math.min(L,W)*0.7;
    sp.scale.set(sz*2.2, sz*0.65, 1);
    sp.position.set(0, H/2+8, 0);
    mesh.add(sp);
  }
  return mesh;
}

function drawStackBox(x,y,z,L,W,H,color,label,stackMeta,meta){
  const mesh = drawBox(x,y,z,L,W,H,color,label,meta);
  if(!stackMeta || stackMeta.perStack<=1) return mesh;
  // Add a prominent "×N" quantity badge on front face (child of mesh)
  const n = stackMeta.perStack;
  const badge = makeLabelSprite('×'+n, 'rgba(16,185,129,0.92)');
  const bSz = Math.max(Math.min(L,H)*0.35, 18);
  badge.scale.set(bSz*2, bSz*0.7, 1);
  badge.position.set(0, 0, -W/2-3);
  mesh.add(badge);
  return mesh;
}

function drawPlacements(placements){
  // Preserve the exact verified end-door sequence used by the loading report.
  const ordered=placements;
  const records=ordered.map((p,i)=>({x:p.x+p.L/2,y:p.z+p.H/2,z:p.y+p.W/2,L:p.L,H:p.H,W:p.W,color:p.color,
    meta:{name:p.productName||p.name,dims:[p.L,p.W,p.H],weight:p.weight,index:i+1,layer:Math.round(p.z/p.H)+1,row:Math.round(p.y/p.W)+1,col:Math.round(p.x/p.L)+1}}));
  SceneKit.cargo(boxesGroup,records);
  const legend=document.getElementById('sceneLegend');if(legend){legend.replaceChildren();const seen=new Set();for(const p of placements){if(seen.has(p.productIdx))continue;seen.add(p.productIdx);const item=document.createElement('span'),dot=document.createElement('i');dot.style.background=p.color;item.appendChild(dot);const text=document.createElement('span');text.innerHTML=p.productName||p.name;item.appendChild(text);legend.appendChild(item);}}
}

function frameCamera(L,W,H,mode='iso'){
  if(!camera)return;SceneKit.frame(camera,controls,L+W*.6,H*1.25,W*1.4,new THREE.Vector3(L/2+W*.18,H*.54,W/2),mode);animate();
}

function drawCoG(container, cog){
  const {L,W,H}=container;
  const dash = Math.max(L,W,H)*0.02;
  // 容器中心基准虚线（竖直中轴 + 中段水平中线）
  const vGeo=new THREE.BufferGeometry();
  vGeo.setAttribute('position', new THREE.Float32BufferAttribute([L/2,0,W/2, L/2,H,W/2],3));
  const vLine=new THREE.LineSegments(vGeo, new THREE.LineDashedMaterial({color:0x2563eb, dashSize:dash, gapSize:dash}));
  vLine.computeLineDistances(); vLine.userData.tempHelper=true; scene.add(vLine);

  const hGeo=new THREE.BufferGeometry();
  hGeo.setAttribute('position', new THREE.Float32BufferAttribute([0,H/2,W/2, L,H/2,W/2],3));
  const hLine=new THREE.LineSegments(hGeo, new THREE.LineDashedMaterial({color:0x2563eb, dashSize:dash, gapSize:dash}));
  hLine.computeLineDistances(); hLine.userData.tempHelper=true; scene.add(hLine);

  // 重心红球
  const r=Math.max(2, Math.min(L,W,H)*0.025);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(r,16,16), new THREE.MeshBasicMaterial({color:0xef4444}));
  ball.position.set(cog.cog.x, cog.cog.z, cog.cog.y); // 注意: 场景Y=高度=物理Z
  ball.userData.tempHelper=true; scene.add(ball);
  // 重心十字虚线 (从中心基准到红球)
  const cGeo=new THREE.BufferGeometry();
  cGeo.setAttribute('position', new THREE.Float32BufferAttribute([L/2,cog.cog.z,W/2, cog.cog.x,cog.cog.z,cog.cog.y],3));
  const cLine=new THREE.LineSegments(cGeo, new THREE.LineDashedMaterial({color:0xef4444, dashSize:dash, gapSize:dash}));
  cLine.computeLineDistances(); cLine.userData.tempHelper=true; scene.add(cLine);
  const lbl=makeLabelSprite('重心 CoG', 'rgba(239,68,68,0.95)');
  lbl.position.set(cog.cog.x, cog.cog.z+r+10, cog.cog.y);
  const sz=Math.min(L,W)*0.06+8; lbl.scale.set(sz*2.4, sz*0.6, 1);
  lbl.userData.tempHelper=true; scene.add(lbl);
}

function render3DContainer(cu){
  if(!renderer)return;
  clearScene();
  drawContainer(cu.container.L, cu.container.W, cu.container.H);
  drawPlacements(cu.placements||[]);
  const cog=computeCoG(cu.placements||[], cu.container);
  // CoG stays in the numeric panel to keep the cargo view unobstructed.
  frameCamera(cu.container.L, cu.container.W, cu.container.H);
  initReplay(cu.container.L);   // 从里端往门端逐排回放（真实装柜顺序）
}

function resetView(){
  if(lastResult){
    if(lastResult.mode==='known' && lastResult.containersUsed[selectedContainerIdx]){
      const cu = lastResult.containersUsed[selectedContainerIdx];
      frameCamera(cu.container.L, cu.container.W, cu.container.H);
    } else if(lastResult.mode==='max' && lastResult.best){
      const c = lastResult.best.container;
      frameCamera(c.L, c.W, c.H);
    }
  }
}

function exportPNG(){
  if(!renderer||!lastResult){alert('请先重新计算。 / Calculate first.');return;}highlightBox(null);renderer.render(scene,camera);
  ExportViewer.open({title:'装载视图 / Loading view',image:renderer.domElement.toDataURL('image/png'),filename:'packing-plan.png'});
}

// =====================================================================
// SIDE PANEL COLLAPSE
// =====================================================================
// v4: 折叠状态由全局 JS 变量驱动（不读 DOM class 判断，避免旧浏览器
// classList.toggle(第二参数) 兼容性差异导致状态错乱）；显隐一律用内联样式
// 强控并显式覆盖所有折叠属性，任何旧缓存 CSS 都无法再"误伤"面板。
const __panelState = { left: false, right: false };
const __panelClicks = { left: 0, right: 0 };
function togglePanel(side){
  __panelState[side] = !__panelState[side];
  __panelClicks[side]++;
  const badge = document.getElementById('verBadge');
  if (badge) badge.textContent = 'v5 · R' + __panelClicks.right + ' L' + __panelClicks.left;
  const L = __panelState.left, R = __panelState.right;
  document.querySelectorAll('.mode-view').forEach(v => {
    // 同步 class（供其它逻辑使用），但不再作为显隐状态源
    if (L) v.classList.add('collapsed-left'); else v.classList.remove('collapsed-left');
    if (R) v.classList.add('collapsed-right'); else v.classList.remove('collapsed-right');
    applyPanelState(v);
  });
  window.dispatchEvent(new Event('resize'));
}
// 折叠/展开的"内联三重强控"：display + grid 轨道 + 全属性覆盖。
// 不依赖 CSS class 折叠规则 —— 即使旧版本 HTML 的误伤 CSS 被缓存、
// 即使内核不支持某些新特性，display:none/'' 也是最基础的显隐手段，物理上不可能失败。
function applyPanelState(v){
  if(!v) return;
  const isB = v.classList.contains('b');
  const leftHidden  = __panelState.left;
  const rightHidden = __panelState.right;
  const L = leftHidden ? '0px' : 'var(--left-width)';
  const R = rightHidden ? '0px' : 'var(--right-width)';
  // 1) grid 轨道强制写入（内联优先级最高，覆盖任何旧缓存 CSS）
  v.style.gridTemplateColumns = L + ' minmax(0,1fr) ' + R;
  // 2) 面板 display + 全属性显隐强控（children 遍历，兼容性最稳）
  const kids = v.children;
  for (let i = 0; i < kids.length; i++) {
    const el = kids[i];
    if (!el) continue;
    // 显式固定列位置：display:none 的 item 不参与 grid 布局，若无显式列号，
    // 后续 item 会前移占位（左栏折叠时右栏被挤到 1fr、3D 区被挤到 0px）。
    el.style.gridColumn = String(i + 1);
    // 关键：min-width:0 防止 canvas 等子内容把 1fr 轨道撑爆
    //（#viewport 无 min-width:0 时，canvas 固定宽会把中间轨道撑大，
    //   右栏被挤出屏幕，表现为"看板展开后回不来"）
    el.style.minWidth = '0';
    if (!el.classList || !el.classList.contains('panel')) continue;
    const isRight = el.classList.contains('panel-right');
    const hide = isRight ? rightHidden : leftHidden;
    if (hide) {
      el.style.display = 'none';
      el.style.width = '0px'; el.style.minWidth = '0px';
      el.style.padding = '0px'; el.style.border = 'none';
      el.style.opacity = '0'; el.style.overflow = 'hidden';
    } else {
      el.style.display = '';
      el.style.width = 'auto'; el.style.minWidth = '0';
      el.style.padding = '14px'; el.style.border = 'none';
      if (isRight) el.style.borderLeft = '1px solid var(--border)';
      el.style.opacity = '1'; el.style.overflow = 'auto';
    }
  }
}

// =====================================================================
// 左侧栏卡片折叠（集装箱 / 外箱明细）
// 标题整行可点：点一下收起，再点展开。
// 折叠状态以 .section 上的 class 为唯一真源，并存进 localStorage，刷新后保持。
// 语言切换只改 textContent、不动 class，所以不会被冲掉；产品列表重渲染也只在
// .section-body 内部，同理不受影响。
// =====================================================================
const SEC_COLLAPSE_KEY = 'cc.secCollapsed';
function toggleSection(titleEl){
  const sec = titleEl && titleEl.parentElement;
  if (!sec || !sec.classList || !sec.classList.contains('section')) return;
  const collapsed = sec.classList.toggle('collapsed');
  if (titleEl.setAttribute) titleEl.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  saveSectionCollapse();
}
function saveSectionCollapse(){
  try {
    const m = {};
    const list = document.querySelectorAll('.section[id]');
    for (let i = 0; i < list.length; i++){
      m[list[i].id] = list[i].classList.contains('collapsed') ? 1 : 0;
    }
    localStorage.setItem(SEC_COLLAPSE_KEY, JSON.stringify(m));
  } catch(e){ /* 隐私模式 / 存储禁用时静默降级：只是不记忆，不影响折叠 */ }
}
function initSectionCollapse(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SEC_COLLAPSE_KEY) || '{}') || {}; } catch(e){ saved = {}; }
  const list = document.querySelectorAll('.section[id]');
  for (let i = 0; i < list.length; i++){
    const sec = list[i];
    const on  = !!saved[sec.id];
    if (on) sec.classList.add('collapsed'); else sec.classList.remove('collapsed');
    const t = sec.querySelector('.section-title.sec-toggle');
    if (t && t.setAttribute){
      t.setAttribute('aria-expanded', on ? 'false' : 'true');
      // 键盘可达性：折叠标题本质是个按钮，Tab 能聚焦、Enter/Space 能触发
      t.setAttribute('role', 'button');
      t.setAttribute('tabindex', '0');
      if (!t.__secKeyBound){
        t.__secKeyBound = true;
        t.addEventListener('keydown', function(ev){
          const k = ev.key;
          if (k === 'Enter' || k === ' ' || k === 'Spacebar'){
            ev.preventDefault();
            toggleSection(t);
          }
        });
      }
    }
  }
}

// =====================================================================
// QUICK VIEW SWITCH (Mode A) — top / front(door) / side / iso
// =====================================================================
let lastViewMode = 'iso';
function setView(mode){
  if(!currentSceneContainer||!camera)return;const {L,W,H}=currentSceneContainer;lastViewMode=mode;
  frameCamera(L,W,H,mode);
  document.querySelectorAll('#vpViewsA .vp-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===mode));
}

function resetView(){ setView('iso'); }

// =====================================================================
// RAYCASTER PICK + TOOLTIP (Mode A)
// =====================================================================
let hlEdge = null;
function initPick(){
  const el = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function onMove(e){
    const rect = el.getBoundingClientRect();
    pointer.x = ((e.clientX-rect.left)/rect.width)*2-1;
    pointer.y = -((e.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(boxesGroup.children, true);
    let found = null;
    for(const h of hits){
      if(h.object.isInstancedMesh){found=SceneKit.picked(h);if(found)break;continue;}
      let o=h.object;
      while(o && o!==boxesGroup && !o.userData.pickable) o=o.parent;
      if(o && o.userData.pickable && o.visible){ found=o; break; }
    }
    highlightBox(found);
    if(found) showTooltip(e.clientX, e.clientY, found.userData);
    else hideTooltip();
  }
  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', ()=>{ highlightBox(null); hideTooltip(); });
}
function highlightBox(mesh){
  if(hlEdge){ boxesGroup.remove(hlEdge); hlEdge.geometry.dispose(); hlEdge.material.dispose(); hlEdge=null; }
  if(!mesh){animate();return;}
  const g = new THREE.EdgesGeometry(mesh.geometry);
  const m = new THREE.LineBasicMaterial({color:0xffb020, transparent:true, opacity:0.95});
  hlEdge = new THREE.LineSegments(g, m);
  hlEdge.position.copy(mesh.position);
  hlEdge.scale.copy(mesh.scale);
  boxesGroup.add(hlEdge);animate();
}
function showTooltip(x,y,d){
  const tt = document.getElementById('tooltip');
  if(!tt) return;
  tt.style.display = 'block';
  tt.style.left = (x+14)+'px';
  tt.style.top  = (y+14)+'px';
  const dim = d.dims ? fmtDims(d.dims[0], d.dims[1], d.dims[2]) : '—';
  const wt  = (d.weight && d.weight>0) ? fmtWt(d.weight,1) : t('notEntered');
  const loc = (d.layer!=null && d.row!=null && d.col!=null)
    ? `${t('layer')} ${d.layer} · ${t('row')} ${d.row} · ${t('col')} ${d.col}` : '';
  tt.innerHTML = `<div class="tt-title">📦 ${d.name || t('box')}</div>
    <div class="tt-row"><span class="tt-k">${t('ttDim')}</span><span class="tt-v">${dim}</span></div>
    <div class="tt-row"><span class="tt-k">${t('ttBoxWt')}</span><span class="tt-v">${wt}</span></div>
    ${loc?`<div class="tt-row"><span class="tt-k">${t('ttPos')}</span><span class="tt-v">${loc}</span></div>`:''}`;
}
function hideTooltip(){
  const tt = document.getElementById('tooltip');
  if(tt) tt.style.display='none';
}

// =====================================================================
// LOADING STEP REPLAY (Mode A) — real-world order: from interior (FRONT,
// x=0) outward toward the door (x=L), column by column along the length
// =====================================================================
let replay = { boxes:[], maxLen:100, current:0, timer:null };
function initReplay(){
  stopReplay();replay.boxes=boxesGroup.userData.cargo?.userData.records||[];replay.maxLen=replay.boxes.length;replay.current=replay.maxLen;
  const bar=document.getElementById('replayBar');if(bar)bar.style.display=replay.maxLen?'flex':'none';
  const sl=document.getElementById('rpSlider');if(sl){sl.min=0;sl.max=replay.maxLen;sl.step=1;sl.value=replay.current;}
  document.getElementById('rpPlay').textContent='▶';applyReplay();
}
function applyReplay(){
  const n=Math.round(replay.current);SceneKit.showCount(boxesGroup,n);
  const sl=document.getElementById('rpSlider');if(sl)sl.value=n;
  const info=document.getElementById('rpInfo');if(info)info.textContent=n+' / '+replay.maxLen;
  highlightBox(null);hideTooltip();animate();
}
function toggleReplay(){
  if(!replay.boxes.length)return;const play=document.getElementById('rpPlay');
  if(replay.timer){stopReplay();play.textContent='▶';return;}
  if(replay.current>=replay.maxLen)replay.current=0;
  play.textContent='⏸';applyReplay();
  replay.timer=setInterval(()=>{replay.current=Math.min(replay.maxLen,replay.current+Math.max(1,Math.ceil(replay.maxLen/60)));applyReplay();
    if(replay.current>=replay.maxLen){stopReplay();play.textContent='▶';}},80);
}

function replayStep(d){
  if(!replay.maxLen) return;
  const step = replay.maxLen/10;
  replay.current = Math.max(0, Math.min(replay.maxLen, replay.current + d*step));
  applyReplay();
}
function replayTo(v){
  replay.current = +v;
  applyReplay();
}
function hideReplay(){
  stopReplay();
  const bar = document.getElementById('replayBar');
  if(bar) bar.style.display='none';
}
function stopReplay(){
  if(replay.timer){ clearInterval(replay.timer); replay.timer=null; }
}

// =====================================================================
// KPI DASHBOARD
// =====================================================================
function kpiRing(pctVal){
  const r = 24, circ = 2*Math.PI*r, filled = Math.max(0, Math.min(100, pctVal));
  const col = filled>=100 ? '#ef4444' : (filled>=70 ? '#10b981' : '#2563eb');
  return `<div class="kpi-ring">
    <svg width="58" height="58" viewBox="0 0 58 58">
      <circle cx="29" cy="29" r="${r}" fill="none" stroke="#e4e9f1" stroke-width="6"/>
      <circle cx="29" cy="29" r="${r}" fill="none" stroke="${col}" stroke-width="6"
              stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ*(1-filled/100)}"/>
    </svg>
    <span class="ring-val">${Math.round(filled)}%</span>
  </div>`;
}
function renderKPI(cfg,targetId){
  const el=document.getElementById(targetId||'kpiA');if(!el)return;
  const zh=LANG==='zh',complete=cfg.weightComplete??(lastResult?.units?.every(u=>u.weight>0)??true);
  const card=(label,value,sub)=>'<div class="kpi-card"><div class="kpi-label">'+label+'</div><div class="kpi-value">'+value+'</div><div class="kpi-sub">'+sub+'</div></div>';
  const mass=complete?fmtWt(cfg.totalWeight,0):'≥ '+fmtWt(cfg.totalWeight,0);
  const massNote=!complete?(zh?'重量不完整，未核定限重':'Incomplete weights'):(cfg.maxWeight?(zh?'限重 ':'Limit ')+fmtWt(cfg.maxWeight,0):(zh?'整批合计；逐柜核对限重':'Batch total; limits checked per container'));
  el.innerHTML=card(zh?'容积利用率':'Volume fill',pct(cfg.fillRate||0),cfg.fillLabel||(zh?'货物体积 / 柜内容积':'cargo / interior'))+
    card(zh?'装载毛重':'Gross weight',mass,massNote)+
    card(cfg.pcsLabel||(zh?'装载单元数':'Loading units'),fmt(cfg.totalPcs||0),cfg.pcsUnit||(zh?'箱 / 叠 / 套装子箱':'cartons / nested stacks / kit cartons'))+
    card(zh?'总体积':'Total volume',cfg.totalCbm?.toFixed(2)||'—','m³');
  if(cfg.totalPallets!=null)el.innerHTML+=card(zh?'托盘总数':'Pallets',fmt(cfg.totalPallets),zh?'整托不叠放':'Single pallet tier');
}

// =====================================================================
// LOADING PLAN REPORT — A4 print-friendly HTML (window.print → PDF)
// =====================================================================
function exportLoadingReport(){
  const zh = LANG==='zh';
  if(!lastResult){ alert(zh?'请先点击"计算装载方案"':'Run "Optimize" first'); return; }
  let cu=null, planTitle='';
  if(lastResult.mode==='known' && lastResult.containersUsed[selectedContainerIdx]){
    cu = lastResult.containersUsed[selectedContainerIdx];
    planTitle = (zh?'第 ':'#')+(selectedContainerIdx+1)+(zh?' 柜':'');
  } else if(lastResult.mode==='ratio'){
    cu=lastResult;planTitle=zh?'按比例装载':'Set load';
  } else if(lastResult.mode==='max' && lastResult.best){
    cu = lastResult.best;
    planTitle = zh?'装载估算方案':'Estimated loading plan';
  }
  if(!cu){ alert(zh?'无装载数据':'No data'); return; }
  // 3D snapshot (preserveDrawingBuffer is on)
  let shot='';
  const savedReplay=replay.current;
  try{SceneKit.showCount(boxesGroup,replay.maxLen);SceneKit.setCutaway(containerMesh,true);highlightBox(null);renderer.render(scene,camera);shot=renderer.domElement.toDataURL('image/png');}catch(e){}
  finally{if(renderer){SceneKit.showCount(boxesGroup,savedReplay);SceneKit.setCutaway(containerMesh,containerCutaway);animate();}}
  const placements = cu.placements||[];
  const cog = computeCoG(placements, cu.container);
  const steps = cu.steps||[];
  const totalBoxes = placements.length;
  const cbm = placements.reduce((s,p)=>s+p.L*p.W*p.H,0)/1e6;
  const gross = placements.reduce((s,p)=>s+(p.weight||0),0);
  const vol = cu.container.L*cu.container.W*cu.container.H;
  const fill = vol>0 ? (placements.reduce((s,p)=>s+p.L*p.W*p.H,0))/vol : 0;
  // Keep each loading unit separate: kit parts and partial nested stacks differ.
  const byProd={};
  placements.forEach(p=>{
    const k=p.unitIdx,u=lastResult.units.find(u=>u.unitIdx===k)||p;
    if(!byProd[k]) byProd[k]={name:u.subName||p.name||p.productName||('SKU-'+k), color:p.color||'#888', n:0, L:u.L,W:u.W,H:u.H};
    byProd[k].n++;
  });
  const legendRows = Object.values(byProd).map(g=>`
    <tr><td><span class="sw" style="background:${g.color}"></span>${g.name}</td>
    <td>${fmtDims(g.L,g.W,g.H)}</td><td class="num">${g.n}</td></tr>`).join('');
  const stepRows = (steps.length?steps:[]).map(s=>`
    <tr><td class="num">${s.step}</td><td>${s.name} · ${zh?'距封闭端':'From closed end'} ${fmtLen(s.minX)} · ${zh?'底面高度':'Base height'} ${fmtLen(s.minZ)}</td>
    <td>${fmtDims(...s.dims)}</td><td class="num">${s.count||''}</td></tr>`).join('');
  const cogHtml = cog ? `
    <table class="rt">
      <tr><th>CoG (X · Y · Z)</th><th>${zh?'长度偏移':'Length off'}</th><th>${zh?'左右偏重':'Side off'}</th><th>${zh?'状态':'Status'}</th></tr>
      <tr><td class="num">${fmtLen(cog.cog.x)}, ${fmtLen(cog.cog.y)}, ${fmtLen(cog.cog.z)}</td>
      <td class="num ${Math.abs(cog.offX)>PACK_CFG.warnLenPct?'bad':''}">${cog.offX.toFixed(1)}% (≤${PACK_CFG.warnLenPct}%)</td>
      <td class="num ${Math.abs(cog.offY)>PACK_CFG.warnSidePct?'bad':''}">${cog.offY.toFixed(1)}% (≤${PACK_CFG.warnSidePct}%)</td>
      <td class="${cog.tipRisk?'bad':'good'}">${cog.tipRisk?'⚠ '+(zh?'偏移超过设定阈值':'Offset above threshold'):'✓ '+(zh?'偏移在设定阈值内':'Within offset threshold')}</td></tr>
    </table>` : `<div class="note">—</div>`;
  const now=new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const logoEl = document.querySelector('header img');
  const logoUrl = logoEl ? logoEl.src : '';
  const html = `<!doctype html><html lang="${zh?'zh-CN':'en'}"><head><meta charset="utf-8">
<title>${zh?'装柜指导单':'Loading Plan'} — ${cu.container.name}</title>
<style>
  @page { size: A4; margin: 12mm 10mm; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#16223b; font-size:12px; padding:18px; }
  .rp-head { display:flex; justify-content:space-between; align-items:center; border-bottom:3px solid #2563eb; padding-bottom:10px; margin-bottom:12px; }
  .rp-head img { height:40px; }
  .rp-head h1 { font-size:20px; letter-spacing:.5px; }
  .rp-head .meta { text-align:right; color:#51607a; font-size:11px; line-height:1.7; }
  h2 { font-size:14px; margin:13px 0 6px; padding-left:8px; border-left:4px solid #2563eb; }
  table.rt { width:100%; border-collapse:collapse; margin:6px 0; }
  table.rt th { background:#eef4ff; text-align:left; padding:6px 8px; border:1px solid #cbd4e2; font-size:11px; }
  table.rt td { padding:5px 8px; border:1px solid #e4e9f1; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; }
  .kpi-row { display:flex; gap:8px; flex-wrap:wrap; margin:6px 0; }
  .kpi { flex:1; min-width:110px; border:1px solid #e4e9f1; border-radius:8px; padding:8px 10px; background:#f8fafd; }
  .kpi .k { font-size:10px; color:#8b95a8; }
  .kpi .v { font-size:16px; font-weight:800; margin-top:2px; }
  .shot { width:100%; border:1px solid #cbd4e2; border-radius:8px; margin:6px 0; }
  .sw { display:inline-block; width:10px; height:10px; border-radius:2px; margin-right:6px; border:1px solid rgba(0,0,0,.15); vertical-align:-1px; }
  .note { color:#51607a; font-size:11px; line-height:1.6; margin:4px 0; }
  .warn-box { border:1px solid #f3d9b0; background:#fff8ee; color:#92400e; border-radius:8px; padding:8px 10px; margin:6px 0; }
  .good { color:#0e9f6e; font-weight:700; } .bad { color:#ef4444; font-weight:700; }
  .foot { margin-top:14px; padding-top:8px; border-top:1px solid #e4e9f1; color:#8b95a8; font-size:10px; display:flex; justify-content:space-between; }
  .no-print { text-align:center; margin:12px 0; }
  @media print { .no-print { display:none; } body { padding:0; } .rp-head img { height:34px; } }
</style></head><body>
<div class="rp-head">
  <div style="display:flex;align-items:center;gap:12px">
    <img src="${logoUrl}" onerror="this.style.display='none'">
    <div><h1>${zh?'装柜指导单':'Container Loading Plan'}</h1>
    <div class="note">${planTitle} · ${cu.container.name} (${fmtDims(cu.container.L,cu.container.W,cu.container.H)})</div></div>
  </div>
  <div class="meta">${zh?'生成日期':'Date'}: ${dateStr}<br>${zh?'单位':'Units'}: ${lenUnit().toUpperCase()} / ${wtUnit().toUpperCase()}<br>Smart Packing Optimizer</div>
</div>
<div class="note">${(lastResult.warnings||[]).join('<br>')}${(lastResult.unplaced||[]).map(u=>'<br>未装 / Unpacked: '+u.name+' × '+u.qty).join('')}</div>
<h2>① ${zh?'整柜装载汇总':'Load Summary'}</h2>
<div class="kpi-row">
  <div class="kpi"><div class="k">${zh?'装载单元数（箱 / 叠）':'Loading units (cartons / stacks)'}</div><div class="v">${totalBoxes}</div></div>
  <div class="kpi"><div class="k">${zh?'容积利用率':'Fill Rate'}</div><div class="v">${(fill*100).toFixed(1)}%</div></div>
  <div class="kpi"><div class="k">${zh?'总体积':'Volume'}</div><div class="v">${cbm.toFixed(2)} CBM</div></div>
  <div class="kpi"><div class="k">${cog?.hasWeight?(zh?'总毛重':'Gross Weight'):(zh?'已知重量小计':'Known-weight subtotal')}</div><div class="v">${cog?.hasWeight?'':'≥ '}${fmtWt(gross,3)}</div></div>
</div>
<h2>② ${zh?'3D 端门装载剖视图':'3D End-door Loading Cutaway'}</h2>
${shot?`<img class="shot" src="${shot}">`:`<div class="note">—</div>`}
<h2>③ ${zh?'重心分布':'Center of Gravity'}</h2>
${cogHtml}
${cog&&cog.tipRisk?`<div class="warn-box">⚠ ${zh?'重心偏移超过设定阈值，建议检查配重分布；此阈值不是运输安全认证。':'Mass-centre offset exceeds the configured threshold. Review weight distribution; this is not a transport safety certification.'}</div>`:''}
${cog&&!cog.hasWeight?`<div class="note">${zh?'重量不完整：显示货物体积中心，不能作为真实质量重心。':'Incomplete weights: volume centre shown, not the actual mass centre.'}</div>`:''}
<h2>④ ${zh?'端门装载顺序':'End-door Loading Sequence'}</h2>
<div class="note">${zh?'封闭端为柜内深处，双门位于另一短端。顺序优先完成深处各排，排内由下往上；支撑箱先就位，并避免已装箱体挡住后续箱子的端门直线进箱路径。仍需核对实际门洞、搬运空间与绑扎。':'Load from the closed end toward the doors, bottom-up within each row. Supports precede upper cargo; already loaded cargo must not block straight insertion from the end door. Check actual door opening, handling space and securing.'}</div>
<table class="rt">
  <tr><th class="num" style="width:36px">#</th><th>${zh?'施工指导':'Instruction'}</th><th style="width:120px">${zh?'摆放方向':'Orientation'}</th><th class="num" style="width:56px">${zh?'数量':'Qty'}</th></tr>
  ${stepRows||`<tr><td colspan="4" class="note">—</td></tr>`}
</table>
<h2>⑤ ${zh?'SKU 图例':'SKU Legend'}</h2>
<table class="rt">
  <tr><th>${zh?'外箱':'Carton'}</th><th>${zh?'尺寸':'Dimensions'}</th><th class="num">${zh?'数量':'Qty'}</th></tr>
  ${legendRows}
</table>
<div class="note">${zh?'本单据为输入条件下的装载估算。未校验实际门洞、叉车通道、货物抗压、绑扎、轴荷及运输动态，不能作为运输安全认证。':'Estimate under entered constraints; actual door opening, handling equipment, strength, securing, axle loads and transport dynamics are not certified.'} · ${lastResult.audit?.version||'未校验 / Unverified'}</div>
<div class="foot"><span>${zh?'本单据由智能装箱优化工具自动生成':'Auto-generated by Smart Packing Optimizer'}</span><span>${location.host}</span></div>
<div class="no-print"><button onclick="window.print()" style="padding:10px 28px;font-size:14px;background:#2563eb;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700">🖨 ${zh?'打印 / 保存 PDF':'Print / Save PDF'}</button></div>
</body></html>`;
  ExportViewer.open({title:zh?'装柜指导单':'Loading plan',html,filename:'loading-plan.html'});
}

// ---------- INIT ----------
// Wait for Three.js (loaded asynchronously by lib-loader.js with multi-CDN
// fallback). If THREE is already present (cached), start immediately.
function bootApp() {
  const viewA=document.getElementById('modeAView');
  for(const event of ['input','change'])viewA.addEventListener(event,e=>{if(e.target.closest('.panel:not(.panel-right)'))invalidatePlanA();});
  refreshProducts();
  applyI18n();
  // 3D 初始化可能因引擎缺失而失败，隔离异常以免阻断后续 UI 初始化
  try { initThree(); } catch (e) { console.error('[3D] init failed, rest of UI still works:', e); }
  onContainerChange();
  // Debug hook: #autob → auto-switch to Mode B + compute (production harmless)
  // #autob-top / #autob-front / #autob-side → also demo that view button
  if (location.hash.indexOf('#autob') === 0) {
    setTimeout(() => {
      if (window.PalletOptimizer) {
        window.PalletOptimizer.showMode('B');
        setTimeout(() => {
          window.PalletOptimizer.runOptimize();
          const v = location.hash.split('-')[1];
          if (v && window.setViewB) setTimeout(()=>window.setViewB('pallet', v), 500);
        }, 500);
      }
    }, 400);
  }
}
// =====================================================================
// VERSION TAG (右下角项目版本号)
// =====================================================================
// 规则：YYYYMMDD + 当天第 N 版字母（1→A … 26→Z，27→AA），
//       字母序号 = 该提交是「提交日当天」的第几个 git commit —— 与 git 编号一一对应。
// 数据源优先级：/api/version（后端按 git 实时算）→ version.json（Docker 镜像/静态托管）
//              → HTML 内嵌 data-version（双击直接打开 HTML 时的兜底）。
async function initVersionTag(){
  const el = document.getElementById('verTag');
  if (!el) return;
  const valEl  = el.querySelector('.ver-tag__v');
  const hashEl = el.querySelector('.ver-tag__hash');
  const render = (v) => {
    if (!v || !v.version || v.version === 'unknown') return;
    if (valEl)  valEl.textContent  = v.version;
    if (hashEl) hashEl.textContent = v.commit ? '· ' + v.commit : '';
    const tip = ['版本 ' + v.version];
    if (v.date)          tip.push('日期 ' + v.date + '（当天第 ' + (v.seq || 1) + ' 版）');
    if (v.commit)        tip.push('commit ' + v.commit);
    if (v.commitSubject) tip.push(v.commitSubject);
    if (v.commitTime)    tip.push(v.commitTime);
    el.title = tip.join('\n');
  };
  for (const src of ['/api/version', 'version.json']) {
    try {
      const r = await fetch(src, { cache: 'no-store' });
      if (!r.ok) continue;
      const j = await r.json();
      if (j && j.version) { render(j); return; }
    } catch (e) { /* 静默降级到下一个数据源 */ }
  }
  render({ version: el.dataset.version, commit: el.dataset.commit || '' });
}

document.addEventListener('DOMContentLoaded', () => {
  // 右下角版本号：不依赖 3D 加载，DOM 就绪即渲染
  try { initVersionTag(); } catch(e){}
  // 面板折叠状态内联强控：DOM 就绪即同步，不依赖 3D 加载
  try { document.querySelectorAll('.mode-view').forEach(v=>applyPanelState(v)); } catch(e){}
  // 左侧栏卡片折叠状态回填：同样不等 3D，避免首屏闪一下展开态
  try { initSectionCollapse(); } catch(e){}
  // 必须等 THREE 与 OrbitControls 二者都就绪，否则 new THREE.OrbitControls 会抛
  // "not a constructor"，导致 initThree 中断、3D 画布黑屏（初始化竞态，时好时坏）。
  if (window.THREE && window.THREE.OrbitControls) { bootApp(); return; }
  const start = () => bootApp();
  if (window.__threeReady && typeof window.__threeReady.then === 'function') {
    window.__threeReady.then(start).catch(start); // 成功或失败都确保 UI 启动
  } else {
    window.addEventListener('three-ready', start, { once: true });
    window.addEventListener('three-failed', start, { once: true });
  }
});
