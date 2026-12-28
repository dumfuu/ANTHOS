// Profiles specify radius, height and half width in bloom coordinates.
// A separate longitudinal bend and cross-fold keep the silhouettes readable in profile.
function petal(m,f,a,rows,c,o={}){
 const n=o.n||2,tw=o.tw||0,fold=o.fold??.27,bend=o.bend??.32,
 drift=m.r(-.065,.065),scale=m.r(.955,1.05),tip=m.r(-.052,.052),bias=m.r(-.18,.18);
 let old;
 for(let j=0;j<rows.length;j++){
  let [r,y,w]=rows[j],t=j/(rows.length-1),b=a+tw*t+drift*t*t;
  let next=sample(n,(v,l)=>{
   const x=2*v-1,edge=x*x,z=w*x;
   const crimp=(o.wave||0)*t*t*(l%2?1:-.7)*m.r(.65,1.2);
   const lip=(j===rows.length-1?o.notch||0:0)*(1-abs(x));
   return f.rad(b,(r-w*edge*bend+crimp-lip)*scale,y*scale+tip*t+w*(fold*edge+bias*x)+crimp+lip*.5,z);
  });
  if(j){
   const light=mix(c,ivory,(o.light??.11)*t*t);
   const hue=o.throat?mix(o.throat,light,clamp((t-.2)*1.7)):light;
   for(let q=0;q<n;q++){
    let g=(o.shade??.69)+(1-(o.shade??.69))*t+m.r(-.047,.058);
    if(o.stripe&&(q===n/2||q===n/2-1))g*=.86;
    m.face(old[q],old[q+1],next[q+1],next[q],hue,g,(j+q)%2===1);
   }
  }
  if(o.mark&&j>=2&&j<=3){
   for(let l=0;l<n;l++){
    const v=m.r(.17,.79),p=mix(old[l],old[l+1],v),q=mix(next[l],next[l+1],v);
    const axis=unit(sub(q,p)),ink=mix(aubergine,[107,32,30],.46);
    gem(m,mix(p,q,m.r(.19,.84)),axis,f.s*.017,f.s*m.r(.042,.108),ink,4);
   }
  }
  if(o.spots&&j===2){
   for(let l=0;l<n;l++)for(let k=0;k<2;k++){
    let v=mix(old[l],next[l+1],m.r(.14,.87));
    gem(m,mix(v,k?next[l]:old[l+1],m.r(.12,.34)),f.y,.015*f.s,.014*f.s,mix(c,aubergine,.74),4);
   }
  }
  old=next;
 }
}
function whorl(m,f,c,num,offset,rows,opts={}){
 for(let i=0;i<num;i++)petal(m,f,offset+i*T/num,mulRows(rows,m.r(.96,1.038)),mul(c,m.r(.91,1.055)),opts);
}
const mulRows=(rows,k)=>rows.map(r=>r.map(v=>v*k));
function disc(m,f,r,h,c,t,dots=32){
 gem(m,f.at(0,h,0),f.y,r*f.s,r*.38*f.s,c,12,true);
 for(let j=0;j<dots;j++){
  let u=sqrt((j+.4)/dots),q=f.rad(j*gold,r*u,h+r*(.42-.19*u*u));
  gem(m,q,f.y,f.s*r*.95/sqrt(dots),f.s*r*.85/sqrt(dots),mul(t,m.r(.64,1.15)),4);
 }
}
function anthers(m,f,count,spread,h,stem,tip,size=.044){
 for(let j=0;j<count;j++){
  let a=j*T/count,b=f.rad(a,spread*.12,.02),top=f.rad(a,spread*m.r(.88,1.08),h*m.r(.83,1.08));
  tube(m,[b,f.rad(a,spread*.68,h*.48),top],f.s*size*.26,stem,4);
  gem(m,top,f.d(-sin(a),.36,cos(a)),f.s*size*.68,f.s*size*1.8,tip,5,true);
 }
}
const pollen=[255,183,33],aubergine=[68,24,60],grass=[99,154,62];
function ruffle(m,f,c){
 const start=m.r(0,T);
 gem(m,f.at(0,.535,0),f.y,f.s*.261,f.s*.29,mul(c,.735),9,true);
 for(let j=0;j<5;j++){
  const d=1-.15*j,h=.34+.083*j;
  whorl(m,f,mul(c,1-.022*j),[8,9,8,7,6][j],start+j*.41,
  [[.02,0,.04],[.62*d,.065,.31*d],[.84*d,h*.72,.43*d],[d-.04*j,h+.13,.46*d]],
  {n:4,tw:.24,wave:.046,bend:.42,fold:.12,light:.27,shade:.57});
 }
 for(let j=0;j<9;j++)petal(m,f,j*gold,[[0,.2,.015],[.09,.51,.09],[.14,m.r(.78,.99),.17]],mix(c,ivory,.19),{n:4,tw:.49,wave:.037,shade:.5});
}
function lily(m,f,c){
 for(let i=0;i<6;i++){
  let a=i*T/6,w=i%2?.3:.226,k=i%2?.91:1;
  let profile=[[0,0,.03],[.23,.2,.54*w],[.54,.41,w],[.83,.44,w*.63],[k,.25,.053],[k-.025,.13,.001]];
  petal(m,f,a,profile,c,{n:4,fold:.38,tw:.07,throat:mix(c,[223,195,67],.7),stripe:true,light:.16,spots:true});
 }
 anthers(m,f,6,.31,.74,[228,216,130],[158,64,18],.049);
 tube(m,[f.p,f.at(.03,.62,0),f.at(.11,.87,.01)],.017*f.s,[229,237,135]);
 gem(m,f.at(.11,.87,.01),f.y,.04*f.s,.036*f.s,[147,163,53]);
}
function rose(m,f,c){
 const base=m.r(0,T),dark=mix(mul(c,.65),[119,6,40],.23);
 gem(m,f.at(0,.496,0),f.y,.206*f.s,.38*f.s,dark,8,true);
 // Flared angular guards, overlapping biased cups, then a rolled spiral bud.
 for(let j=0;j<4;j++){
  const d=[1,.78,.55,.327][j],h=[.56,.75,.84,.89][j];
  whorl(m,f,mix(c,dark,j*.14),[5,5,5,4][j],base+j*.78,
   [[.02,.005,.025],[d*.61,.075+j*.064,.42*d],[d*.83,h*.62,.674*d],[d,h,.576*d]],
   {tw:.35+j*.07,n:3,fold:.16,bend:.59,wave:.038,light:.215,shade:.50,throat:dark});
 }
 for(let j=0;j<4;j++){
  let d=.23-j*.04;
  petal(m,f,base+j*1.92,[[.015,.29,.01],[d,.71,d],[d*.72,.91-j*.014,d*.9]],dark,{tw:1.4,n:3,fold:.4,light:.12,shade:.44});
 }
}
function gerbera(m,f,c){
 for(let j=0;j<2;j++)whorl(m,f,j?mul(c,.97):c,j?23:28,j*.13,[[.08,0,.01],[.39,.081+j*.05,.069],[.85-.13*j,.16+j*.11,.117],[1-.145*j,.15+.12*j,.048]],{fold:.5,light:.12});
 whorl(m,f,mix(c,pollen,.43),26,.23,[[.17,.08,.012],[.31,.21,.038],[.38,.245,.006]],{light:.25});
 disc(m,f,.235,.177,[92,44,20],[99,43,36],43);
}
function hydrangea(m,f,c){
 const n=38;
 for(let j=0;j<n;j++){
  const a=j*gold,h=1-1.26*(j+.4)/n,r=sqrt(1-h*h),v=ring(a,r,h);
  const p=f.rad(a,.742*r,.32+.64*h),u=frame(p,f.d(...v),f.s*m.r(.278,.335),m.r(0,T));
  const tone=mix(mul(c,m.r(.76,1.07)),j%3===0?[180,217,236]:ivory,m.r(.01,.26));
  tube(m,[f.p,p],.012*f.s,mix(grass,c,.46),3);
  whorl(m,u,tone,4,0,[[0,0,.055],[.53,.19,.47],[.91,.31,.36],[1,.36,.04]],{n:2,tw:.16,fold:.33,bend:.23,light:.13});
  gem(m,u.at(0,.21,0),u.y,u.s*.15,u.s*.12,ivory,4);
 }
}
function lavender(m,f,c){
 const s=f.s,tip=f.at(.22,4.93,0);
 tube(m,[f.p,f.at(.04,2.25,0),tip],[.077*s,.056*s,.024*s],mul(grass,.83),5);
 for(let j=0;j<11;j++){
  let t=j/11,a=j*2.4,b=f.at(.04+.18*max(0,(t*4.5-2.25)/2.68),.25+t*4.86,0),k=1.05-.5*t;
  for(let l=0;l<4;l++){
   const v=a+l*PI/2,d=f.d(cos(v)*.71,1,sin(v)*.71),q=plus(b,d,s*k*.39);
   gem(m,q,d,s*k*.246,s*k*.51,mul(c,m.r(.63,1)),5);
   gem(m,plus(q,d,.335*k*s),d,.187*s*k,.22*k*s,mix(c,ivory,m.r(.06,.38)),4,true);
  }
 }
 gem(m,tip,f.y,s*.16,s*.32,c);
}
function daisy(m,f,c){
 whorl(m,f,c,14,.15,[[.04,0,.02],[.52,.066,.115],[.89,.13,.17],[1,.18,.078]],{fold:.29,notch:.03,light:.06,shade:.83});
 disc(m,f,.31,.093,[227,135,4],pollen,29);
}
