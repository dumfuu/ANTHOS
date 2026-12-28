// Build the shared scaffold without using a group seed. Local jitter, facing,
// floret variation and shuffle use independent streams so neighbours stay put.
function arrange(d){
 const {settings:o}=d,natural=o.style==='N',cascade=o.style==='C',heads=[],greens=[];
 const base=random(d.seed),offset=base(0,T);
 d.groups.forEach((g,j)=>{
  const sp=plants[g.id],opts={};
  for(let k in arrangements)opts[k]=(g[k]??o[k]??arrangements[k][2])/100;
  const group=random(hash(d.seed+':'+g.seed)),phase=base(0,T),place=g.place||'Auto';
  for(let i=0;i<g.n;i++){
   const key=hash(d.seed+'-'+g.seed+'-'+i),s=sp.r*opts.size;
   const rank=place==='Centre'?5:place==='Perimeter'?-2:place==='Even'?1:place==='Unrestricted'?base(.15,1.65):s*base(.79,1.255);
   const h={id:g.id,c:col(g.c),s,key,j,i,opts,place,phase,rank,spin:group(-.65,.65)};
   (sp.green?greens:heads).push(h);
  }
 });
 const n=heads.length,total=n+greens.length;
 heads.sort((a,b)=>b.rank-a.rank||a.i-b.i);
 let mx=0,mz=0,w=0,reach=0;
 const area=sqrt(heads.reduce((a,h)=>a+h.s**2,0));
 for(let i=0;i<n;i++){
  const h=heads[i],t=h.opts.randomness;
  const pref=h.place==='Clustered'?h.phase:offset+gold*i;
  let best=Infinity;
  for(let j=0;j<(i?42:1);j++){
   const a=pref+j*T/42+base(-.095,.095)*t,u=cos(a),v=sin(a);
   let dist=0;
   for(let k=0;k<i;k++){
    const p=heads[k],l=u*p.x+v*p.z;
    const gap=(h.s+p.s)*(natural?.802:.732)*(h.j===p.j?h.opts.spacing:(o.spacing??100)/100);
    const disc=gap*gap-(p.x*p.x+p.z*p.z-l*l);
    if(disc>0)dist=max(dist,l+sqrt(disc));
   }
   const x=u*dist,z=v*dist;
   let same=0;
   for(let k=0;k<i;k++){
    const p=heads[k];
    if(p.j===h.j)same+=1/(.15+((p.x-x)**2+(p.z-z)**2)/(p.s+h.s)**2);
   }
   const penalty=h.place==='Clustered'?-.47:h.place==='Even'?.54:.15;
   const balance=Math.hypot(mx+x*h.s**2,mz+z*h.s**2)/(w+h.s**2);
   const score=dist+.87*balance+penalty*same-(h.place==='Clustered'?1.65:.27)*cos(a-pref)+t*base(-.23,.23);
   if(score<best){best=score;h.x=x;h.z=z;h.a=a}
  }
  mx+=h.x*h.s**2;mz+=h.z*h.s**2;w+=h.s**2;
 }
 for(const h of heads){
  h.x=(h.x-mx/w)*(cascade?.916:1);h.z=(h.z-mz/w)*(cascade?1.13:1);
  reach=max(reach,Math.hypot(h.x,h.z)+h.s);
 }
 reach=max(.51+.096*sqrt(greens.length),reach);
 const band=.053*sqrt(total)+.013,collar=min(1.28,greens.length*.085);
 const height=1.47+reach*.535+max(0,reach-2.45)*.398+min(.5,greens.length*.04),lower=1.02+.227*reach+max(0,reach-2.45)*.094+.15*collar;
 for(const h of heads){
  const r=random(h.key),v=h.opts,t=v.randomness,spire=wideSprays.includes(h.id);
  let x=h.x,z=h.z;
  if(n>1){
   const a=r(0,T),len=h.s*r(.09,.55)*t;
   x+=len*cos(a);z+=len*sin(a);
  }
  const u=Math.hypot(x,z)/max(.1,reach-.5*h.s);
  const a=h.a=n===1?PI/2:Math.atan2(z,x);
  const tilt=clamp((n===1?(spire?.271:.652):(.165+.959*u+r(-.243,.243)*t)*(spire?.59:1))*v.tilt,0,1.44);
  const dir=h.dir=ring(a+r(-.51,.51)*t,sin(tilt),cos(tilt));
  const y=height*v.height-reach*.385*u*u-(cascade?z*.391:0)+v.variation*r(-1,1)*(natural?1.19:.49)*(.43+t);
  h.s*=1+r(-.14,.14)*t;h.p=plus([x,max(.28,y),z],dir,-h.s*(spire?.222:.334));
  h.spin*=.21+t;h.leaves=n<23?2:n<49?1:r()<.65?1:0;
 }
 greens.forEach((h,i)=>{
  const r=random(h.key),v=h.opts,t=v.randomness;
  const a=h.a=(h.place==='Clustered'?h.phase+.36*h.i:offset+i*gold)+t*r(-.69,.69);
  const radial=({Centre:.2,Perimeter:.85,Even:sqrt((i+.5)/greens.length)*.89,Unrestricted:r(.1,.98)}[h.place]??.64);
  const fall=cascade?max(0,sin(a)):0;
  h.p=ring(a,max(.14,reach*radial-.21+collar*.15)*v.spacing,max(.17,(height-.42-.224*reach)*v.height+r(-.81,.72)*v.variation-.38*fall));
  h.scale=v.size*clamp(.941+.148*reach,.94,2.13)*(1+r(-.15,.15)*t);
  h.dir=unit(ring(a,.71*v.tilt,plants[h.id].form==='Trailing'?-.78-fall*.411:r(.36,1.12)-.49*fall));
  h.spin=h.spin*t-a;
 });
 const all=heads.concat(greens);
 all.forEach((h,i)=>{
  h.bind=ring(i*gold,band*sqrt((i+.38)/total)*.86);
  h.bottom=plus(mul(h.bind,.72),ring(h.a,-1,0),total===1?.032:.14+.03*reach);
  h.bottom[1]=-lower*random(h.key)(.921,1.066);h.thick=clamp(.027+.014*h.s,.026,.05);
 });
 return {heads,greens,all,height,lower,band,leafSize:clamp(.96+area*.176,1.15,1.89),reach,collar,cascade};
}
// Cache unchanged stems as packed triangle runs. No second GL context per stem.
const stemCache=new Map();
let cacheBytes=0;
function stemMesh(h,plan){
 const sig=JSON.stringify([h.id,h.key,h.c,h.s,h.p,h.dir,h.bind,h.bottom,h.spin,h.scale,h.leaves,plan.leafSize]);
 if(stemCache.has(sig))return stemCache.get(sig);
 const m=new Mesh(h.key,4096),green=plants[h.id].green;
 const c=green?mul(h.c,.65):mix([27,118,70],[138,181,52],m.r(.05,.76));
 m.phase(O,m.r(0,.11),.31);stalk(m,h.bottom,h.bind,h.p,h.thick,c,h.leaves||0,h.a,h.id,plan.leafSize);
 m.phase(h.p,m.r(.32,.394),.255);
 if(green)frond(m,h.id,h.c,h.p,h.dir,h.scale,h.spin);
 else{
  const f=frame(h.p,h.dir,h.s,h.spin);
  if(!wideSprays.includes(h.id))calyx(m,f,c);
  m.phase(h.p,m.r(.421,.607),.316);botanical(m,h.id,f,h.c);
 }
 const bytes=m.bytes.slice(0,m.count*36);
 while(cacheBytes+bytes.length>12582912&&stemCache.size){
  const first=stemCache.keys().next().value;cacheBytes-=stemCache.get(first).length;stemCache.delete(first);
 }
 stemCache.set(sig,bytes);cacheBytes+=bytes.length;
 return bytes;
}
function designMesh(d){
 if(d.legacy)return bouquet(parse(d.legacy));
 const p=arrange(d),m=new Mesh(d.seed,max(8192,p.all.length*3500));
 for(const h of p.all){
  const run=stemMesh(h,p);
  const n=m.count+run.length/36;
  if(n*36>m.bytes.length)m.alloc(Math.ceil(n*1.33));
  m.bytes.set(run,m.count*36);m.count=n;
 }
 if(typeof dress==='function')dress(m,p,d);
 return m.finish();
}
