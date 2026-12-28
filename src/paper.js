// Pleats share a narrow waist with the tie system. Layer zero sits inside.
function paperPlan(p,q){
 const count=q.wraps.length,waist=p.band+.052+count*.036;
 const flare=(p.reach*.708+.17*p.collar+.14)*(p.cascade?.89:1);
 const levels=q.wraps.map(({type,ink:key},i)=>{
  const n=[0,16,16,16,32,16,16,24,20][type],step=T/n;
  const radius=waist-.036*(count-i-1),jitter=type===4?.136:.058;
  const rng=random(q.seed^((i+1)*319));
  const tone=type===1?mix(ink(key),[177,124,69],.26):ink(key);
  const rim=sample(n-1,(_,k)=>{
   let a=step*(k+.27*i)+.23*i+(type===5?.08:0),fold=k%2?1:.904;
   let peaks=type===5?[.88,1.1,1.21,.874][k%4]:type===4?rng(.81,1.19):1+.126*sin(a*3+i)+.061*cos(a*5-i);
   const edge=p.height*(.587-.071*i+.03*(count-1))*(peaks+rng(-jitter,jitter))*(1-(p.cascade?.3:.122)*sin(a));
   const bottom=-p.lower*(.59+.076*i+.042*cos(3*a+i));
   const span=flare*fold*(1+.069*i),tip=span*(1.04+jitter*sin(5*a));
   return [ring(a-.098,(radius+.143+.03*i)*fold,bottom),ring(a,radius,-.142),ring(a,radius,.132),
    ring(a+.103,lerp(radius,span,.53),lerp(.132,edge,.58)),ring(a+.142,tip,edge)];
  });
  return {n,type,tone,rim,i};
 });
 return {levels,waist,flare};
}
function wrap(m,p,q,plan,transparent){
 for(const {n,type,tone,rim,i} of plan.levels){
  if((type===3)!==transparent)continue;
  m.phase(O,.718+.052*i,.274);m.alpha=transparent?82:255;
  const print=mul(tone,.49),edgeTone=mix(tone,ivory,type===5?.54:.33);
  for(let k=0;k<n;k++){
   const a=rim[k],b=rim[(k+1)%n];
   for(let l=0;l<4;l++){
    const l0=a[l],r0=b[l],l1=a[l+1],r1=b[l+1];
    const v=(u,t)=>{
     let x=t<=u?plus(plus(l0,sub(r0,l0),u),sub(r1,r0),t):plus(plus(l0,sub(l1,l0),t),sub(r1,l1),u);
     return [x[0]*1.006,x[1],x[2]*1.006];
    };
    const stripe=(x,y,w,h,c)=>m.face(v(x,y),v(x+w,y),v(x+w,y+h),v(x,y+h),c);
    m.face(l0,r0,r1,l1,tone,(k%2?.915:1.017)*(l===0?.864:1));
    if(l===3){
     if(transparent)m.alpha=177;
     stripe(0,type===5?.82:.954,1,type===5?.18:.045,edgeTone);
     if(type===5){
      // Turn the paper back at each corner to show a second fold.
      const t=k%2?v(1,1):v(0,1);
      m.tri(v(0,.71),v(1,.71),t,edgeTone,.92);
     }
     if(transparent)m.alpha=82;
    }
    if(l<2&&l!==0)continue;
    if(type===6){
     for(let j=0;j<8;j++)stripe(.092,.08+j*.101,j%3?.811:.61,j===0?.058:.023,print);
    }else if(type===7){
     for(let j=0;j<8;j++)stripe(0,.039+j*.12,1,.019,mul(tone,.739));
     for(let j=0;j<4;j++)stripe(.048+j*.25,.01,.046,.98,mix(tone,ivory,.18));
    }else if(type===8){
     for(let j=0;j<2;j++){
      const x=j?.69:.3,y=j?.64:.28,c=mix(tone,ivory,.64);
      m.face(v(x,y-.144),v(x+.045,y),v(x,y+.144),v(x-.045,y),c);
      m.face(v(x-.17,y),v(x,y+.043),v(x+.17,y),v(x,y-.043),c);
     }
    }
   }
  }
 }
 m.alpha=255;
}
