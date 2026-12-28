// Run with Node 18+. All tests use the functions bundled into the release.
const {core,bundle}=require('../build.cjs'),assert=require('node:assert/strict');
const {parse,bouquet,flora,inks,trims,examples,lessons,comparison,layout,encodeLink,unpack}=Function("const location={protocol:'file:'};\n"+bundle(core.concat('sharing'))+"\nreturn {parse,bouquet,flora,inks,trims,examples,lessons,comparison,layout,encodeLink,unpack}")();
let n=0,gen=0;
const check=(raw,repeat=false)=>{
 const spec=parse(raw);assert.deepEqual(parse(spec.code),spec);
 const m=bouquet(spec);
 assert.ok(m.count&&m.count%3===0&&m.span>0&&m.hi>m.lo,raw);
 for(let k=0;k<m.count*9;k+=9)for(let i=0;i<7;i++)if(!Number.isFinite(m.f[k+i]))throw Error('Non-finite vertex '+raw);
 if(repeat){
  const b=bouquet(parse(raw));assert.equal(m.count,b.count);
  assert.ok(Buffer.compare(m.bytes.subarray(0,36*m.count),b.bytes.subarray(0,36*b.count))===0);
 }
 n++;return m.count/3;
};
let flowers=0,greens=0;
for(const sp of Object.values(flora))sp.colors.forEach((_,i)=>{
 const code=(sp.green?'1-AA1,':'')+'1-'+sp.id+(i+1);
 if(sp.green)greens++;else flowers++;check(code);
});
for(const key of Object.keys(inks)){
 for(let i=1;i<=8;i++)check("'"+key+i+':2-AC1');
 for(let k of Object.keys(trims))check("'0'"+key+k+':2-AC2');
}
for(let arr of [...examples,...lessons])check(arr[1],true);
for(let k of 'RNC')check(comparison+'@'+k+'#21',true);
for(let raw of ["'br1'wR:12-AA3,15-AB1,5-XA1","'0'0:10-AC1,5-AA2,8-XA1",'5-AC1,5-AC2,5-AC3',"''wB:1-ac1@r#0|🐝"," ’w3+p8+i5’gT+wR+peB+rH+brC+iL+sP+bS:2-AA2,3-AB3,4-XE1@C#4294967295|With love | for you","50-AF1,25-XJ3","20-AE3","20-AF3"])check(raw,true);
const max="'p4+br7+i3'wR+bB+rT+lvL+sgP+gH+iC+peS:50-AE1,25-XH1@N#7";
const start=performance.now(),tri=check(max);const ms=performance.now()-start;
const invalid=['','01-AA1','0-AA1','1-XA1','-2-AA1','1.5-AA3','1-AA0','1-AA9','1-AY1','1-AA','1-AC2,','1-AC1,26-XF1','51-AA2','50-AA2,1-AB1','1-AC1,25-XA2,1-XJ2',"'br9:1-AA1","'br0:1-AA1","'br1'wZ:1-AC1","'q3:1-AC1","'0'rB+wB:1-AA1","'w1+w2+w3+w4:1-AA1","br1:1-AA2","1-AC1@Q","1-AC1#-5","1-AC1#4294967296","1-AC1#9@C","1-AC1|","1-AC1|"+'x'.repeat(161),"1-AC1|a\nb",'1-AA1<script>'];
for(let s of invalid)assert.throws(()=>parse(s),Error,s);
for(let gift of [true,false])for(let note of ['a #?&|% 💐','أحبك','<script>window.bad=1</script>']){
 const spec=parse("’br1’wR: 12-aa3, 15-AB1, 5-XA1 |"+note);
 assert.deepEqual(unpack(new URL(encodeLink(spec,gift,'https://example.test/a/')).hash),{gift,spec});
}
assert.deepEqual(layout(parse('1-AA2')),layout(parse(' 1-aa2@R|For you')));
assert.notDeepEqual(layout(parse('1-AA2#9')),layout(parse('1-AA2#10')));
console.log({generated:n,flowers,greens,wrapPairs:8*Object.keys(inks).length,trimPairs:8*Object.keys(inks).length,invalid:invalid.length,stressTriangles:tri,bufferMB:tri*108/1e6,stressMillis:Math.round(ms)});
