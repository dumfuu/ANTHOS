let lastGlow=0;
const pointers=new Map();
function reset(){
 angle=closedBox?-.39:(live&&live.code.split('|')[0]===examples[0][1]?3.98:0);pitch=closedBox?.292:angle===3.98?.534:design.legacy?.409:.544;zoom=1;
 release=performance.now()+900;dirty=true;
}
function skip(){birth=-9999;dirty=true;$('skip').hidden=true}
function zoomBy(d){zoom=clamp(zoom*d,.67,2.14);dirty=true}
function installCamera(){
 let lastTap=0,start=0,travel=0;
 const gap=()=>{const [a,b]=Array.from(pointers.values());return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{
  if(e.button>0||closedBox)return;
  if(document.activeElement===$('code'))$('code').blur();
  try{canvas.setPointerCapture(e.pointerId)}catch{}
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});travel=pointers.size>1?100:0;start=performance.now();
 };
 canvas.onpointermove=e=>{
  const p=pointers.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,old=pointers.size===2?gap():0;
  p.x=e.clientX;p.y=e.clientY;travel+=abs(dx)+abs(dy);
  if(pointers.size===1){
   angle+=dx*.0102;pitch=clamp(pitch+dy*.008,-.61,1.48);dirty=true;
  }else if(old>3)zoomBy(gap()/old);
 };
 const end=e=>{
  if(!pointers.delete(e.pointerId))return;
  const now=performance.now();
  if(e.type==='pointerup'&&travel<7&&now-start<285){
   if(now-lastTap<290)reset();lastTap=now;
  }
  release=now+1450;
 };
 canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=end;
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-e.deltaY*(e.deltaMode?.029:.0014)));release=performance.now()+1300},{passive:false});
 canvas.onkeydown=e=>{
  switch(e.key){
   case 'ArrowLeft':angle-=.16;break;case 'ArrowRight':angle+=.16;break;
   case 'ArrowUp':pitch=min(pitch+.12,1.48);break;case 'ArrowDown':pitch=max(pitch-.12,-.61);break;
   case '+':case '=':zoomBy(1.1);break;case '-':zoomBy(.91);break;case 'Home':reset();break;default:return;
  }e.preventDefault();dirty=true;release=performance.now()+1300;
 };
 $('reset').onclick=reset;
}
function tick(now){
 const elapsed=lastTick?now-lastTick:16,dt=min(50,elapsed)*.001;lastTick=now;
 if(!paused&&!document.hidden&&gpu){
  const t=(now-birth)/1440,active=t<1.325;
  const rotating=!pointers.size&&now>release&&!active&&pref.auto;
  if(closedBox){
   if(!motion){angle=-.38+.139*sin(now*.0009);dirty=true}
  }else if(rotating){angle=(angle+dt*pref.speed*clamp((now-release)/740))%T;dirty=true}
  if(!active&&!$('skip').hidden){$('skip').hidden=true;dirty=true}
  if(!motion&&gpu.data?.glows.some(a=>a.mode&&a.mode!=='Steady')&&now-lastGlow>40){dirty=true;lastGlow=now}
  if(dirty||active){
   gpu.draw(angle,pitch,zoom,active?max(.0001,t):2,pref.quality!=='low'&&scaleAuto>.58,closedBox?.555:.9);
   dirty=false;
   if(pref.quality==='auto'&&!pref.pixel&&elapsed<180&&!active){
    slow=clamp(slow+(elapsed>25?1:-.38),0,39);
    if(slow>=36&&scaleAuto>.53){scaleAuto*=.8;slow=0;resize()}
   }
  }
 }
 clock=requestAnimationFrame(tick);
}
