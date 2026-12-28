// Each sheet is a continuous pleated shell with a separate lining and rolled rim.
function tailor(p,d){
 let waist=p.band+.026;
 const levels=d.wraps.filter(x=>!x.hidden).map((a,i,list)=>{
  const type=+a.id.slice(1),shape=a.shape||folds[0],rng=random(a.seed),v={};
  for(let k in layers)v[k]=a[k]??layers[k][2];
  const n=v.folds*2,soft=[0,.76,.71,.5,1,.58,.63,.64,.62,.51,.88,1,.67,.88][type];
  const strength=v.randomness*.01,turn=i*.631+.216+strength*rng(-.69,.69);
  const r=waist+=.031+.048*(1-v.tightness/100);
  const scale=shape==='Minimal'?.74:1;
  const width=(p.reach*.749+.233*p.collar+.164)*scale*v.width*.01*(1+.063*i);
  const high=p.height*(.712-.043*i+.019*(list.length-1))*v.height*.01*scale;
  const low=p.lower*(shape==='Full length'?1.145+.002*(v.coverage-76):v.coverage*.01);
  const rim=[];
  for(let k=0;k<n;k++){
   const angle=turn+T*k/n,peak=k%2,skew=sin(angle+.47);
   const tip=shape==='Korean folded'?(peak?.873:1.22):shape==='Ruffled'?1+.153*sin(3*angle)+(peak?.096:-.06):1;
   const organic=rng(-1,1)*strength;
   const amp=(v.asymmetry*.003+(shape==='Asymmetrical'?.311:0))*skew;
   const h=max(.23,high*(tip+amp+v.edge*.0038*(organic+.46*sin(5*angle))-.118*sin(angle)));
   const w=max(r+.033,width*(1+(peak?.119:-.203)*v.depth*.01*(.831+.41*soft)+.065*organic));
   const hem=r+.177+.05*i+.053*p.reach;
   rim.push([ring(angle-.064,hem*(1+(peak?.068:-.058)*v.depth*.01),-low*(1+.044*sin(3*angle))),
    ring(angle,r,-.149),ring(angle,r,.149),
    ring(angle+.071,lerp(r,w,.52-.095*soft),lerp(.149,h,.541)),
    ring(angle+.138,w,h)]);
  }
  return {i,rim,type,a,n};
 });
 return {levels,waist};
}
function material(m,finish){m.dur=finish==='Metallic'?.81:finish==='Satin'?.72:.267}
function drape(m,{i,rim,type,a,n},transparent){
 const alpha=({3:88,11:158,13:124})[type]||255;
 if((alpha<255)!==transparent)return;
 const outer=col(a.c),inside=col(a.inner||a.c);
 m.phase(O,.712+.034*i,.261);
 for(let j=0;j<n;j++){
  const b=rim[j],e=rim[(j+1)%n],rng=random(a.seed+93*j);
  for(let l=0;l<4;l++){
   const v=(u,t,d=1.004)=>{
    const pt=t<=u?plus(plus(b[l],sub(e[l],b[l]),u),sub(e[l+1],e[l]),t):plus(plus(b[l],sub(b[l+1],b[l]),t),sub(e[l+1],b[l+1]),u);
    return [pt[0]*d,pt[1],pt[2]*d];
   };
   const stripe=(u,t,w,h,c)=>m.face(v(u,t),v(u+w,t),v(u+w,t+h),v(u,t+h),c);
   const base=type===1?mix(outer,[198,144,72],.216):type===13?mix(outer,j%3?[112,207,244]:[255,164,207],.32):outer;
   const gain=(j%2?.93:1.046)*(l===0?.89:1);
   m.alpha=alpha;material(m,a.finish);m.face(b[l],e[l],e[l+1],b[l+1],base,gain);
   material(m,a.lining);m.alpha=alpha===255?255:Math.floor(alpha*.56);
   m.face(v(0,0,.99),v(1,0,.99),v(1,1,.99),v(0,1,.99),inside,gain);
   m.alpha=min(255,alpha+78);
   if(l===3){
    stripe(0,.964,1,.036,mix(inside,ivory,.31));
    if(type===5||a.shape==='Korean folded')m.tri(v(0,.727),v(1,.727),v(j%2,1),inside,.978);
    if(type===9||type===10)stripe(0,.914,1,.012,mix(inside,ivory,.56));
    m.face(b[4],e[4],v(1,1,.99),v(0,1,.99),inside);
   }
   material(m,a.finish);
   if(l===1)continue;
   if(type===6)for(let k=0;k<9;k++)stripe(.072,.062+k*.099,k%3?.812:.55,k===0?.047:.019,mul(base,.541));
   if(type===7||type===12){
    for(let k=0;k<9;k++)stripe(0,.032+k*.108,1,.019,mul(base,type===7?.711:.91));
    for(let k=0;k<5;k++)stripe(.04+k*.2,.013,.033,.974,mix(base,ivory,.211));
   }
   if(type===8)for(let k=0;k<2;k++){
    const x=.31+k*.38,y=.281+.39*k,c=mix(base,ivory,.741);
    m.face(v(x,y-.135),v(x+.038,y),v(x,y+.135),v(x-.038,y),c);
    m.face(v(x-.165,y),v(x,y+.04),v(x+.165,y),v(x,y-.04),c);
   }
   if(type===11)for(let k=0;k<9;k++){
    let u=rng(.17,.83),t=rng(.07,.87),z=rng(-.159,.159);
    m.tri(v(u,t),v(u+.021,t),v(u+z,t+.106),mix(base,ivory,.54));
   }
  }
 }
 m.alpha=255;m.dur=.26;
}
function dress(m,p,d){
 const {levels,waist}=tailor(p,d);
 for(let l of levels)drape(m,l,false);
 d.ties.forEach((a,i)=>{if(a.id!=='TO')adorn(m,p,a,i,waist,d.ties.length)});
 m.opaque=m.count;
 for(let l of levels)drape(m,l,true);
 d.ties.forEach((a,i)=>{if(a.id==='TO')adorn(m,p,a,i,waist,d.ties.length)});
}
