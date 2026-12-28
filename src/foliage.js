// One frond begins at p and grows out along the local Y axis.
function foliage(m,id,c,p,axis,s,spin=0){
 const f=frame(p,axis,s,spin),a=m.r(.1,.25),trailing=id==='XF';
 const along=t=>f.at(a*sin(t*PI),t*(trailing?1.28:1),trailing?t*t*.41:t*t*.14);
 const line=sample(10,along),radius=sample(10,t=>s*(.012-.009*t));
 if(id!=='XJ')tube(m,line,radius,mul(c,.75),4);
 const blade=(t,x,y,z,w,shape,arc=.1,rim=0,color=c)=>{
  const b=along(t),v=f.d(x,y,z);leaf(m,b,plus(b,v,s),s*w,color,f.z,shape,arc,rim);
 };
 const oval=[0,.78,1,.87,.47,0],round=[.1,.81,1,.95,.66,0],spear=[0,.71,1,.57,0];
 switch(id){
  case 'XA':
   for(let j=0;j<5;j++){
    let t=.045+.2*j,d=.258-.025*j;
    for(let k of [-1,1])blade(t,k*d,.132,j%2?.085:-.07,d*.47,round,.068,0,mul(c,m.r(.84,1.14)));
   } blade(.97,0,.19,.052,.074,round);break;
  case 'XB':
   for(let j=0;j<13;j++)for(let k of [-1,1]){
    let d=1-j/14;
    blade(.015+j*.074,.32*k*d,.17-.06*j/14,.025*sin(j),.047*d+.013,[0,1,.71,.83,.53,.56,0],.056);
   }blade(.94,0,.17,.04,.031,spear);break;
  case 'XC':
   for(let j=0;j<7;j++)blade(.05+j*.137,(j%2?1:-1)*(.316-.021*j),.221,.14*cos(j*2.7),.091,spear,.175);
   blade(.96,.02,.32,.097,.096,spear);break;
  case 'XD':
   for(let j=0;j<6;j++)for(let k of [-1,1])blade(j*.164,.217*k,.294,.084*cos(j+k),.042,[0,.94,1,.83,0],.124,0,mul(c,k<0?1.13:.88));break;
  case 'XE':
   for(let j=0;j<6;j++){
    let k=j%2?1:-1;
    blade(.018+.156*j,k*(.281-.018*j),.282,.043,.136,[0,.39,.32,.9,.39,1,.43,.81,.34,.52,0],.14);
   }break;
  case 'XF':
   for(let j=0;j<7;j++)blade(j*.158,(j%2?-1:1)*.208,.175,.061,.171-.008*j,[0,.79,.64,1,.52,.38,0],.064);
   break;
  case 'XG':
   for(let j=0;j<4;j++)blade(.24*j,(j%2?-1:1)*.277,.356,.121,.166,oval,.11);
   blade(.9,0,.416,-.05,.147,oval);break;
  case 'XH':
   for(let j=0;j<9;j++){
    const b=along(j*.108),v=f.d((j%2?1:-1)*(.36-.018*j),.22,.059*sin(j));
    tube(m,[b,plus(b,v,s)],.0045*s,c,3);
    for(let l=0;l<8;l++){
     const q=plus(b,v,l*s/8);
     for(let k of [-1,1])leaf(m,q,plus(q,plus(mul(v,.27),f.y,.095*k),s),s*.009,c,f.z,[0,1,0],.044);
    }
   }break;
  case 'XI':
   for(let t of [.08,.41,.741])for(let j=0;j<5;j++){
    let b=j*T/5+3*t;blade(t,.231*cos(b),.237,.24*sin(b),.083,[0,.47,.86,1,.92,0],.093,.124);
   }break;
  case 'XJ':
   for(let j=-3;j<=3;j++){
    let b=j*.76;
    leaf(m,p,f.at(.133*j,m.r(1.21,1.69),.21*sin(b)),.02*s,mul(c,m.r(.88,1.18)),unit(f.d(.28*j,.6,.9)),[.52,.94,1,.77,.36,0],.18);
   }break;
 }
}
function calyx(m,f,color){
 const k=min(.21,f.s*.22);
 gem(m,f.at(0,-.085,0),f.y,k,k*.45,color,6);
 for(let j=0;j<5;j++){
  let a=j*T/5;
  leaf(m,f.at(0,-.09,0),f.rad(a,.41,.021),k*.45,color,f.y,[0,1,.51,0],-.12);
 }
}
function stalk(m,bottom,bind,p,w,c,leaves,angle,id,leafScale){
 const bend=plus(mix(bind,p,.46),Y,.17);
 bend[0]*=.55;bend[2]*=.55;
 const curve=t=>quad(bind,bend,p,t),path=[bottom,mix(bottom,bind,.65),...sample(9,curve)];
 tube(m,path,path.map((_,i)=>w*(1.06-.187*i/path.length)),c,6);
 for(let j=0;j<leaves;j++){
  const t=(id==='AC'?.301:.386)+.205*j+m.r(-.064,.038),q=curve(t),a=angle+(leaves===2?(j?1.18:-.925):0)+m.r(-.46,.46),s=leafScale*m.r(.82,1.16);
  const spear=['AF','AB','AR','AS','AH','AQ'].includes(id),k=id==='AF'?.59:1;
  let end=add(q,ring(a,s*(spear?.58:.888)*k,s*(spear?.88:m.r(.25,.76))));
  const origin=mix(q,end,.13);
  tube(m,[q,origin],w*.41,c,4);
  leaf(m,origin,end,(spear?.146:.253)*s*k,mul(c,m.r(1.21,1.69)),Y,spear?[0,.98,.71,0]:[0,1,.83,0],spear?.16:.105);
 }
}
