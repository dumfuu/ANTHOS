function caption(){
 const ex=examples.find(x=>x[1]===live.code||x[1]===live.code.split('|')[0]);
 $('piece').textContent=live.note||(giving?'For you':ex?ex[0]:live.entries.length===1?flora[live.entries[0].id].name:
   styles[live.style][0]+' · '+live.nf+(live.nf===1?' flower':' flowers'));
}
function mode(){
 root.classList.toggle('giving',giving);
 $('composer').hidden=$('under').hidden=$('nav').hidden=giving;
 $('unwrap').hidden=!closedBox;$('edit').hidden=!giving;
 $('controls').hidden=$('caption').hidden=closedBox;
 $('canvas').tabIndex=closedBox?-1:0;caption();resize();
}
function present(spec,gift=false,revealing=false){
 // Construct before switching the active code so invalid drafts leave the view intact.
 const mesh=gift&&!revealing?boxModel():bouquet(spec);
 gpu.upload(mesh);live=spec;giving=gift;closedBox=gift&&!revealing;
 $('code').value=live.code;$('code').scrollLeft=0;errorText('');
 mode();reset();skip();
 if(pref.animate&&!closedBox){birth=performance.now();$('skip').hidden=false}
}
function installGift(){
 $('unwrap').onclick=()=>{if(closedBox)present(live,true,true)};
 $('edit').onclick=()=>{
  if(closedBox)present(live);else{giving=false;mode()}
  clearFragment();
 };
}
function clearFragment(){
 if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
