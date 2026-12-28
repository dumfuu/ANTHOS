const $=id=>document.getElementById(id),canvas=$('canvas'),root=document.body;
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pref={legacy:false,auto:!motion,speed:.092,animate:!motion,quality:'auto',pixel:false,level:'1',twinkle:!motion};
try{
 const saved=JSON.parse(localStorage.getItem('anthos.1')||'{}');
 for(const key in pref)if(typeof pref[key]===typeof saved[key])pref[key]=saved[key];
}catch{}
let gpu,live,angle=0,pitch=.377,zoom=1,dirty=true,closedBox=false,giving=false,
    lastTick=0,birth=-9999,release=0,paused=false,scaleAuto=1,slow=0,clock=0;
function resize(){
 const bounds=canvas.getBoundingClientRect(),w=bounds.width,h=bounds.height;
 const dpr=min(devicePixelRatio||1,2),ratio=pref.pixel?1/[1,1.6,2.7,4.25][+pref.level]:
  min({auto:min(1.66,dpr)*scaleAuto,high:dpr,mid:min(dpr,1.15),low:.79}[pref.quality],sqrt(2800000/max(1,w*h)));
 const x=max(1,Math.round(w*ratio)),y=max(1,Math.round(h*ratio));
 if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}
 canvas.style.imageRendering=pref.pixel?'pixelated':'auto';dirty=true;
}
function configure(){
 for(let key in pref){
  const el=$(key);if(typeof pref[key]==='boolean')el.checked=pref[key];else el.value=pref[key];
 }
 legacyMode();
 $('speed').disabled=!pref.auto;$('level').disabled=!pref.pixel;$('sky').classList.toggle('lit',pref.twinkle);
 let b=$('pause');icon(b,pref.auto?'pause':'play');b.title=pref.auto?'Pause rotation':'Start rotation';b.setAttribute('aria-label',b.title);
 if(!pref.animate)skip();
 try{localStorage.setItem('anthos.1',JSON.stringify(pref))}catch{}
 resize();
}
function installSettings(){
 const rng=random(4091);
 for(let i=0;i<max(42,min(115,innerWidth*.078));i++){
  const s=document.createElement('i'),r=rng(.81,2.04);
  s.style.cssText='left:'+rng(0,100)+'%;top:'+rng(0,100)+'%;width:'+r+'px;height:'+r+'px;--rate:'+rng(2.8,6.7)+'s;--lag:'+rng(-9,0)+'s';
  if(i%11===0)s.style.boxShadow='0 0 6px 1px #ebba8557';
  $('sky').append(s);
 }
 for(const key in pref){
  const el=$(key);
  el.oninput=()=>{
   pref[key]=el.type==='checkbox'?el.checked:key==='speed'?+el.value:el.value;
   if(key==='quality'){scaleAuto=1;slow=0}
   configure();
  };
 }
 $('pause').onclick=()=>{pref.auto=!pref.auto;release=0;configure()};
 $('home').onclick=()=>{reset();hidePanel()};
 $('skip').onclick=skip;configure();
 window.addEventListener('resize',resize);
 if(window.ResizeObserver)new ResizeObserver(resize).observe($('stage'));
 const vp=window.visualViewport;
 if(vp){
  const fit=()=>{if(vp.scale>1.01)return;root.style.height=Math.round(vp.height)+'px';root.style.top=Math.round(vp.offsetTop)+'px';resize()};
  vp.addEventListener('resize',fit);vp.addEventListener('scroll',fit);fit();
 }
}
