let design=blank(),dragTarget=null,renderFrame=0,renderTimer=0,previousMesh=0;
const past=[],future=[],compact=matchMedia('(max-width: 940px), (max-height: 540px)');
function hasDesign(){return !!(design.groups.length+design.wraps.length+design.ties.length)}
function legacyMode(){
 const enabled=!giving&&pref.legacy;
 $('composer').hidden=$('under').hidden=!enabled;
 $('codes').hidden=!pref.legacy;
}
function updateTools(){
 const empty=!hasDesign();
 $('welcome').hidden=!empty||giving;
 $('controls').hidden=empty||closedBox;
 $('remix').hidden=giving||!design.groups.length;
 $('history').hidden=giving;
 $('save').disabled=$('send').disabled=empty;
 $('back').disabled=!past.length;$('forward').disabled=!future.length;
 $('code').value=design.legacy||'';
 live={code:design.legacy||'',note:design.gift.note||''};
 if(!giving){
  $('caption').hidden=!live.note;
  $('piece').classList.remove('letter');$('piece').textContent=live.note;
 }
 totals();legacyMode();resize();
}
function renderNow(animate=false){
 clearTimeout(renderTimer);cancelAnimationFrame(renderFrame);
 renderTimer=renderFrame=0;
 if(closedBox)gpu.upload(boxModel(design.gift));
 else if(design.groups.length||design.ties.length||design.wraps.some(x=>!x.hidden))gpu.upload(designMesh(design));
 else gpu.clear();
 gpu.light(lightFor(design,giving));skip();
 if(animate&&pref.animate&&!closedBox){birth=performance.now();$('skip').hidden=false}
 previousMesh=performance.now();dirty=true;
}
function schedule(){
 if(renderTimer||renderFrame)return;
 const n=counts(design).reduce((a,b)=>a+b),delay=n<32?0:max(0,min(160,n)-performance.now()+previousMesh);
 renderTimer=setTimeout(()=>{renderTimer=0;renderFrame=requestAnimationFrame(()=>renderNow())},delay);
}
function push(snapshot){
 if(past.length>=100)past.shift();
 past.push(snapshot);future.length=0;
}
function change(fn,el=null,kind='shape'){
 const prev=copy(design);
 try{
  fn();
  if(kind!=='light'&&kind!=='gift')delete design.legacy;
  if(kind==='gift'&&design.legacy&&prev.gift.note!==design.gift.note)design.legacy=design.legacy.split('|')[0];
  validate(design);
 }catch(e){design=prev;toast(e.message);inspect();return false}
 if(!el||dragTarget!==el)push(prev);
 dragTarget=el;
 clearFragment();updateTools();
 if(kind==='light'){gpu.light(lightFor(design));dirty=true}
 else if(kind!=='gift'){
  if(kind==='structure'&&counts(prev).join()==='0,0'&&prev.wraps.length+prev.ties.length===0){
   reset();renderNow(true);
  }else schedule();
 }
 return true;
}
function historyStep(src,dest){
 if(!src.length||giving)return;
 editing="";dest.push(design);design=src.pop();dragTarget=null;clearFragment();
 const current=selectionKey;updateTools();switchEditor(section,current);renderNow();errorText('');
}
function loadDesign(d,record=true,uid=""){
 validate(d);if(record)push(copy(design));
 stopReveal();atmosphere(null);previewing=false;editing=uid;design=copy(d);giving=false;closedBox=false;
 if(record)clearFragment();
 mode();switchEditor('Stems');updateTools();reset();renderNow(true);
 drawer('');errorText('');hidePanel();
}
function remix(){if(design.groups.length){change(()=>shuffle(design));if(!selectionKey)inspect()}else toast('Add botanicals to shuffle.')}
function drawer(name){
 for(const id of ['composition','library'])$(id).classList.toggle('opened',compact.matches&&id===name);
 root.classList.toggle('expanded',compact.matches&&!!name);resize();
}
function focusView(){
 const open=root.classList.toggle('focus');
 if(open){
  drawer('');
  if(document.fullscreenEnabled&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});
 }else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 resize();
}
function ideas(){
 const box=$('ideas');box.replaceChildren();
 for(let i=0;i<titles.length;i++)starter(box,i);
 for(const [name,code] of examples){
  const item=btn(box,'wide',name,()=>generate(code));item.title=code;
 }
}
function starter(box,i){
 const b=btn(box,'starter','',()=>loadDesign(collection(i)));b.dataset.starter=i;
 thumb(b,'demo'+i);node('span',b,'',titles[i]);
}
function installStudio(){
 const crest=$('mark').parentNode.cloneNode(true);crest.firstElementChild.removeAttribute('id');$('crest').append(crest);
 for(let i of [0,3,4])starter($('starters'),i);
 $('browse').onclick=()=>openChooser(0);
 $('new').onclick=()=>{if(!hasDesign()||confirm('Start a new bouquet? You can undo this.'))loadDesign(blank())};
 $('codes').onclick=()=>openPanel('index');
 $('back').onclick=()=>historyStep(past,future);$('forward').onclick=()=>historyStep(future,past);
 $('remix').onclick=remix;$('full').onclick=focusView;
 $('plus').onclick=()=>zoomBy(1.19);$('minus').onclick=()=>zoomBy(1/1.19);
 $('save').onclick=()=>openPanel('saveForm');
 $('showLibrary').onclick=()=>drawer($('library').classList.contains('opened')?'':'library');
 $('showComposition').onclick=()=>drawer($('composition').classList.contains('opened')?'':'composition');
 document.querySelectorAll('.dismiss').forEach(el=>el.onclick=()=>drawer(''));
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)root.classList.remove('focus');resize()});
 document.addEventListener('change',()=>dragTarget=null);
 document.addEventListener('pointerup',()=>dragTarget=null);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){drawer('');if(root.classList.contains('focus'))focusView()}
  if(e.target.matches('input,textarea,select')||!$('panel').hidden)return;
  if(e.ctrlKey||e.metaKey){
   const key=e.key.toLowerCase();
   if(['z','y'].includes(key)){e.preventDefault();if(key==='y'||e.shiftKey)$('forward').click();else $('back').click()}
  }
 });
 compact.addEventListener?.('change',()=>drawer(''));
 setupLibrary();inspect();updateTools();
}
