// Credentials live only in this page's closure. No recipient path can publish.
const dataDefault={owner:'dumfuu',repo:'ANTHOS-Bouquets',branch:'main'};
let destination={...dataDefault,...local('destination',{})},hosted=local('host',''),secret='',publishing=false;
let published=local('published',[]);
if(!Array.isArray(published))published=[];
function repository(v){
 if(!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(v.owner)||!/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,99}$/.test(v.repo)||!/^[-a-zA-Z0-9_][a-zA-Z0-9._\/-]{0,127}$/.test(v.branch)||v.branch.includes('..')||v.branch.includes('//')||v.branch.endsWith('/')||/^anthos(?:\.git)?$/i.test(v.repo))
  throw Error('Choose a separate bouquet data repository and a valid branch.');
 return {owner:v.owner,repo:v.repo,branch:v.branch};
}
function baseURL(){
 const u=new URL(hosted||location.href);
 if(!['https:','http:'].includes(u.protocol)||u.username||u.password||(hosted&&u.protocol!=='https:'))throw Error('Enter the HTTPS address of a V1.0 site.');
 u.search=u.hash='';return u;
}
function setupPublishing(){
 const panel=$('config');panel.replaceChildren();
 node('p',panel,'','Use a fine-grained token with Contents read and write access limited to a dedicated public repository. Keep it separate from the application.');
 const controls={};
 for(const [k,title] of [['owner','GitHub owner'],['repo','Data repository'],['branch','Branch']]){
  controls[k]=textField(panel,title,destination[k],128);
  controls[k].autocorrect='off';controls[k].autocapitalize='off';controls[k].spellcheck=false;
 }
 const token=field(panel,'Token for this tab','input','password');token.autocomplete='new-password';token.parentElement.classList.add('stack');
 token.id='token';token.placeholder=secret?'Token active · leave blank to keep':'Paste a restricted token';
 const save=btn(panel,'wide','Apply settings',()=>{
  try{
   const next=repository(Object.fromEntries(Object.entries(controls).map(([k,el])=>[k,el.value.trim()])));
   if(token.value&&Object.values(next).some(s=>s.includes(token.value.trim())))throw Error('Check the repository details.');
   if(next.owner!==destination.owner||next.repo!==destination.repo)secret='';
   if(token.value)secret=token.value.trim();
   token.value='';destination=next;persist('destination',destination);setupPublishing();toast('Publishing settings applied');
  }catch(e){toast(e.message)}
 });save.id='applyGit';
 btn(panel,'wide','Forget token',()=>{secret='';token.value='';setupPublishing();toast('Token cleared')});
 node('small',panel,'','The token stays in memory until you clear it or reload. Only repository settings are saved.');
}
const validID=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{16}$/.test(id);
function endpoint(dest,id){
 const {owner,repo}=repository(dest);
 if(!validID(id))throw Error('Invalid design identifier.');
 return 'https://api.github.com/repos/'+owner+'/'+repo+'/contents/bouquets/'+id+'.json';
}
function shortLink(r){
 const url=baseURL();url.searchParams.set(r.gift?'g':'b',r.id);
 if(r.dest.owner!==dataDefault.owner||r.dest.repo!==dataDefault.repo)url.searchParams.set('r',r.dest.owner+'/'+r.dest.repo);
 if(r.dest.branch!=='main')url.searchParams.set('ref',r.dest.branch);
 return url.href;
}
const readOpts={cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'};
async function api(url,init={}){
 const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),20000);
 try{
  const r=await fetch(url,{...readOpts,...init,signal:ctl.signal});
  if(!r.ok)throw Error(({401:'Check your token.',403:'Permission or rate limit reached.',404:'Check the public repository, branch or link.',409:'Revision conflict. Check before updating.',422:'GitHub rejected the change. Try publishing a copy.'})[r.status]||'GitHub request failed.');
  if(+(r.headers.get('content-length')||0)>380000)throw Error('Oversized response.');
  const text=await r.text();if(text.length>380000)throw Error('Oversized response.');
  return JSON.parse(text);
 }catch(e){throw Error(e.name==='Error'?e.message:'Could not reach GitHub. Use the self-contained link instead.')}
 finally{clearTimeout(timeout)}
}
async function publicRecord(dest,id){
 const data=await api(endpoint(dest,id)+'?ref='+encodeURIComponent(dest.branch));
 if(data.type!=='file'||data.encoding!=='base64'||data.size>maxDesign+512||typeof data.content!=='string'||data.content.length>148000||!/^([a-f0-9]{40})$/.test(data.sha))throw Error('Invalid published file.');
 const bytes=Uint8Array.from(atob(data.content),c=>c.charCodeAt(0));
 const obj=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 if(obj.anthos!==1||typeof obj.gift!=='boolean')throw Error('Unsupported publication.');
 return {design:checkDesign(obj.design),gift:obj.gift,sha:data.sha};
}
async function retrieve(u){
 const q=u.searchParams;if(!q.has('b')&&!q.has('g'))return;
 const gift=q.has('g'),id=q.get(gift?'g':'b'),r=q.get('r');
 const path=r?r.split('/'):[dataDefault.owner,dataDefault.repo];
 if(path.length!==2||!validID(id))throw Error('Invalid short link.');
 const dest=repository({owner:path[0],repo:path[1],branch:q.get('ref')||'main'});
 toast('Opening shared bouquet…');
 const record=await publicRecord(dest,id);if(record.gift!==gift)throw Error('Link type does not match the published design.');
 return record;
}
function updatePublicationPanel(){
 const list=$('publications');if(!list)return;
 list.replaceChildren();
 for(let r of published){
  if(!validID(r.id))continue;
  const info=node('details',list);
  node('summary',info,'',(r.gift?'Gift':'Bouquet')+' · '+r.id.slice(0,7)+' · '+new Date(r.date).toLocaleDateString());
  node('p',info,'',r.dest.owner+'/'+r.dest.repo+' · '+r.dest.branch);
  const ops=row(info,'pubRow');
  btn(ops,'chip','Copy link',()=>{try{copyText(shortLink(r))}catch(e){toast(e.message)}});
  btn(ops,'chip','Check revision',async()=>{
   try{
    const remote=await publicRecord(r.dest,r.id);
    toast(remote.sha!==r.sha?'A newer revision exists on GitHub.':JSON.stringify(remote.design)===JSON.stringify(design)?'Current design matches GitHub.':'Current design differs from GitHub.');
   }catch(e){toast(e.message)}
  });
  if(!r.gift)btn(ops,'chip','Update URL',()=>publish('update',r));
  btn(ops,'chip','Unpublish',()=>publish('remove',r));
 }
}
async function publish(action='create',prev=null){
 if(publishing)return;
 const result=$('publishedResult'),status=$('shareError');
 status.textContent='';result.replaceChildren();
 try{
  if(!secret)throw Error('Add a restricted token under Settings → GitHub publishing.');
  const dest=repository(destination);
  if(prev&&JSON.stringify(prev.dest)!==JSON.stringify(dest))throw Error('Switch to the original data repository in Settings.');
  const remove=action==='remove',update=action==='update';
  const gift=prev?prev.gift:shareAsGift;
  if(update&&gift)throw Error('Gifts are snapshots. Publish a new gift instead.');
  const id=prev?.id||uniqueID(),ref={id,gift,dest,date:Date.now()};
  const link=remove?'':shortLink(ref);
  if(prev&&!confirm(remove?'Remove this public file? Copies and Git history can remain.':'Replace the bouquet at this public URL?'))return;
  const body={branch:dest.branch,message:remove?'Remove published ANTHOS design':update?'Update ANTHOS design':'Publish ANTHOS '+(gift?'gift':'bouquet')};
  if(prev)body.sha=prev.sha;
  if(!remove){
   const content=JSON.stringify({anthos:1,gift,design:checkDesign(design)});
   if(content.includes(secret))throw Error('Remove the credential from the design before sharing.');
   body.content=toBase64(asBytes(content));
  }
  publishing=true;status.textContent='Waiting for GitHub…';
  const json=await api(endpoint(dest,id),{method:remove?'DELETE':'PUT',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+secret,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!json.commit?.sha||(!remove&&!/^[\da-f]{40}$/.test(json.content?.sha)))throw Error('Publication was not confirmed.');
  published=published.filter(r=>r.id!==id);
  if(!remove){
   published.unshift({...ref,sha:json.content.sha});
   const out=field(result,'Published link');out.readOnly=true;out.value=link;out.id='short';
   btn(result,'wide primary','Copy published link',()=>copyText(link));
  }
  status.textContent=persist('published',published)?(remove?'Unpublished.':'Published. Save the link before leaving.'):'GitHub succeeded. This browser could not save the record.';
  updatePublicationPanel();
 }catch(e){status.textContent=e.message}
 finally{publishing=false}
}
