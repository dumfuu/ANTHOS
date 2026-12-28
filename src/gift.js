let previewing=false,lifting=false,revealHandle=0;
function clearFragment(){
 navigation++;
 if(location.hash||location.search)try{
  const u=new URL(location.href);u.hash='';
  if(u.searchParams.has('b')||u.searchParams.has('g'))for(const k of ['b','g','ref','r'])u.searchParams.delete(k);
  history.replaceState(null,'',u.href);
 }catch{}
}
function atmosphere(g){
 const sky=$('sky'),box=$('particles');
 box.replaceChildren();root.style.background='';sky.hidden=false;
 if(!g)return;
 const bg=g.background||'463153';
 if(g.backdrop==='Dark')root.style.background='#07070d';
 else if(g.backdrop==='Gradient')root.style.background='radial-gradient(ellipse at 50% 30%,#'+bg+',#0a0812 84%)';
 else if(g.backdrop==='Custom')root.style.background='#'+bg;
 sky.hidden=g.backdrop&&g.backdrop!=='Starfield';
 if(!g.particles||g.particles==='None')return;
 const rng=random(design.seed+18);
 box.className=g.particles+' '+(motion?'Static':g.motion||'Twinkle');
 for(let i=0;i<39;i++){
  const a=node('i',box);
  a.style.cssText='top:'+rng(0,100)+'%;left:'+rng(1,99)+'%;--delay:'+rng(-8,0)+'s;--cycle:'+rng(3,8)+'s;--size:'+rng(2,5)+'px';
 }
}
function mode(){
 const g=design.gift;
 root.classList.toggle('giving',giving);$('nav').hidden=giving;
 $('unwrap').hidden=!closedBox;$('edit').hidden=!giving;
 $('edit').textContent=previewing?'Back to preview settings':'Open studio';
 $('canvas').tabIndex=closedBox?-1:0;
 $('caption').hidden=closedBox||!giving;
 const span=$('piece');span.replaceChildren();
 span.classList.toggle('letter',!!g.card);
 if(g.to)node('small',span,'',g.to);
 node('span',span,'',g.note||'For you');
 $('unwrap').firstElementChild.textContent=g.to?'For '+g.to+' · Tap to open':'Tap to open';
 updateTools();
}
function stopReveal(){
 cancelAnimationFrame(revealHandle);lifting=false;
 root.classList.remove('lifting','gradual','enchanted');
 gpu?.lift(0);
}
function give(d,preview=false){
 hidePanel();drawer('');stopReveal();previewing=preview;
 if(!preview)editing='';
 design=copy(validate(d));giving=closedBox=true;
 atmosphere(design.gift);mode();reset();renderNow();
}
function unveil(){
 if(!closedBox||lifting)return;
 const start=performance.now();lifting=true;root.classList.add('lifting');
 function frame(now){
  if(!lifting||!giving)return;
  const t=motion||!pref.animate?1:clamp((now-start)/714);
  gpu.lift(t*t);dirty=true;
  if(t<1){revealHandle=requestAnimationFrame(frame);return}
  stopReveal();closedBox=false;
  if(!motion&&pref.animate){
   if(design.gift.effect==='Gradual')root.classList.add('gradual');
   if(design.gift.effect==='Enchanted')root.classList.add('enchanted');
  }
  mode();reset();renderNow(true);
 }
 frame(start);
}
function installGift(){
 $('unwrap').onclick=unveil;
 $('edit').onclick=()=>{
  const restore=previewing;previewing=false;stopReveal();giving=closedBox=false;
  atmosphere(null);mode();switchEditor('Stems');reset();renderNow();clearFragment();
  if(restore)openPanel('share');
 };
}
