// The second collection. Profiles are in units of the individual flower's radius.
function spike(m,f,h,n,each){
 const line=t=>f.at(.179*sin(t*3.8),h*t,.21*t*t);
 tube(m,sample(14,line),sample(14,t=>f.s*(.079-.055*t)),grass,5);
 for(let i=0;i<n;i++){
  const t=(i+.29)/n,a=i*gold;
  each(line(t),a,t,i);
 }
}
function pendants(m,f,n,each){
 const arch=t=>f.at(-.09+1.89*t,3.25*t-2.29*t*t+.41,.12*sin(t*5));
 tube(m,[f.p,...sample(13,arch)],.028*f.s,grass,5);
 for(let i=0;i<n;i++){
  const t=.22+i*.74/n,p=arch(t),q=plus(p,f.d(.03,-.27,i%2?.15:-.15),f.s);
  tube(m,[p,q],f.s*.014,grass,4);each(q,t,i);
 }
}
Object.assign(garden,{
 BG(m,f,c){
  for(let j=0;j<4;j++){
   const r=1-.152*j,h=.51+.27*j;
   whorl(m,f,mix(c,ivory,j*.16),13-j,j*.73,[[.06,0,.08],[.62*r,.16,.196],[r,.65*h,.215],[.91*r,h,.084],[.92*r,h+.126,0]],{n:3,throat:[140,159,65],stripe:true,fold:.66,light:.11});
  }
  for(let i=0;i<115;i++){
   const t=sqrt(i/115),p=f.rad(i*gold,.449*t,.53);
   const q=f.rad(i*gold,.485*t,.99+.19*(1-t*t)+m.r(0,.129));
   tube(m,[p,q],.031*f.s,mix(c,ivory,.73),3);gem(m,q,f.y,.038*f.s,.058*f.s,i%3?aubergine:ivory,4);
  }
 },
 BH(m,f,c){
  for(let j=0;j<2;j++)whorl(m,f,c,3,j*1.01,[[.05,0,.06],[.51,.06,.536],[.946-j*.06,.35+j*.11,.72],[1,.677+j*.09,.5]],{throat:[53,23,44],n:8,wave:.077,fold:.24,light:.177,tw:.32});
  anthers(m,f,32,.36,.472,aubergine,[48,24,42],.043);
  gem(m,f.at(0,.309,0),f.y,.209*f.s,.231*f.s,[128,150,78],10,true);
  for(let j=0;j<10;j++)tube(m,[f.at(0,.565,0),f.rad(j*T/10,.207,.47)],f.s*.022,[60,56,45],3);
 },
 BI(m,f,c){
  pendants(m,f,5,(p,t,i)=>{
   const s=(.491-.249*t)*f.s,b=frame(p,f.y,s,.23);
   for(let k of [-1,1]){
    gem(m,b.at(k*.258,-.416,0),f.d(-k*.51,-1,0),.332*s,.536*s,c,7,true);
    petal(m,b,k<0?PI:0,[[0,-.83,.036],[.312,-.74,.181],[.638,-.5,.11],[.71,-.33,0]],mix(c,ivory,.34),{tw:.15});
   }
   gem(m,b.at(0,-.89,.044),f.y,.165*s,.459*s,ivory,6,true);
  });
 },
 BJ(m,f,c){
  spike(m,f,4.23,14,(p,a,t,i)=>{
   const axis=f.d(cos(a)*.63,.98*t-.64,.72+.38*sin(a)),b=frame(p,axis,f.s*(.73-.466*t),a);
   if(t>.8)return gem(m,p,f.y,.19*f.s,.33*f.s,mix(c,grass,.49));
   let prev;
   for(let k=0;k<=12;k++){
    let u=k*T/12,row=[p,b.rad(u,.198,.21),b.rad(u,.376,.75),b.rad(u,.45,1.07+.276*max(0,sin(u))),b.rad(u,.514,1.143+.276*max(0,sin(u)))];
    if(prev)for(let l=0;l<4;l++)m.face(prev[l],row[l],row[l+1],prev[l+1],mix(c,ivory,l===3?.66:.111*l));
    if(k%2===0)gem(m,b.rad(u,.393,.887),b.y,.049*b.s,.069*b.s,aubergine,4);prev=row;
   }
  });
 },
 BK(m,f,c){
  for(let j=0;j<3;j++){
   const d=1-.215*j;
   whorl(m,f,c,8-j,.436*j,[[.01,0,.05],[.51*d,.094,.287],[.81*d,.188+j*.21,.287],[d,.38+j*.28,.121],[d+.015,.53+j*.249,0]],{fold:.73,throat:ivory,light:.03,n:4,tw:.19});
  }
  anthers(m,f,28,.298,.53,pollen,ivory,.022);
  disc(m,f,.21,.552,[182,192,51],[237,204,73],10);
 },
 BL(m,f,c){
  spike(m,f,4.66,48,(p,a,t,i)=>{
   const s=.427*f.s*(1-.607*t*t),b=frame(p,f.d(...ring(a,.75,.64+t)),s,a);
   if(t>.88)return gem(m,p,f.y,.176*f.s,.22*f.s,mix(c,grass,.33));
   petal(m,b,0,[[0,0,.036],[.2,.65,.44],[.31,1,.43],[.23,1.211,.17]],c,{throat:ivory,n:3});
   for(let k of [-1,1])gem(m,b.at(-.13,.57,.17*k),b.y,s*.214,s*.513,mul(c,.76),5);
  });
 },
 BM(m,f,c){
  gem(m,f.at(0,.25,0),f.y,.503*f.s,.42*f.s,mul(c,.66),13,true);
  for(let i=0;i<82;i++){
   const a=gold*i,h=1-(i+.09)/68,r=sqrt(1-h*h),v=f.d(...ring(a,r,h));
   const tip=f.rad(a,r,.39+.872*h);
   tube(m,[f.at(0,.12,0),f.rad(a+.32,.779*r,.47+h*.413),tip],[.041,.028,.012].map(n=>n*f.s),mix(c,pollen,m.r(0,.38)),4);
   gem(m,tip,v,.037*f.s,.067*f.s,ivory,4);
  }
 },
 BN(m,f,c){
  leaf(m,f.p,f.at(-.86,2.15,.21),f.s*.436,grass,f.z);
  pendants(m,f,7,(p,t)=>{
   const b=frame(p,f.d(.324,-1,.22),f.s*(.392-.16*t));
   whorl(m,b,c,6,0,[[.05,0,.055],[.429,.21,.289],[.487,.602,.29],[.36,.811,.234],[.536,.98,.031]],{fold:.15,n:3,throat:[196,220,152]});
   anthers(m,b,3,.21,.77,ivory,pollen,.035);
  });
 },
 BO(m,f,c){
  for(let j=0;j<14;j++){
   const a=j*T/14,b=frame(f.rad(a,.411,.12),f.d(...ring(a,1,.51)),.53*f.s);
   tube(m,[f.p,b.p,b.at(0,.411,0)],.069*f.s,mul(c,.8),5);
   whorl(m,b,c,5,j,[[.09,.32,.076],[.27,.76,.154],[.385,1,0]],{fold:.74,light:.23});
  }
  anthers(m,f,39,.404,.564,aubergine,mix(c,ivory,.33),.029);
 },
 BP(m,f,c){
  whorl(m,f,c,10,0,[[0,0,.06],[.48,.06,.18],[.869,-.05,.19],[1,-.073,.047]],{n:3,fold:.32,tw:.23});
  for(let i=0;i<63;i++){
   const a=i*T/63,p=f.rad(a,.408,.19),q=f.rad(a+.04,.566,.175);
   tube(m,[f.p,p],.021*f.s,[75,23,115],3);tube(m,[p,q],.016*f.s,ivory,3);
   tube(m,[q,f.rad(a,.734,.21+.11*sin(i*3))],.014*f.s,[117,75,207],3);
  }
  tube(m,[f.p,f.at(0,.566,0)],.057*f.s,grass);
  for(let i=0;i<8;i++){
   let a=i*T/(i<5?5:3),p=f.rad(a,i<5?.37:.237,i<5?.47:.73);
   tube(m,[f.at(0,i<5?.38:.53,0),p],.023*f.s,grass);
   gem(m,p,f.d(...ring(a+1.57)),.054*f.s,.123*f.s,i<5?pollen:aubergine);
  }
 },
 BQ(m,f,c){
  spray(m,f,3,(p,d,i,a)=>{
   const b=frame(p,f.d(cos(a)*.76,-.83,sin(a)*.76),f.s*.543,a);
   tube(m,[p,b.at(0,.48,0)],.101*b.s,c);
   whorl(m,b,c,4,0,[[0,.29,.06],[.37,.55,.18],[.728,.379,.148],[.944,.02,.018]],{fold:.48,n:3});
   whorl(m,b,[116,51,181],6,.314,[[0,.44,.05],[.386,.651,.254],[.471,1.18,.27]],{light:.28,n:4,wave:.044,tw:.51});
   anthers(m,b,7,.237,1.86,c,ivory,.046);
  },.89,1.21);
 },
 BR(m,f,c){
  petal(m,f,0,[[0,0,.074],[.21,.079,.378],[.76,.29,.256],[1.48,.471,0]],[57,137,116],{n:4,fold:1.47,throat:[176,56,52]});
  for(let j=0;j<5;j++){
   const p=f.at(.116*j,.123+.061*j,0);
   const q=f.at(-.34+.291*j,1.44-.118*j,(j%2?1:-1)*.19);
   leaf(m,p,q,.109*f.s,c,f.z,[0,.71,1,.39,0],.085);
   if(j%2)leaf(m,p,f.at(.81+j*.18,.89,-.044),.076*f.s,[67,56,197],f.z);
  }
 },
 BS(m,f,c){
  const wood=[104,64,51];
  spike(m,frame(f.p,f.d(.69,.82,.08),f.s),2.19,7,(p,a,t,i)=>{
   const q=plus(p,f.d(...ring(a,.429,.16)),f.s);
   tube(m,[p,q],f.s*.027,wood,4);
   const b=frame(q,f.d(.67*cos(a),.73,.642),f.s*.397,a);
   if(i>4)return gem(m,q,b.y,.13*f.s,.218*f.s,mix(c,[216,51,90],.477),6,true);
   whorl(m,b,c,5,0,[[.01,0,.076],[.54,.14,.38],[.928,.26,.42],[1,.39,.21]],{throat:[193,31,74],notch:.16,n:4,wave:.025});
   anthers(m,b,9,.32,.389,[222,74,111],pollen,.026);
  });
 },
 BT(m,f,c){
  let prev;
  for(let j=0;j<=30;j++){
   const a=j*T/30,u=sin(a)**3,v=(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16;
   const row=[f.p,f.at(u*.61,.34-.244*v,v*.719),f.at(u*.93,.36-.396*v+.121*cos(7*a),v*1.14)];
   if(prev)for(let k=0;k<2;k++)m.face(prev[k],prev[k+1],row[k+1],row[k],c,j%2?.914:1.06);
   prev=row;
  }
  tube(m,[f.p,f.at(-.25,.56,-.26),f.at(-.42,1.13,-.39)],[.117*f.s,.103*f.s,.044*f.s],pollen,9);
 },
 BU(m,f,c){
  spray(m,f,6,(p,d,i,a)=>{
   for(let k=0;k<3;k++){
    const q=plus(p,f.d(...ring(a+k*2.13,.233,.216)),f.s);
    tube(m,[p,q],f.s*.009,grass,3);
    const b=frame(q,d,f.s*.225,a);
    whorl(m,b,c,5,0,[[.01,0,.078],[.561,.16,.393],[.88,.17,.31],[1,.21,.121]],{throat:ivory,tw:.14});
    gem(m,b.at(0,.19,0),b.y,b.s*.235,b.s*.134,pollen);
   }
  },.77,1.25);
 },
 BV(m,f,c){
  whorl(m,f,c,12,0,[[.041,0,.071],[.548,.14,.149],[.929,.23,.24],[1,.33,.196]],{n:6,notch:.076,wave:.061,tw:.29});
  for(let i=0;i<56;i++){
   let r=sqrt(i/56),a=i*gold,p=f.rad(a,.588*r,.23+.29*(1-r*r)),d=f.d(...ring(a,r,.94));
   gem(m,p,d,.104*f.s,.162*f.s,mul(c,.78),5,true);
   for(let j=0;j<2;j++)gem(m,plus(p,d,f.s*(.131+j*.049)),d,.034*f.s,.04*f.s,j?ivory:mix(c,ivory,.39),4);
  }
 },
 BW(m,f,c){
  disc(m,f,.398,2.31,mul(c,.73),mix(c,ivory,.42),34);
  tube(m,[f.p,f.at(0,2.33,0)],.376*f.s,[141,88,44],11);
  for(let j=0;j<176;j++){
   let t=j/176,a=j*gold,d=.841-.239*t*t,p=f.rad(a,d,2.21*t+.28);
   tube(m,[f.rad(a,.297,2.18*t),f.rad(a-.18,d,2.24*t+.121),p],.044*f.s,mix(c,ivory,m.r(0,.469)),3);
   gem(m,p,f.y,.041*f.s,.069*f.s,[118,52,21],4);
  }
  whorl(m,f,grass,7,0,[[.11,0,.1],[.542,.02,.19],[1,.479,.168],[1.213,.82,0]],{fold:.74});
 },
 BX(m,f,c){
  whorl(m,f,c,5,0,[[0,0,.05],[.48,.133,.394],[.81,.371,.524],[.998,.47,.329],[1.018,.58,.043]],{n:6,spots:true,throat:[133,177,77],fold:.334,wave:.033,tw:.266});
  anthers(m,f,27,.37,.524,[191,211,101],ivory,.032);
  for(let i=0;i<5;i++)gem(m,f.rad(i*gold,.12,.39),f.y,.091*f.s,.215*f.s,grass);
 },
 BY(m,f,c){
  gem(m,f.at(0,.53,0),f.y,.221*f.s,.223*f.s,[147,95,45]);
  for(let j=0;j<81;j++){
   const a=gold*j,h=1-1.89*j/81,d=f.d(...ring(a,sqrt(1-h*h),h)),q=f.at(0,.53,0),p=plus(q,d,f.s*.891);
   tube(m,[q,p],.008*f.s,mix(c,[143,102,46],.33),3);
   const b=frame(p,d,f.s*.163);
   for(let k=0;k<7;k++)m.tri(p,b.rad(k*T/7,1,.41),b.rad(k*T/7+.18,1,.41),c);
  }
 },
 BZ(m,f,c){
  for(let j=0;j<6;j++){
   const a=j*T/6;
   petal(m,f,a,[[0,0,.021],[.394,.23,.126],[.51,.624,.211],[.423,1.031,.154],[.628,1.27,0]],c,{n:6,wave:.073,fold:.631,light:.07,throat:pollen});
   const p=f.rad(a+.43,1,-.12);
   tube(m,[f.p,f.rad(a+.43,.556,.029),p],.018*f.s,[201,171,49],4);
   gem(m,p,f.d(...ring(a+1.99)),.044*f.s,.157*f.s,[171,68,27],5,true);
  }
 }
});
