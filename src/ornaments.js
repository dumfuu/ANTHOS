function band(m,r,h,w,c,turns=1){
 let last;
 for(let i=0;i<=24*turns;i++){
  const a=i*T/24,y=h+.014*cos(2*a)+w*.82*(i/24-turns/2)*(turns>1?1:0);
  const row=[ring(a,r,y-w/2),ring(a,r+.012,y),ring(a,r,y+w/2)];
  if(last)for(let j=0;j<2;j++)m.face(last[j],last[j+1],row[j+1],row[j],c,j?.89:1.075);
  last=row;
 }
}
function satin(m,path,c,side,width,fish=false){
 let prev;
 for(let j=0;j<path.length;j++){
  const t=j/(path.length-1),p=path[j],u=side(t),w=width(t),center=fish&&j===path.length-1?mix(p,path[j-1],.63):p;
  const next=[plus(p,u,-w),plus(center,Z,w*.23),plus(p,u,w)];
  if(prev)for(let k=0;k<2;k++)m.face(prev[k],prev[k+1],next[k+1],next[k],c,k?.974:1.08);
  prev=next;
 }
}
function bow(m,p,s,c,loop=true){
 const f=frame(p,Y,s);
 for(let k of [-1,1]){
  if(loop)satin(m,sample(15,t=>f.at(k*.932*sin(PI*t),.22*sin(T*t)+.244*sin(PI*t),.063+.19*sin(PI*t)-.149*sin(T*t))),
   c,t=>unit([-.25*k,cos(PI*t),sin(PI*t)]),t=>s*(.092+.108*sin(t*PI)));
  satin(m,sample(10,t=>f.at(k*(.05+.534*t+.071*sin(t*T)),-t*(k<0?1.23:.994),.048+.177*t+.076*sin(6*t))),
   c,t=>unit([1,k*.327,.58*sin(5*t)]),t=>s*(.083+.075*t),true);
 }
 gem(m,plus(p,Z,s*.087),X,s*.155,s*.184,mix(c,ivory,.154),7,true);
}
function brick(m,f,x,y,z,c){
 let p=(a,b,d)=>f.at(x*a,y*b,z*d);
 for(let k of [-1,1]){
  m.face(p(k,1,1),p(k,1,-1),p(k,-1,-1),p(k,-1,1),c,.868);
  m.face(p(1,1,k),p(-1,1,k),p(-1,-1,k),p(1,-1,k),c);
  m.face(p(1,k,1),p(-1,k,1),p(-1,k,-1),p(1,k,-1),c);
 }
}
function charm(m,p,s,c){
 const f=frame(p,Y,s),a=f.at(0,-.47,.23),b=f.at(0,-.47,-.13);
 const pts=[[0,-.1],[-.21,.042],[-.42,-.018],[-.53,-.23],[-.46,-.47],[0,-.96],[.46,-.47],[.53,-.23],[.42,-.018],[.21,.042]].map(([x,y])=>f.at(x,y,0));
 pts.forEach((v,i)=>{let w=pts[(i+1)%pts.length];m.tri(a,v,w,c,.91+.12*(i%2));m.tri(b,v,w,c)});
}
function accessories(m,p,q,plan){
 const s=clamp(.34+p.reach*.101,.44,.976),r=plan.waist+.012,brass=[235,185,96];
 const hasB=q.ties.some(t=>t.type==='B'),hasR=q.ties.some(t=>t.type==='R');
 let j=0;
 for(let {type,ink:key} of q.ties){
  m.phase([0,0,r],.92+.025*j++,.214);
  const c=ink(key),w=type==='B'?.026:0;
  if(type==='R'||type==='B'){
   if(type==='R'||!hasR)band(m,r+w,0,s*.32,c);
   const front=[type==='R'&&hasB?-.146*s:0,0,r+.039+w];
   bow(m,front,s*(hasB&&type==='R'?1.23:1),c,type==='B');
  }else if(type==='T'){
   const path=sample(78,t=>ring(t*T*3+PI/2,r+.023+.009*cos(13*t),.17*(t-.5)));
   tube(m,path,.017,c,5);gem(m,path[78],X,.034,.062,c);
  }else if(type==='L'){
   for(let i=0;i<16;i++){
    let a=i*T/16;
    tube(m,sample(6,t=>ring(a+t*T/16,r+.033,.105+.064*sin(t*PI))),.012,c,4);
   }band(m,r+.033,.084,.042,c);
  }else if(type==='P'){
   const n=Math.ceil(12+r*35),rad=(r+.058)*PI/n;
   const necklace=t=>ring(t*T,r+.058,-.086-.064*sin(t*T));
   tube(m,sample(n,necklace),.012,c,4);
   for(let k=0;k<n;k++)gem(m,necklace(k/n),Y,rad*(.965-.16*cos(k*T/n+PI/2)),rad*(1-.134*cos(k*T/n+PI/2)),mix(c,ivory,.215),7,true);
  }else if(type==='H'||type==='C'){
   let card=type==='C',side=card?-1:1,z=r+s*.414;
   const at=[side*s*(hasB||hasR?.59:.26),-s*(card?.681:.909),z];
   tube(m,[[0,0,r+.032],[side*.19*s,-.12*s,z],at],.011,brass);
   if(card){
    const f=frame(plus(at,Y,-.33*s),[.14,1,0],s,.19);
    brick(m,f,.299,.389,.016,c);
    const d=dot(c,[.299,.587,.114])>142?[76,60,43]:ivory;
    tube(m,[f.at(-.12,-.223,.024),f.at(.093,.218,.024)],.01*s,d,4);
    for(let i=0;i<4;i++)leaf(m,f.at(-.08+i*.047,-.142+i*.096,.025),f.at(i%2?.155:-.143,i*.097-.016,.026),.044*s,d,Z,[0,1,0],.027);
    gem(m,f.at(0,.316,.026),Z,s*.034,s*.012,brass);
   }else charm(m,at,.523*s,c);
  }else if(type==='S'){
   const line=sample(52,t=>ring(t*T*2+PI/2,r+.047,.041*sin(t*T*3)));
   tube(m,line,.011,c);
   tube(m,sample(26,t=>[.21*s*sin(t*T),.44*s*(cos(t*T)-1),r+.072+.093*t]),.012,c);
   gem(m,[0,-.89*s,r+.12],Y,.034,.047,c);
  }
 }
}
function boxModel(g={}){
 const m=new Mesh(1),c=col(g.paper||"913046"),silk=col(g.silk||"f7c276"),f=frame(O);
 brick(m,f,1.01,.74,.89,c);
 if(g.box==='Pinstripe')for(let j=-8;j<=8;j++)brick(m,frame([j*.108,0,.896]),.009,.73,.006,mix(c,silk,.47));
 if(g.box==='Constellation')for(let j=0;j<42;j++){
  const p=[m.r(-.99,.99),m.r(-.683,.62),.899],s=m.r(.011,.046);
  gem(m,p,X,s*.24,s*1.45,silk,4);gem(m,p,Y,s*.26,s*1.77,silk,4);
 }
 m.dur=.963;
 brick(m,frame([0,.78,0]),1.066,.184,.944,mix(c,ivory,.142));
 brick(m,frame([0,.608,0]),1.074,.022,.952,silk);
 m.dur=.28;
 brick(m,frame([0,.109,0]),.143,.86,.947,silk);
 brick(m,frame([0,.107,0]),1.073,.87,.142,silk);
 m.dur=.963;
 for(let k of [-1,1]){
  const path=sample(19,t=>[k*.8*sin(PI*t),.992+.578*sin(PI*t)*(.78+.27*cos(PI*t)),.258*sin(T*t)]);
  satin(m,path,silk,t=>unit([.064,cos(PI*t),sin(PI*t)]),t=>.092+.063*sin(t*PI));
  satin(m,[[0,.99,0],[k*.37,.99,.48],[k*.48,.99,.94],[k*.52,.75,.983],[k*.59,.28,.997]],silk,()=>X,()=>.126,true);
 }
 gem(m,[0,1.064,.04],X,.172,.207,silk,7,true);
 return m.finish();
}
