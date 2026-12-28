let navigation=0;
async function loadLocation(){
 const turn=++navigation;
 if(location.hash==='#publisher'){
  await publisher.ready;
  if(turn===navigation)publishSettings();
  return;
 }
 try{
  const old=unpack(location.hash),m=/^#(s|g)=([\w-]+)$/.exec(location.hash);
  let item=old?{design:migrate(old.spec),gift:old.gift}:m?{design:decodeDesign(m[2]),gift:m[1]==='g'}:null;
  if(!item&&typeof retrieve==='function')item=await retrieve(new URL(location.href));
  if(turn!==navigation||!item)return;
  past.length=future.length=0;
  if(item.gift)give(item.design);else loadDesign(item.design,false);
 }catch(e){toast(e.message)}
}
function failure(text){$('failure').textContent=text;$('failure').hidden=false}
function resume(){
 pointers.clear();lastTick=0;resize();dirty=true;
 if(!document.hidden){cancelAnimationFrame(clock);clock=requestAnimationFrame(tick)}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;failure('Restoring the bouquet.')});
canvas.addEventListener('webglcontextrestored',()=>{
 try{
  gpu=renderer(canvas);renderNow();paused=false;
  $('failure').hidden=true;skip();resume();
 }catch{failure('Reopen the page to restore the 3D view.')}
});
try{
 gpu=renderer(canvas);installUI();installSettings();installCamera();installStudio();installGift();installSharing();loadLocation();
 document.addEventListener('visibilitychange',resume);window.addEventListener('pageshow',resume);
 window.addEventListener('hashchange',()=>{hidePanel();loadLocation()});resume();
}catch(err){failure(err.message)}
