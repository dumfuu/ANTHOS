function clearFragment(){
 navigation++;
 if(location.hash||location.search)try{history.replaceState(null,'',location.href.split(/[?#]/)[0])}catch{}
}
function mode(){
 root.classList.toggle('giving',giving);$('nav').hidden=giving;
 $('unwrap').hidden=!closedBox;$('edit').hidden=!giving;
 $('canvas').tabIndex=closedBox?-1:0;
 $('caption').hidden=closedBox||!giving;
 $('piece').textContent=design.gift.note||'For you';
 updateTools();
}
function give(d){
 hidePanel();drawer('');design=copy(validate(d));giving=closedBox=true;
 mode();reset();renderNow();
}
function installGift(){
 $('unwrap').onclick=()=>{if(closedBox){closedBox=false;mode();reset();renderNow(true)}};
 $('edit').onclick=()=>{giving=closedBox=false;mode();switchEditor('Stems');reset();renderNow();clearFragment()};
}
