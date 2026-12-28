// Branches carry smaller frames so each floret has its own natural aspect.
function spray(m,f,n,cb,w=.64,rise=.87,stem=grass){
 const joint=f.at(0,.18,0);
 tube(m,[f.p,joint],.041*f.s,stem);
 for(let i=0;i<n;i++){
  const a=i*gold+.33,rad=i?w*m.r(.74,1.07):.038;
  const p=f.rad(a,rad,rise*(i?m.r(.52,.91):1.09)),b=f.rad(a,rad*.69,rise*.32);
  tube(m,[joint,b,p],[.029,.021,.014].map(x=>x*f.s),stem,4);
  const d=unit(f.d(cos(a)*rad*1.3,1,sin(a)*rad*1.3));
  if(i%2)leaf(m,b,f.rad(a+.48,rad+.26,rise*.64),.075*f.s,stem,f.y);
  cb(p,d,i,a,b);
 }
}
function antique(m,f,c){
 whorl(m,f,[214,215,164],5,.32,[[0,0,.08],[.62,.01,.56],[.98,.31,.62],[1.14,.45,.48]],{n:4,wave:.033,tw:.28,light:.47,throat:[157,172,107]});
 rose(m,frame(f.p,f.y,.88*f.s),mix(c,[146,113,143],.45));
}
function mophead(m,f,c){
 for(let j=0;j<25;j++){
  const a=j*gold,h=1-1.31*(j+.33)/25,r=sqrt(1-h*h);
  const p=f.rad(a,.716*r,.33+.631*h),b=frame(p,f.d(...ring(a,r,h)),f.s*m.r(.327,.408),m.r(0,T));
  tube(m,[f.p,p],.017*f.s,mix(grass,c,.33),3);
  const hue=mix(mul(c,m.r(.81,1.09)),j%5?ivory:[153,191,232],m.r(.06,.24));
  whorl(m,b,hue,4,0,[[0,0,.09],[.44,.16,.38],[.79,.24,.474],[.99,.33,.24],[1.01,.387,.04]],{n:3,wave:.028,tw:.22,fold:.34,light:.23,throat:mix(hue,grass,.22)});
  for(let k=0;k<3;k++)gem(m,b.rad(k*T/3,.082,.185),b.y,.075*b.s,.081*b.s,k?ivory:pollen,4);
 }
}
function peruvian(m,f,c){
 spray(m,f,5,(p,d,i,a)=>{
  const b=frame(p,d,f.s*(i?.486:.568),a-.61);
  if(i>=3){
   gem(m,b.at(0,.34,0),d,.21*b.s,.48*b.s,mix(c,grass,.27),6,true);
   whorl(m,b,c,3,a,[[.01,0,.03],[.25,.44,.21],[.078,.88,.053]],{tw:.27,light:.3});return;
  }
  for(let j=0;j<6;j++){
   const tight=j%2,streak=j===1||j===3||j===5,k=j===3?.86:1;
   const rows=tight?[[0,0,.038],[.17,.26,.12],[.396,.51,.202],[.75,.694,.235],[1,.67,.102],[1.057,.63,0]]:
    [[0,0,.06],[.194,.18,.204],[.53,.39,.346],[.845,.455,.35],[1,.37,.19],[1.075,.283,.015]];
   petal(m,b,j*PI/3,mulRows(rows,k),c,{throat:tight?[254,221,91]:[196,209,101],n:4,fold:.39,light:.18,wave:.032,mark:streak});
  }
  anthers(m,b,6,.28,.965,[251,227,167],[107,52,28],.032);
 },.607,.691);
}
function stock(m,f,c){
 const line=t=>f.at(.13*sin(4*t),t*3.99,.22*t*t);
 tube(m,sample(12,line),[...sample(12,t=>f.s*(.081-.059*t))],grass);
 for(let j=0;j<23;j++){
  let t=(j+.5)/23,a=j*gold,k=.51*(1-.57*t*t),v=f.d(...ring(a,.96,.38+.84*t));
  const p=plus(line(t),v,.31*f.s*(1-.56*t)),b=frame(p,v,k*f.s,a);
  tube(m,[line(t),p],.029*f.s,grass,4);
  if(j>=17){gem(m,p,v,.142*f.s,.23*f.s,mix(grass,j<20?c:ivory,.34),5,true);continue}
  for(let l=0;l<2;l++)whorl(m,b,l?mix(c,ivory,.18):c,4,l*.67,[[0,0,.07],[.39,.26,.29],[.83-l*.22,.51+l*.17,.57-l*.15],[1-.27*l,.58+l*.21,.36]],{fold:.29,tw:.33,n:4,wave:.098,light:.25,throat:mix(c,grass,.36)});
  gem(m,b.at(0,.52,0),b.y,.095*b.s,.096*b.s,pollen,4);
 }
}
function caspia(m,f,c){
 const stem=mix([83,118,55],c,.25);
 for(let i=0;i<7;i++){
  const a=gold*i,r=i?.63:.12,h=i?m.r(.89,1.67):1.81,b=f.rad(a,r*.37,h*.49),end=f.rad(a,r,h);
  tube(m,[f.p,b,end],[.017,.012,.006].map(x=>f.s*x),stem,3);
  for(let j=0;j<5;j++){
   let src=mix(b,end,j/5),u=a+(j%2?1:-1)*1.22;
   const q=add(src,mul(f.d(...ring(u,m.r(.199,.41),m.r(.21,.38))),f.s));
   tube(m,[src,q],.0067*f.s,stem,3);
   for(let k=0;k<4;k++){
    const axis=f.d(...ring(u+k*2.2,.63,1)),p=plus(q,axis,k*.039*f.s),z=.047*f.s*m.r(.77,1.39);
    if(k)tube(m,[q,p],f.s*.0042,stem,3);
    gem(m,p,axis,z*.71,z,mix(c,aubergine,.32),4);
    gem(m,plus(p,axis,z*.68),axis,z,z*.52,mix(c,ivory,m.r(.02,.42)),5);
    if(k===1)gem(m,plus(p,axis,z*1.04),axis,z*.41,z*.32,ivory,4);
   }
  }
 }
}
function sweetheart(m,f,c){
 spray(m,f,5,(p,d,i,a)=>{
  const b=frame(p,d,f.s*[.524,.454,.42,.305,.237][i],a);
  whorl(m,b,grass,5,a,[[.02,-.1,.036],[.35,.14,.18],[i>2?.56:.72,i>2?.77:.016,.01]],{fold:.76});
  if(i<3){if(samePigment(c,'b79aae'))antique(m,b,c);else rose(m,b,c)}
  else{
   gem(m,b.at(0,.54,0),d,b.s*.374,b.s*.527,mul(c,.82),7,true);
   for(let k=0;k<2;k++)whorl(m,b,c,3,k,[[0,0,.038],[.47,.32,.43],[.49-k*.18,.84,.49],[.36-k*.22,1+k*.12,.256]],{n:3,tw:.59,bend:.54,light:.28});
  }
 },.679,.958,[68,128,59]);
}
function football(m,f,c){
 gem(m,f.at(0,.51,0),f.y,.581*f.s,.61*f.s,mul(c,.79),12,true);
 for(let j=0;j<9;j++){
  const t=j/8,a=t*1.94-.56,r=cos(a),y=.645+sin(a)*.88;
  const w=.147-.072*t,tip=r*(.93-.28*t);
  whorl(m,f,mul(c,1-.127*t),22-j*2,j*gold,[[.066,.146,.036],[.685*r,y*.43,w*.83],[r,y,w],[tip,y+.178,w*.79],[max(.011,tip-.116),y+.227,w*.31]],{fold:.92,tw:.13,n:2,light:.29,shade:.52});
 }
}
function buttons(m,f,c){
 spray(m,f,5,(p,d,i,a)=>{
  const b=frame(p,d,f.s*m.r(.307,.39),a);
  for(let k=0;k<3;k++){
   const r=1-k*.188,h=.15+.165*k;
   whorl(m,b,c,14-k*2,.28*k,[[0,0,.03],[r*.76,.13,.178],[r,h,.173],[r-.1,h+.183,.098]],{fold:.65,light:.18,tw:.21});
  }
  disc(m,b,.356,.53,[107,139,34],[189,208,50],17);
 },.658,.897);
}
const garden={BA:peruvian,BB:stock,BC:caspia,BD:sweetheart,BE:football,BF:buttons};
