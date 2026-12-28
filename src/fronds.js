// Negative duration marks an emissive triangle in the same interleaved buffer.
function radiant(m,fn,gain=1){
 const old=m.dur;m.dur=-clamp(.32*gain,.01,.99);fn();m.dur=old;
}
function frond(m,id,c,p,axis,s,spin){
 if(flora[id])return foliage(m,id,c,p,axis,s,spin);
 const f=frame(p,axis,s,spin),stem=mix(c,grass,.53);
 const path=t=>f.at(.127*sin(t*4),1.137*t,id==='XT'?t*t*.58:.101*t*t);
 tube(m,sample(10,path),sample(10,t=>s*(.018-.011*t)),stem);
 const branch=(u,v,r=.008,t=stem)=>tube(m,[u,v],s*r,t,4);
 if(id==='XK'){
  for(let j=0;j<9;j++)for(let k of [-1,1]){
   const t=j/9,d=.424*sqrt(1-t*t),q=path(t);
   const end=plus(q,f.d(k*d,.286*t+.168,-.052),s);
   leaf(m,q,end,s*(.151-.106*t),mul(c,.96+.07*sin(j)),f.z,[.66,1,.934,.55,0],.11);
   branch(q,mix(q,end,.77),.006,mix(c,ivory,.31));
  }
 }else if(id==='XL'||id==='XQ'){
  for(let j=0;j<9;j++)for(let k of [-1,1]){
   const t=j/9,a=path(t),b=plus(a,f.d((.41-.266*t)*k,.225,.115*sin(j)),s);
   if(id==='XL'){
    branch(a,b,.004);
    for(let u=0;u<7;u++)for(let d of [-1,1]){
     const q=mix(a,b,u/7);
     leaf(m,q,plus(q,f.d(k*.076,d*.078,.017),s),.014*s,c,f.z,[0,1,.63,0]);
    }
   }else{
    leaf(m,a,b,s*.053,mul(c,.49),f.z,[0,.87,1,.81,.15,.39,0],.042);
    radiant(m,()=>tube(m,[a,plus(mix(a,b,.5),f.z,.021*s),b],.009*s,c,3));
   }
  }
 }else if(id==='XM'){
  for(let i=0;i<65;i++){
   const a=i*gold,t=.11+.89*i/65,b=path(t),v=plus(b,f.d(...ring(a,.162*(1-t*.691),.47)),s);
   leaf(m,b,v,s*.024,mix(c,ivory,m.r(.11,.81)),f.z,[0,1,.63,0],.056);
  }
 }else if(id==='XO'){
  for(let j=-10;j<=10;j++){
   const a=j*.126,q=path(.52),v=plus(q,f.d(sin(a)*.76,cos(a)*.899,sin(j*2)*.06),s);
   leaf(m,q,v,.057*s,mul(c,j%2?.885:1.046),f.z,[0,.71,1,1,.61,0],.06);
  }
 }else if(id==='XV'){
  for(let i=-4;i<=4;i++){
   let prev;
   for(let j=0;j<=11;j++){
    const t=j/11,b=f.at(.098*i*t+.153*sin(t*6+.37*i),t*(1.61-i*i*.02),cos(t*6+i)*.099);
    let w=.046*s*sin(PI*t),u=f.d(cos(t*7),0,sin(t*7)),row=[plus(b,u,-w),plus(b,u,w)];
    if(j)radiant(m,()=>m.face(...prev,row[1],row[0],mix(c,[165,71,238],t*.84)),.71);
    prev=row;
   }
  }
 }else for(let j=0;j<10;j++){
  const t=.085+j*.1,a=gold*j,q=path(t),v=f.d(...ring(a,.47,1)),b=plus(q,f.d(...ring(a,.235,.172)),s);
  branch(q,b);
  if(id==='XN'){
   gem(m,b,v,.087*s,.1*s,c,8,true);gem(m,plus(b,v,.081*s),v,.038*s,.03*s,[93,65,38],5);
   if(j%2)leaf(m,q,plus(b,v,s*.21),.071*s,grass,f.z);
  }else if(id==='XP'){
   let u=frame(b,f.z,s,.21*j);
   for(let l=0;l<12;l++){
    const d=T*l/12,d2=T*(l+1)/12,p=d=>u.at(.13*cos(d),0,.171*sin(d));
    m.tri(b,p(d),p(d2),mix(c,ivory,l%2?.36:.14));branch(p(d),p(d2),.004,c);
   }
  }else if(id==='XR'){
   const u=frame(b,v,s);
   radiant(m,()=>{for(let k=0;k<5;k++)m.tri(u.rad(k*T/5,.144),u.rad((k+.5)*T/5,.052),u.rad((k-.5)*T/5,.052),c);gem(m,b,v,.066*s,.061*s,ivory)});
  }else if(id==='XS'){
   gem(m,b,v,s*.097,s*.219,mix(c,ivory,.24),5,true);
   radiant(m,()=>gem(m,plus(b,v,.18*s),v,s*.034,s*.065,c));
  }else if(id==='XT'){
   leaf(m,q,b,s*.095,mix(c,[0,62,58],.57),f.z,[0,1,.76,.38,0]);
   radiant(m,()=>gem(m,b,v,.052*s,.111*s,c,5,true));
  }else{
   leaf(m,q,plus(b,v,.111*s),s*.032,[53,131,86],f.z);
   radiant(m,()=>gem(m,plus(b,f.z,.031*s),v,s*.043,s*.061,c,6,true),1.61);
  }
 }
}
function study(id,hex=plants[id].palette[0][1]){
 const m=new Mesh(hash(id)),sp=plants[id],c=col(hex);
 if(sp.green)frond(m,id,c,O,[.09,1,0],1,0);
 else botanical(m,id,frame(O,wideSprays.includes(id)?[0,1,.109]:[0,1,.861],sp.r,.08),c);
 return m.finish();
}
