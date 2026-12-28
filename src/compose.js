function bouquet(spec){
 const plan=layout(spec);
 // Reserve by botanical complexity so large sprays rarely grow a second buffer.
 const estimate=plan.all.reduce((n,h)=>n+({AE:2710,AL:1800,AF:1440,AM:1420,AI:1670,AN:1100,AO:1200,XH:1510,AA:1340,AD:1530}[h.id]||820),1024);
 const m=new Mesh(spec.seed,3*estimate);
 for(let h of plan.all){
  m.r=random(h.key);
  const green=h.id[0]==='X',c=green?mul(h.c,.69):mix([26,130,80],[138,181,52],m.r(.02,.82));
  m.phase(O,m.r(0,.1),.31);
  stalk(m,h.bottom,h.bind,h.p,h.thick,c,h.leaves||0,h.a,h.id,plan.leafSize);
  if(green){
   m.phase(h.p,m.r(.32,.4),.255);
   foliage(m,h.id,h.c,h.p,h.dir,h.scale,h.spin);
  }else{
   const f=frame(h.p,h.dir,h.s,h.spin);
   m.phase(h.p,.37,.179);
   if(h.id!=='AF'&&h.id!=='AL'&&h.id!=='AT')calyx(m,f,c);
   m.phase(h.p,m.r(.42,.63),.318);
   blooms[h.id](m,f,h.c);
  }
 }
 m.r=random(spec.seed^45309);
 const paper=paperPlan(plan,spec);
 wrap(m,plan,spec,paper,false);
 accessories(m,plan,spec,paper);
 m.opaque=m.count;
 wrap(m,plan,spec,paper,true);
 return m.finish();
}
// Handbook plates and in-app index use the same mesh functions as full bouquets.
function specimen(id,v=1){
 const m=new Mesh(hash(id)),sp=flora[id],c=col(tones[sp.colors[v-1]]);
 if(!sp.green){
  const f=frame(O,['AF','AT','AR','AL','AH','AQ','AV'].includes(id)?[0,1,.113]:[0,1,.925],sp.r,.081);
  if(!['AF','AT','AL'].includes(id))calyx(m,f,grass);blooms[id](m,f,c);
 }else foliage(m,id,c,O,[.22,1,0],1,0);
 return m.finish();
}
