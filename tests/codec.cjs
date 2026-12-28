const {core,bundle}=require('../build.cjs'),assert=require('node:assert/strict');
const {collection,item,validate,blank,encodeDesign,decodeDesign}=Function(bundle(core)+';return {collection,item,validate,blank,encodeDesign,decodeDesign}')();
for(let i=0;i<6;i++){
 const d=collection(i);d.gift.note='For you 🌱 | # / ? مع حبي';
 const s=encodeDesign(d);assert.deepEqual(decodeDesign(s),d);assert.throws(()=>decodeDesign(s.slice(0,-3)));
}
let d=blank(197);
for(let i=0;i<150;i++)d.groups.push(item(i<100?'BA':'XQ'));
assert.deepEqual(decodeDesign(encodeDesign(d)),d);
for(let patch of [{v:3},{gift:{note:42}},{auth:1},{ties:[{id:'TT',c:'eeccbb',seed:2,loops:5000}]},{groups:[{id:'__proto__',c:'ff3344',n:1,seed:2}]}])assert.throws(()=>validate({...d,...patch}));
console.log('V1 design codec passed');
