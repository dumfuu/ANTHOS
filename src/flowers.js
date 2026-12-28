function tulip(m,f,c){
 for(let j=0;j<2;j++)whorl(m,f,mul(c,1-.14*j),3,j*PI/3,
 [[0,0,.12],[.57-.122*j,.293,.543],[.745-.166*j,.858,.789],[.69-.155*j,1.223+j*.078,.651],[.609-.08*j,1.489,.249],[.685-.064*j,1.595,.05]],
 {bend:.437,tw:.252+j*.19,n:4,fold:-.204,light:.227,wave:.024});
 anthers(m,f,6,.22,.92,ivory,aubergine);
}
function sunflower(m,f,c){
 for(let j=0;j<2;j++)whorl(m,f,mul(c,1-j*.08),20,j*.15,
 [[.33,0,.04],[.66,.09,.136],[.86,.12+j*.09,.087],[1-.1*j,.02+j*.19,0]],{tw:.11,fold:.68,light:.09});
 disc(m,f,.526,.09,[83,44,17],[124,66,21],131);
 for(let i=0;i<36;i++)gem(m,f.rad(i*T/36,.5,.22),f.y,.033*f.s,.06*f.s,[232,145,13],4);
}
function carnation(m,f,c){
 gem(m,f.at(0,-.012,0),f.y,f.s*.29,.16*f.s,[63,136,74],7);
 gem(m,f.at(0,.45,0),f.y,f.s*.29,.354*f.s,mul(c,.73),7,true);
 for(let j=0;j<5;j++){
  const d=1-.196*j;
  whorl(m,f,mul(c,1.05-.076*j),8-j,j*.54,[[.02,0,.025],[.38*d,.29,.19],[.66*d,.54+j*.085,.34*d],[d,.61+j*.119,.45*d]],
   {tw:.364,wave:.04,n:8,fold:.173,light:.31,bend:.47});
 }
}
function orchid(m,f,c){
 const lip=mix(c,[193,11,112],.75);
 for(let a of [-PI/2,PI/6,5*PI/6])petal(m,f,a,[[0,0,.04],[.54,.038,.271],[.86,.095,.198],[.98,.18,.03]],mul(c,.9),{fold:.4,n:4});
 for(let a of [-.28,PI+.28])petal(m,f,a,[[0,0,.05],[.42,.15,.39],[.81,.25,.44],[1,.35,.21]],c,{n:4,fold:.48,throat:lip,light:.22});
 petal(m,f,PI/2,[[0,0,.1],[.17,.38,.28],[.32,.57,.12],[.55,.64,.3],[.66,.54,.15]],lip,{n:4,fold:.7,wave:.032,throat:pollen});
 gem(m,f.at(0,.39,.075),f.y,.11*f.s,.18*f.s,ivory);
 gem(m,f.at(0,.51,.21),f.y,.066*f.s,.095*f.s,pollen);
}
function breath(m,f,c){
 for(let i=0;i<6;i++){
  const a=i*gold,w=.41+.1*sin(i),p=f.rad(a,w,.45+m.r(-.08,.31));
  tube(m,[f.p,p],.013*f.s,grass,4);
  for(let j=0;j<4;j++){
   let u=a+(j-1.5)*.72,b=f.rad(u,m.r(.56,.98),m.r(.84,1.68));
   tube(m,[p,mix(p,b,.56),b],.0094*f.s,grass,3);
   const v=frame(b,unit(sub(b,p)),m.r(.092,.16)*f.s);
   whorl(m,v,c,5,i,[[0,0,.1],[.52,.37,.42],[1,.65,.27]],{fold:.2,light:.16});
   gem(m,b,v.y,.051*f.s,.082*f.s,[236,210,112],4);
  }
 }
}
function mum(m,f,c){
 for(let j=0;j<6;j++){
  const r=1-j*.139,h=.19+.12*j;
  whorl(m,f,mix(c,pollen,j*.036),22-j*2,.41*j,[[.05,.01,.013],[r*.66,h*.37,.09],[r,h,.103-j*.007],[r-.085,h+.19,.048]],{tw:.25,fold:1.03,light:.21});
 }
 disc(m,f,.1,.74,c,pollen,8);
}
function ranunculus(m,f,c){
 for(let j=0;j<7;j++){
  const r=1-j*.116,h=.21+j*.069;
  whorl(m,f,mix(c,[157,102,42],j*.048),6,j*.61,[[0,0,.025],[.77*r,h*.51,.436*r],[r,h,.58*r],[.98*r,h+.15,.431*r]],{tw:.1,n:3,fold:-.14,bend:.42,light:.21});
 }
 disc(m,f,.136,.736,grass,[189,199,75],19);
}
function dahlia(m,f,c){
 for(let j=0;j<5;j++){
  let d=1-.146*j,h=.09+.138*j;
  whorl(m,f,mix(c,ivory,j*.023),15-2*j,j*.245,
   [[.02,0,.01],[d*.46,h*.4,d*.142],[d*.73,h,d*.18],[d,h+.146,0]],{fold:1.33,bend:.28,tw:.105,n:3,light:.2});
 }
 gem(m,f.at(0,.59,0),f.y,.116*f.s,.15*f.s,mul(c,.72));
}
function anemone(m,f,c){
 for(let i=0;i<2;i++)whorl(m,f,c,4,.82*i,[[.04,0,.08],[.47,.076+.08*i,.387],[.83-.04*i,.18+.14*i,.447],[1-.06*i,.24+.16*i,.24]],{n:4,wave:.038,throat:mix(c,aubergine,.68),bend:.47});
 disc(m,f,.24,.187,[34,21,49],[57,35,70],28);anthers(m,f,22,.315,.323,[72,53,86],[38,28,53],.031);
}
function iris(m,f,c){
 for(let i=0;i<3;i++){
  const a=i*T/3;
  petal(m,f,a,[[0,0,.046],[.33,.34,.14],[.72,.22,.391],[.97,-.06,.354],[.89,-.25,.192]],c,{n:4,wave:.043,fold:-.47});
  petal(m,f,a,[[.01,0,.01],[.33,.36,.065],[.72,.32,.082],[.87,.214,0]],pollen,{n:2,fold:-.37,light:.3});
  petal(m,f,a+1.04,[[0,0,.04],[.36,.37,.27],[.42,.87,.31],[.226,1.16,.124]],mix(c,ivory,.23),{n:4,tw:.42,fold:.32,wave:.049});
 }
}
function calla(m,f,c){
 let prev;
 for(let j=0;j<=19;j++){
  let t=j/19,a=T*1.21*t+1.08,peak=pow(max(0,-sin(a)),5),r=.29+.37*t;
  const q=[f.p,f.rad(a,r*.66,.52),f.rad(a,r,1.04+.27*peak),f.rad(a,r*1.43,1+.946*peak-.21*t)];
  if(prev)for(let k=0;k<3;k++)m.face(prev[k],q[k],q[k+1],prev[k+1],mix(c,ivory,.12*k),.75+.118*k);
  prev=q;
 }
 tube(m,[f.p,f.at(0,.83,0),f.at(.01,1.27,.103)],[.105*f.s,.106*f.s,.051*f.s],pollen,7);
}
function trumpet(m,f,c,r,h){
 let prev;
 for(let j=0;j<=16;j++){
  let a=j*T/16,q=[f.p,f.rad(a,r*.67,h*.33),f.rad(a,r*.81,h*.85),f.rad(a,r,h*(1+.06*(j%2)))];
  if(prev)for(let k=0;k<3;k++)m.face(prev[k],q[k],q[k+1],prev[k+1],c,.72+.153*k);
  prev=q;
 }
 anthers(m,f,5,r*.37,h*.84,ivory,pollen,.033);
}
function daffodil(m,f,c){
 whorl(m,f,c,6,0,[[0,0,.03],[.53,.066,.294],[.85,.082,.22],[1,.043,0]],{fold:.51,tw:.15});
 trumpet(m,f,[255,157,16],.365,.66);
}
function freesia(m,f,c){
 const line=t=>f.at(1.51*t-.39*t*t,1.88*t-.815*t*t,0);
 tube(m,sample(7,line),.048*f.s,grass,5);
 for(let j=0;j<6;j++){
  let t=(j+.4)/6,axis=f.d(-.32+t,1,.46*(j%2?1:-1)),p=line(t);
  if(j>3){gem(m,plus(p,axis,.17*f.s),axis,.132*f.s,.26*f.s,mix(c,grass,.41));continue}
  const v=frame(p,axis,.59*f.s*(1-.52*t));
  whorl(m,v,c,6,0,[[0,0,.06],[.16,.58,.16],[.46,1,.27],[.68,1.13,.15]],{throat:pollen,fold:.34,tw:.07});
  anthers(m,v,3,.14,.88,ivory,pollen);
 }
}
function lisianthus(m,f,c){
 for(let j=0;j<2;j++)whorl(m,f,c,5,j*.48,[[.04,0,.03],[.41,.26,.38],[.56-j*.18,.65,.37],[1-.22*j,.84+j*.25,.44]],{fold:.43,n:6,wave:.082,tw:.41,light:.24,throat:grass});
 anthers(m,f,6,.17,.69,ivory,pollen,.06);
}
function sweetpea(m,f,c){
 for(let j=0;j<2;j++){
  const p=f.at(.36*j,.78*j,.09*j),v=frame(p,f.d(.2*j,.96,.36),f.s*(.86-.24*j),-.5+j*1.47);
  if(j)tube(m,[f.p,p],.035*f.s,grass);
  petal(m,v,-PI/2,[[0,0,.03],[.47,.17,.58],[.92,.14,.92],[1.21,.32,.66]],c,{n:6,wave:.087,fold:.23,notch:.16});
  for(let a of [.61,PI-.61])petal(m,v,a,[[0,0,.03],[.39,.34,.28],[.72,.61,.41],[.77,.89,.11]],mix(c,aubergine,.23),{n:3,fold:.49,wave:.039});
  gem(m,v.at(0,.4,.36),v.y,.157*v.s,.35*v.s,ivory);
 }
}
function magnolia(m,f,c){
 for(let j=0;j<3;j++){
  const d=1-.203*j,h=.27+j*.39;
  whorl(m,f,c,3,j*.87,[[0,0,.04],[.48*d,.096,.28],[.82*d,.78*h,.39],[d,h+.04,.19],[d*.987,h+.104,.017]],{n:3,bend:.31,fold:.44,tw:.14,throat:mix(c,[197,45,98],.49)});
 }
 gem(m,f.at(0,.38,0),f.y,.15*f.s,.329*f.s,[199,176,83],9,true);
 anthers(m,f,19,.206,.48,ivory,[204,108,75],.037);
}
function cosmos(m,f,c){
 whorl(m,f,c,8,0,[[.06,0,.02],[.48,.105,.164],[.88,.24,.328],[1,.29,.295]],{n:6,notch:.1,wave:.048,fold:.21,bend:.27,light:.14});
 disc(m,f,.21,.134,[161,93,19],pollen,25);
}
const blooms={AA:ruffle,AB:lily,AC:rose,AD:gerbera,AE:hydrangea,AF:lavender,AG:daisy,AH:tulip,AI:sunflower,AJ:carnation,AK:orchid,AL:breath,AM:mum,AN:ranunculus,AO:dahlia,AP:anemone,AQ:iris,AR:calla,AS:daffodil,AT:freesia,AU:lisianthus,AV:sweetpea,AW:magnolia,AX:cosmos};
