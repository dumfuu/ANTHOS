// Grow a weighted disc packing outwards. For every trial ray, solve its last
// intersection with each occupied exclusion circle. Rank the legal positions
// by compactness, mass balance, color separation and deviation from a spiral.
function layout(spec){
 const rand=random(spec.seed),heads=[],greens=[],loose=spec.style==='N',cascade=spec.style==='C';
 for(let {n,id,v} of spec.entries){
  const sp=flora[id];
  for(let i=0;i<n;i++){
   const s=sp.r*rand(.91,1.088),c=col(tones[sp.colors[v-1]]);
   (sp.green?greens:heads).push({id,v,s,c,rank:s*rand(.76,1.26),key:hash(id+v+':'+i+':'+rand())});
  }
 }
 heads.sort((a,b)=>b.rank-a.rank);greens.sort((a,b)=>b.key-a.key);
 const n=heads.length,total=n+greens.length,start=rand(0,T);
 const area=sqrt(heads.reduce((a,h)=>a+h.s*h.s,0)),density=loose?.821:.788;
 let mx=0,mz=0,w=0;
 for(let i=0;i<n;i++){
  let h=heads[i],best=Infinity;
  const target=start+i*gold,weight=h.s*h.s;
  for(let j=0;j<(i?44:1);j++){
   let a=target+j*T/44+rand(-.043,.043),u=cos(a),v=sin(a),d=0;
   for(let k=0;k<i;k++){
    const p=heads[k],l=u*p.x+v*p.z,b=(h.s+p.s)*density;
    const det=b*b-(p.x*p.x+p.z*p.z-l*l);
    if(det>0)d=max(d,l+sqrt(det));
   }
   let x=d*u,z=d*v,repeat=0;
   for(let k=0;k<i;k++){
    const p=heads[k];
    if(p.id===h.id&&p.v===h.v)repeat+=1/(.12+((p.x-x)**2+(p.z-z)**2)/(p.s+h.s)**2);
   }
   const off=Math.hypot(mx+x*weight,mz+z*weight)/(w+weight);
   const score=d+off*.94+.14*repeat-.116*cos(a-target)+rand(0,.033);
   if(score<best){best=score;h.x=x;h.z=z;h.a=a}
  }
  mx+=weight*h.x;mz+=weight*h.z;w+=weight;
 }
 let reach=0;
 for(const h of heads){
  h.x=(h.x-mx/w)*(cascade?.91:1);h.z=(h.z-mz/w)*(cascade?1.127:1);
  h.d=Math.hypot(h.x,h.z);h.a=n===1?0:h.d<.01?start:Math.atan2(h.z,h.x);
  reach=max(reach,h.d+h.s);
 }
 // Foliage adds a graduated collar, with a few taller tips in the gaps.
 const band=.053*sqrt(total)+.013,collar=min(1.28,greens.length*.085);
 const height=1.47+reach*.535+max(0,reach-2.45)*.398+min(.5,greens.length*.04),lower=1.02+.227*reach+max(0,reach-2.45)*.094+.15*collar;
 const leafSize=clamp(.96+area*.176,1.15,1.89);
 for(const h of heads){
  let r=h.d/max(.02,reach-.46*h.s),a=h.a;
  const spire=['AF','AT','AL','AR','AH','AV'].includes(h.id);
  let drop=reach*(cascade?.305:.326)*r*r;
  if(cascade)drop+=h.z*.388;
  const noise=loose?.555:.136;
  const y=height-drop+rand(-noise,noise)+(h.id==='AF'?rand(-.02,.3):0);
  let tilt=(.145+.855*r+rand(-.102,.108))*(spire?.61:1);
  if(n===1){a=PI/2;tilt=spire?.274:.67}
  if(cascade)tilt+=.202*max(0,sin(a))*r;
  if(loose)tilt+=.182*sin(a*3.2);
  let drift=a+rand(-.215,.215)+(loose?.22*sin(a*5):0),dir=ring(drift,sin(tilt),cos(tilt));
  // Place by the center of the cupped bloom, then retreat to its receptacle.
  let sink=h.s*(['AA','AC','AH','AE','AM','AO','AJ','AW','AU'].includes(h.id)?.42:.105);
  h.p=plus([h.x,y,h.z],dir,-sink);
  h.dir=dir;h.spin=rand(-.51,.51);h.leaves=n<14?2:n<23?1:rand()<.68?1:0;
 }
 for(let j=0;j<greens.length;j++){
  const g=greens[j],long=g.id==='XF',grasslike=g.id==='XJ',s=clamp(.94+.144*reach,.94,2.17)*rand(.91,1.14);
  let a=start+j*gold+rand(-.177,.177);
  if(cascade&&j%3!==2)a=PI/2+cos(j*gold)*.98;
  let radial=max(.34,reach*.678-.32+collar*.19),front=sin(a);
  const fall=cascade?max(0,front):0,trail=long||fall>.45;
  const y=height-.52-.244*reach+rand(-.38,.21)-.403*fall+(loose?.25*sin(a*2):0);
  g.p=ring(a,radial,y);g.a=a;g.scale=s;
  g.dir=unit(ring(a,.71,trail?-(long?.75:.1)-fall*.42:grasslike?1.32:rand(.34,1.16)));
  g.spin=rand(-.61,.61)-a;
 }
 const all=heads.concat(greens);
 all.forEach((g,i)=>{
  g.bind=ring(i*gold,band*sqrt((i+.38)/total)*.86);
  g.bottom=plus(mul(g.bind,.72),ring(g.a,-1,0),total===1?.032:.15+.033*reach);
  g.bottom[1]=-lower*rand(.905,1.077);
  g.thick=clamp(.028+.014*g.s,.025,.051);
 });
 return {heads,greens,all,height,lower,band,leafSize,reach,collar,cascade};
}
