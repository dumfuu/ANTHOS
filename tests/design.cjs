const assert=require('node:assert/strict'),{bundle,core}=require('../build.cjs');
const {plants,blank,item,arrange,validate,designMesh,migrate,examples,parse,counts}=Function(bundle(core)+';return {plants,blank,item,arrange,validate,designMesh,migrate,examples,parse,counts}')();
for(const [,code] of examples)validate(migrate(parse(code)));
let d=blank(758);
d.groups=['AE','BD','BA','BB','BC','BE','BF','AC','XQ'].map((id,i)=>({...item(id,undefined,151+i),n:3}));
const mesh=d=>{const m=designMesh(validate(d));assert(m.span&&isFinite(m.center));return m.bytes.subarray(0,m.count*36)};
assert.deepEqual(mesh(d),mesh(JSON.parse(JSON.stringify(d))));
const before=arrange(d);d.groups[2].seed++;
const after=arrange(d);assert.deepEqual(after.all.filter(h=>h.j!==2),before.all.filter(h=>h.j!==2));
assert.notDeepEqual(after.heads,before.heads);
for(let place of ['Auto','Even','Centre','Perimeter','Clustered','Unrestricted']){d.groups[0].place=place;mesh(d)}
d.groups=[{...item('AE',undefined,17),n:100},{...item('XH',undefined,8),n:50}];
const t=performance.now();console.log(counts(d),mesh(d).length/1e6,'MB',Math.round(performance.now()-t),'ms');
d.groups[1].n++;assert.throws(()=>validate(d));d.groups[1].n=1;d.groups[0].n++;assert.throws(()=>validate(d));d.groups[0].n=1;d.groups[0].c='zzz';assert.throws(()=>validate(d));
console.log('Passed');
