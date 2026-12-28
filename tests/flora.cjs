const {core,bundle}=require('../build.cjs'),assert=require('node:assert/strict');
const {plants,study}=Function(bundle(core)+';return {plants,study}')();
const all=Object.values(plants);
assert.equal(all.filter(p=>!p.green).length,50);assert.equal(all.filter(p=>p.green).length,22);
let n=0;
for(const p of all)for(const [name,hex] of p.palette){
 assert.match(hex,/^[0-9a-f]{6}$/i);
 const m=study(p.id,hex);assert(m.count>0&&Number.isFinite(m.span),p.name);
 for(let k=0;k<m.count*9;k+=9)for(let j=0;j<7;j++)assert(Number.isFinite(m.f[k+j]),p.name);
 n++;
}
console.log(n,'botanical colour variants checked');
