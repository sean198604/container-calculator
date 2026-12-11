'use strict';
const assert=require('node:assert/strict');
const {context:c,physical,unit,C}=require('./test-physical.cjs');
let i=0;
for(const ratios of [[1,2],[1,1],[2,3,1]]){
 const us=ratios.map((r,i)=>({...unit(i,60-i*10,40-i*5,30-i*5,null,8-i),ratio:r}));
 const strict=c.calculatePlan({mode:'ratio',units:us,containers:[C],config:{marginPct:1.5,doorClearCm:5}});
 assert.ok(strict.sets>50);ratios.forEach((r,i)=>assert.equal(strict.counts[i],r*strict.sets));physical(C,us,strict.placements,1.5,5);
 const fill=c.calculatePlan({mode:'ratio',units:us,containers:[C],config:{marginPct:1.5,doorClearCm:5},fill:true});
 assert.ok(fill.sets>=strict.sets);ratios.forEach((r,i)=>{assert.ok(fill.counts[i]>=r*fill.sets);if(i!==fill.fillUnit)assert.equal(fill.counts[i],r*fill.sets);});physical(C,us,fill.placements,1.5,5);
 console.log('PASS strict and fill ratio',ratios.join(':'),'sets',strict.sets,'boxes',strict.placements.length);i++;
}
console.log(i+' ratio groups passed.');
