// 36-byte interleaved vertices. Flat normals, material color and bloom origin per face.
// Grow a typed arena in blocks, and discard it after transferring to the GL buffer.
class Mesh{
 constructor(seed,initial=8192){this.r=random(seed);this.count=0;this.alloc(initial);this.phase(O,0);this.points=[];this.span=0;this.alpha=255;this.opaque=-1}
 alloc(n){let old=this.bytes;this.bytes=new Uint8Array(n*36);if(old)this.bytes.set(old);
  this.f=new Float32Array(this.bytes.buffer);this.i=new Int8Array(this.bytes.buffer)}
 phase(anchor,start,duration=.28){this.origin=anchor;this.time=start;this.dur=duration}
 tri(a,b,c,tone,gain=1){
  const n=unit(cross(sub(b,a),sub(c,a))),j=this.count;
  if((j+3)*36>this.bytes.length)this.alloc(Math.floor(this.bytes.length/36*1.5));
  const f=this.f,i=this.i,u=this.bytes;
  for(let k=0;k<3;k++){
   const pos=k===0?a:k===1?b:c,l=(j+k)*9;
   for(let m=0;m<3;m++){
    f[l+m]=pos[m];f[l+3+m]=this.origin[m];
    i[l*4+28+m]=n[m]*127;u[l*4+32+m]=clamp(tone[m]*gain,0,255);
   }
   f[l+6]=this.time;i[l*4+31]=Math.round(this.dur*127);u[l*4+35]=this.alpha;
  }
  this.count+=3;
 }
 face(a,b,c,d,t,g=1,flip=false){
  if(flip){this.tri(a,b,d,t,g);this.tri(b,c,d,t,g*.978)}
  else{this.tri(a,b,c,t,g);this.tri(a,c,d,t,g*1.025)}
 }
 finish(){
  // Compress the cylindrical envelope into height bins for fast all-angle camera fitting.
  const f=this.f,n=this.count*9;let lo=Infinity,hi=-Infinity;
  for(let j=1;j<n;j+=9){lo=min(lo,f[j]);hi=max(hi,f[j])}
  let bins=new Float32Array(129);bins.fill(-1);
  for(let j=0;j<n;j+=9){let z=Math.floor(128*(f[j+1]-lo)/(hi-lo));bins[z]=max(bins[z],f[j]**2+f[j+2]**2)}
  this.lo=lo;this.hi=hi;this.span=sqrt(Math.max(...bins));this.center=(lo+hi)/2;
  for(let j=0;j<=128;j++)if(bins[j]>=0)this.points.push([lerp(lo,hi,(j+.5)/128),sqrt(bins[j])]);
  if(this.opaque<0)this.opaque=this.count;
  return this;
 }
}
function tube(m,path,width,color,n=5){
 let prev,side;
 for(let j=0;j<path.length;j++){
  const p=path[j],d=unit(sub(path[min(path.length-1,j+1)],path[max(0,j-1)]));
  side=unit(cross(d,side?cross(side,d):abs(d[2])>.95?X:Z));
  const v=cross(side,d),w=typeof width==='number'?width:width[j],row=[];
  for(let k=0;k<n;k++){let a=T*k/n;row.push(plus(plus(p,side,w*cos(a)),v,w*sin(a)))}
  if(prev)for(let k=0;k<n;k++){let l=(k+1)%n;m.face(prev[k],prev[l],row[l],row[k],color,.94+.06*j/path.length)}
  if(j===0||j===path.length-1)for(let k=2;k<n;k++)m.tri(row[0],row[k-1],row[k],color,1.13);
  prev=row;
 }
}
function gem(m,p,axis,w,h,c,n=6,round=false){
 const f=frame(p,axis),tip=f.at(0,h,0),foot=f.at(0,-h,0);
 const a=round?.5:0;
 for(let j=0;j<n;j++){
  let u=j*T/n,v=(j+1)*T/n,l=f.rad(u,w,-a*h),r=f.rad(v,w,-a*h),t=f.rad(u,w,a*h),s=f.rad(v,w,a*h);
  if(round)m.face(l,r,s,t,c);
  m.tri(t,s,tip,c,1.04);m.tri(l,r,foot,c,.86);
 }
}
// A midrib separates two folded planes. Shape arrays give relative half-widths.
function leaf(m,p,end,w,c,up=Y,shape=[0,.83,1,.61,0],arc=.14,rim=0){
 const d=sub(end,p),s=unit(cross(d,abs(dot(unit(d),up))>.99?Z:up)),u=unit(cross(s,d));
 const l=sqrt(dot(d,d));let row;
 for(let j=0;j<shape.length;j++){
  const t=j/(shape.length-1),q=plus(mix(p,end,t),u,l*arc*sin(PI*t)),b=w*shape[j];
  const next=[plus(plus(q,s,-b),u,b*.28),q,plus(plus(q,s,b),u,b*.4)];
  if(row)for(let h=0;h<2;h++){
   const k=.78+.26*t+h*.065;
   m.face(row[h],row[h+1],next[h+1],next[h],c,k,!!(j%2));
   if(rim){const a=h*2;m.face(row[a],next[a],mix(next[a],q,rim),mix(row[a],row[1],rim),mix(c,ivory,.55))}
  }
  row=next;
 }
}
