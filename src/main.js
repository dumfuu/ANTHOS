function loadLocation(){
 let item,problem;
 try{item=unpack(location.hash)}catch(e){problem=e.message}
 if(item)present(item.spec,item.gift);
 else if(!live){live={code:'',note:''};$('code').value='';$('caption').hidden=true}
 if(problem){if(giving)toast(problem);else errorText(problem)}
}
function failure(text){$('failure').textContent=text;$('failure').hidden=false}
function resume(){
 pointers.clear();lastTick=0;resize();dirty=true;
 if(!document.hidden){cancelAnimationFrame(clock);clock=requestAnimationFrame(tick)}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;failure('Restoring the bouquet…')});
canvas.addEventListener('webglcontextrestored',()=>{
 try{
  gpu=renderer(canvas);if(live?.code)gpu.upload(closedBox?boxModel():bouquet(live));paused=false;
  $('failure').hidden=true;skip();resume();
 }catch{failure('Reopen the page to restore the 3D view.')}
});
try{
 gpu=renderer(canvas);installUI();installSettings();installCamera();installSharing();installGift();loadLocation();
 document.addEventListener('visibilitychange',resume);window.addEventListener('pageshow',resume);
 window.addEventListener('hashchange',()=>{hidePanel();loadLocation()});resume();
}catch(err){failure(err.message)}
