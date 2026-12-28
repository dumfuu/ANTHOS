// Share data never becomes markup. Only an explicitly entered HTTPS base or the page itself is used.
function encodeLink(spec,gift,base){
 const u=new URL(base);u.hash=(gift?'gift=':'b=')+encodeURIComponent(spec.code).replace(/'/g,'%27');
 return u.href;
}
function unpack(fragment){
 const m=/^#(gift|b)=(.*)$/.exec(fragment);if(!m)return null;
 let raw;try{raw=decodeURIComponent(m[2])}catch{throw Error('This link is incomplete. Ask for the bouquet code.')}
 return {gift:m[1]==='gift',spec:parse(raw)};
}
async function copyText(value){
 try{await navigator.clipboard.writeText(value);toast('Copied');return}catch{}
 const a=document.createElement('textarea');a.value=value;a.readOnly=true;a.style.cssText='position:fixed;top:2px;left:2px;opacity:.01';
 root.append(a);a.focus();a.select();a.setSelectionRange(0,a.value.length);let ok=false;
 try{ok=document.execCommand('copy')}catch{}a.remove();
 if(ok)toast('Copied');else window.prompt('Select and copy this text',value);
}
const fromDisk=location.protocol==='file:';
function sharing(){
 const note=$('note').value.trim(),base=live.code.split('|')[0];
 $('left').textContent=[...note].length+' / 160';
 $('shareError').textContent='';$('url').value='';$('out').value='';
 $('copyLink').disabled=$('copyCode').disabled=$('preview').disabled=true;
 try{
  const spec=parse(base+(note?'|'+note:''));
  $('out').value=spec.code;$('copyCode').disabled=$('preview').disabled=false;
  let baseURL=location.href.split('#')[0];
  if(fromDisk){
   baseURL=$('host').value.trim();if(!baseURL)return spec;
   let u;try{u=new URL(baseURL)}catch{}
   if(!u||u.protocol!=='https:'||u.username||u.password){$('shareError').textContent='Use the full HTTPS address of your hosted app.';return spec}
  }
  $('url').value=encodeLink(spec,$('gift').checked,baseURL);$('copyLink').disabled=false;
  return spec;
 }catch(err){$('shareError').textContent=err.message}
}
function installSharing(){
 $('local').hidden=!fromDisk;
 for(let id of ['gift','host','note'])$(id).oninput=sharing;
 $('copyCode').onclick=()=>copyText($('out').value);
 $('copyLink').onclick=()=>copyText($('url').value);
 $('preview').onclick=()=>{let spec=sharing();if(spec){hidePanel();present(spec,true)}};
 for(let id of ['out','url'])$(id).onclick=()=>$(id).select();
}
