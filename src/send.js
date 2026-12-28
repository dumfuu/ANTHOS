let shareAsGift=false;
function publishSettings(){
 hidePanel();openPanel('settings');$('github').open=true;$('github').scrollIntoView({block:'start'});
}
function sharePanel(){
 const box=$('share');box.replaceChildren();
 const g=design.gift;
 const base=row(box,'shareTabs');
 tabs(base,['Bouquet','Gift'],shareAsGift?'Gift':'Bouquet',name=>{shareAsGift=name==='Gift';sharePanel()});
 const apply=(fn,el)=>{if(!change(fn,el,'gift')){sharePanel();return}refresh()};
 const linkBox=node('div',box);
 const refresh=()=>{
  const u=$('url');if(!u)return;
  let url='';const fragment='#'+(shareAsGift?'g':'s')+'='+encodeDesign(design);
  try{url=baseURL().href+fragment}catch{}
  u.value=url||fragment;
  $('copyLink').textContent=url?'Copy self-contained link':'Copy portable fragment';
  $('linkHint').textContent=url?(url.length>4000?'Long links can be cut off. Export a file if needed.':'Anyone with this link can read the design and any attached message.'):'Add your V1.0 site address for a clickable link. A fragment opens in My bouquets → Open a self-contained link.';
 };
 if(shareAsGift){
  const form=node('div',linkBox);
  textField(form,'For',g.to,66,(v,el)=>apply(()=>g.to=v,el)).id='recipient';
  textField(form,'Message',g.note,550,(v,el)=>apply(()=>g.note=v,el),true).id='note';
  toggle(form,'Greeting card',g.card,v=>apply(()=>g.card=v));
  btn(form,'wide primary','Preview gift',()=>give(design,true)).id='preview';
  const group=title=>{let d=node('details',form);node('summary',d,'',title);return d};
  const preset=(p,k,title,def)=>select(p,title,options[k],g[k]||def||options[k][0],v=>apply(()=>g[k]=v));
  const swatches=(p,k,title,fallback)=>paletteControl(p,title,pigments,g[k]||fallback,(v,el)=>apply(()=>g[k]=v,el));
  const wrapping=group('Box & ribbon');preset(wrapping,'box','Design');
  swatches(wrapping,'paper','Box','913046');swatches(wrapping,'silk','Ribbon','f7c276');
  const scene=group('Atmosphere & reveal');preset(scene,'effect','Reveal');
  preset(scene,'backdrop','Background');swatches(scene,'background','Custom or gradient','463153');
  preset(scene,'particles','Decoration');preset(scene,'motion','Animation','Twinkle');
  const lights=group('Gift lighting');
  function restore(){
   lights.querySelector('div')?.remove();const body=node('div',lights);
   toggle(body,'Override studio lighting',!!g.light,v=>{apply(()=>{if(v)g.light=copy(design.light);else delete g.light});restore()});
   if(g.light)luminosity(body,g.light,apply,restore);
  }
  restore();
 }else if(g.note||g.to){
  node('p',linkBox,'notice','This bouquet includes the gift message and recipient. Remove them in Gift before sharing if needed.');
 }
 if(design.legacy&&pref.legacy){
  btn(box,'wide','Copy V0.1 recipe',()=>copyText(design.legacy));
  if(design.legacy.includes('|'))node('small',box,'','The original V0.1 recipe includes its note.');
 }
 const baseSettings=node('details',box);node('summary',baseSettings,'','Hosted V1.0 address');
 baseSettings.open=fromDisk&&!hosted;
 const host=textField(baseSettings,'Website',hosted,1024,v=>{
  const value=v.trim();
  if(!value){hosted='';persist('host','');refresh();return}
  try{
   const u=new URL(value);
   if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||credentialLike(value)||publisher.hasSecret(value))throw Error();
   hosted=u.href;persist('host',hosted);host.setCustomValidity('');
  }catch{hosted='';host.setCustomValidity('Enter an HTTPS address without a query or fragment.')}
  refresh();
 });
 host.id='host';host.placeholder='https://example.org/ANTHOS/';host.spellcheck=false;host.autocapitalize='off';
 node('h3',box,'','Share without GitHub');
 const out=node('input',box);out.id='url';out.readOnly=true;out.setAttribute('aria-label','Self-contained link');out.onclick=()=>out.select();
 btn(box,'wide','Copy self-contained link',()=>copyText(out.value)).id='copyLink';
 node('p',box).id='linkHint';
 btn(box,'wide','Export .anthos',()=>download('ANTHOS-design',design));refresh();
 node('h3',box,'','Publish to GitHub');
 node('p',box,'notice','The design and message will be public in '+destination.owner+'/'+destination.repo+'. Anyone can read them. Git history can retain deleted files.');
 btn(box,'wide',shareAsGift?'Publish gift snapshot':'Publish a new copy',()=>publish()).id='publish';
 node('p',box).id='shareError';node('div',box).id='publishedResult';
 btn(box,'text','Publishing settings',publishSettings);
 node('div',box).id='publications';updatePublicationPanel();
}
function installSharing(){setupPublishing()}
