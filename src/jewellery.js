function lightPoint(m,p,c,size,power,mode,lamp=false){
 if(!power)return;
 const a={p,c:mul(c,1/255),size,power,mode};
 (m.glows??=[]).push(a);if(lamp)(m.lamps??=[]).push(a);
}
function lantern(m,b,c,glow,power,mode){
 const s=b.s,at=b.at;
 material(m,'Metallic');
 const edge=(a,y,r)=>b.rad(a,r,y);
 for(let j=0;j<6;j++){
  const a=j*T/6,t=(j+1)*T/6;
  for(let [y,r,h] of [[-.42,.31,.09],[.31,.307,.076],[-.506,.235,.069],[.398,.28,.061]]){
   m.face(edge(a,y,r),edge(t,y,r),edge(t,y+h,r),edge(a,y+h,r),c);
  }
  for(let k of [-1,1])m.face(edge(a,k*.41,.299),edge(t,k*.41,.299),edge(t,k*.604,.083),edge(a,k*.604,.083),c);
  tube(m,[edge(a,-.38,.243),edge(a,.36,.243)],s*.027,c,5);
  tube(m,[edge(a,-.38,.241),edge(t,.353,.241)],s*.009,c,3);
 }
 tube(m,sample(14,t=>at(.176*sin(T*t),.713+.176*cos(T*t),0)),.024*s,c,6);
 for(let k of [-1,1])gem(m,at(0,.613*k,0),Y,.087*s,.104*s,c,6,true);
 const candle=()=>{gem(m,at(0,-.063,0),Y,s*.163,s*.27,power?mix(glow,ivory,.314):mul(glow,.334),8,true);
 gem(m,at(0,.129,0),Y,.094*s,.201*s,power?mix(glow,ivory,.72):mul(glow,.67),6)};
 if(power)radiant(m,candle,min(3,power*1.66));else candle();
 lightPoint(m,b.p,glow,s,power,mode,true);
}
function inscription(m,b,text,c){
 if(!text||typeof document==='undefined')return;
 const cv=document.createElement('canvas');cv.width=96;cv.height=30;
 const ctx=cv.getContext('2d');ctx.fillStyle='white';ctx.font='bold 20px Georgia';ctx.textAlign='center';ctx.fillText(text,48,22,94);
 const pixels=ctx.getImageData(0,0,96,30).data;
 for(let y=0;y<30;y++)for(let x=0;x<96;x++){
  const hit=x=>pixels[(y*96+x)*4+3]>90;
  if(!hit(x))continue;
  let w=x;while(w<96&&hit(w))w++;
  const pt=(i,j)=>b.at((i-48)*.0074,(15-j)*.0074,.024);
  m.face(pt(x,y),pt(w,y),pt(w,y+1),pt(x,y+1),c);x=w-1;
 }
}
function adorn(m,p,a,i,waist,total){
 const key=a.id[1],c=col(a.c),v={};
 for(const k in trimRanges)v[k]=(a[k]??trimRanges[k][2])/100;
 const s=clamp(.452+.112*p.reach,.527,1.24)*v.size,r=waist+.014+i*.018;
 const theta=PI/2+(a.position!==undefined?v.position*PI:total===1?0:[0,-.77,.89,-1.88,1.83][i%5]);
 const y=clamp((i%5-2)*.043,-.1,.1),axis=ring(theta),side=ring(theta-PI/2);
 const point=(x,h,z)=>plus(plus([0,y+h*s,0],axis,r+z*s),side,x*s);
 const b=point(0,0,.056),loops=100*v.loops|0,n=Math.round(v.density*100);
 m.phase(b,.892+.01*min(10,i),.22);
 if('RBWOV'.includes(key)){
  const w=(key==='W'?.285:key==='V'?.097:.156)*v.width;
  if(key==='O')m.alpha=163;
  material(m,key==='V'?'Matte':'Satin');band(m,r,y,w*s*1.88,c);
  for(let k of [-1,1]){
   if(key!=='R')for(let j=0;j<loops;j++){
    const factor=(1-.113*j),arc=(j-(loops-1)*.5)*.379;
    satin(m,sample(18,t=>point(k*factor*sin(PI*t),(.168+arc)*sin(PI*t)+.236*sin(T*t),.061+.193*sin(PI*t)-.136*sin(T*t)+.034*j)),c,
     t=>unit(add(mul(side,-.241*k),add(mul(Y,cos(t*PI)),mul(axis,sin(t*PI))))),t=>s*w*(.534+.77*sin(t*PI)));
   }
   satin(m,sample(12,t=>point(k*(.059+.511*t+.09*sin(t*T)),-t*v.tails*(k<0?1.25:.96),.08+.29*t+.086*sin(6*t))),c,
    t=>unit(add(side,add(mul(Y,k*.36),mul(axis,.58*sin(5*t))))),t=>s*w*(.65+.411*t),true);
  }
  gem(m,point(0,0,.156),side,.156*s*v.thickness,.197*s,mix(c,ivory,.136),7,true);
  if(key==='V')rose(m,frame(point(0,0,.246),axis,.387*s),c);
 }else if('TSG'.includes(key)){
  const line=sample(36*loops,t=>ring(theta+t*T*loops,r+.014,y+.068*(t-.5)*loops+.018*sin(8*t*T)));
  const cord=()=>tube(m,line,.018*v.thickness,key==='G'?mul(c,.5+.5*v.brightness):c,5);
  if(key==='G'&&v.brightness){
   radiant(m,cord,v.brightness);for(let k=0;k<n;k++)lightPoint(m,line[Math.floor(k*line.length/n)],c,.18,v.brightness*.6,a.animation);
  }else cord();
  if(key==='S')tube(m,sample(26,t=>point(.212*sin(T*t),.454*v.length*(cos(T*t)-1),.031+.136*t)),.013*v.thickness,c);
 }else if(key==='L'){
  band(m,r,y,.076*v.width,c);
  for(let j=0;j<n;j++)for(let k of a.pattern==='Double'?[-1,1]:[1]){
   tube(m,sample(8,t=>ring(theta+(j+t)*T/n,r+.012,y+k*v.width*(.031+.081*(a.pattern==='Diamond'?1-abs(2*t-1):sin(t*PI))))),.013,c,4);
  }
 }else if(key==='P'||key==='F'){
  const line=t=>ring(theta+t*T,r+.044,y-.063*sin(t*T*(key==='F'?3:1)));
  tube(m,sample(n*2,line),.01,key==='P'?c:[116,89,69],4);
  for(let j=0;j<n;j++){
   const q=line(j/n),rad=min(.086,.945*PI*(r+.042)/n)*v.size;
   if(key==='F'&&v.brightness){
    radiant(m,()=>gem(m,q,Y,rad,rad,mix(c,ivory,.449),6,true),v.brightness);
    lightPoint(m,q,c,rad*5,v.brightness,a.animation);
   }else gem(m,q,Y,rad,rad*1.03,mix(c,ivory,.26),7,true);
  }
 }else{
  const brass=[226,176,88],height=key==='D'?0:-.71*v.length;
  const top=point(.071,height,.253+.171*v.length);
  if(key!=='D')tube(m,[point(0,0,0),point(.105,height*.347,.31),top],.013*v.thickness,brass);
  else band(m,r,y,.113*s,c);
  if(key==='M'){
   const scale=.78*s,src=plus(top,Y,-.86*scale);
   lantern(m,frame(src,Y,scale,theta-PI/2),c,col(a.glow||'ffac37'),v.brightness,a.animation);
  }
  if(key==='H')charm(m,top,.56*s,c);
  if(key==='J'){material(m,'Metallic');gem(m,plus(top,Y,-.323*s),Y,.184*s,.366*s,c,7,true)}
  if(key==='D'){
   gem(m,point(0,0,.092),axis,.267*s,.102*s,c,12,true);
   const z=frame(point(0,0,.196),axis,.166*s);
   whorl(m,z,brass,5,.256,[[.06,0,.013],[.64,.026,.316],[1,.065,.048]]);
  }
  if(key==='C'){
   const f=frame(plus(top,Y,-.283*s),[.108,1,0],s,theta-PI/2);
   brick(m,f,.424,.297,.014,c);
   const ink=dot(c,[.299,.587,.114])>142?[61,39,40]:ivory;
   gem(m,f.at(0,.234,.026),Z,.036*s,.012*s,brass);
   inscription(m,f,a.text||'With love',ink);
  }
 }
 m.dur=.25;m.alpha=255;
}
function sampleAsset(id,c){
 if(plants[id])return study(id,c);
 const d=blank(0),a=item(id,c,1);
 d[assetType(id)].push(a);
 const m=new Mesh(71);
 dress(m,{reach:1.67,band:.32,collar:.43,height:2.48,lower:1.56},d);
 return m.finish();
}
