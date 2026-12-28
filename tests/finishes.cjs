const {bundle,core}=require('../build.cjs'),assert=require('node:assert/strict');
const {validate,designMesh,collection,blank,item,ribbons,sheets}=Function(bundle(core)+';return {validate,designMesh,collection,blank,item,ribbons,sheets}')();
function test(d){
 const m=designMesh(validate(d));assert(m.count>0&&Number.isFinite(m.hi));return m;
}
for(let i=0;i<6;i++)test(collection(i));
const d=blank(0);d.groups=[{...item('BB',undefined,43),n:6}];
d.ties=[{...item('TM',undefined,65),brightness:123}];assert.equal(test(d).lamps.length,1);
d.ties[0].brightness=0;assert.equal(test(d).lamps,undefined);
d.ties=Object.keys(ribbons).map((k,i)=>item('T'+k,undefined,i));
for(let n=0;n<13;n++){
 d.wraps=Array.from({length:5},(_,i)=>item('W'+(1+(i+n)%13),undefined,i+7));
 const m=test(d);assert(m.opaque<m.count);
}
d.wraps.push(d.wraps[0]);assert.throws(()=>test(d));
console.log('13 materials, 5 layers and 16 accessories passed');
