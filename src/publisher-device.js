// Private to this studio origin. A non-exportable key prevents plain-text
// backups. Scripts running on this origin can still use it. Opt-in only.
const publisher=(()=>{
 const scope='anthos:publish:'+location.pathname;
 let session=null,epoch=0,dbPromise,channel,active=false;
 try{channel=new BroadcastChannel(scope);channel.onmessage=()=>{epoch++;session=null;active=false;showConnection('Connection changed in another tab. Reload to reconnect.')}}catch{}
 function database(){
  if(!globalThis.indexedDB||!globalThis.crypto?.subtle||!isSecureContext)throw Error('Remember requires secure browser storage.');
  return dbPromise??=new Promise((ok,no)=>{
   const open=indexedDB.open('anthos-publisher-v1',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('vault');
   open.onsuccess=()=>ok(open.result);open.onerror=()=>no(Error('Device storage unavailable.'));
  });
 }
 async function vault(action,data){
  const db=await database();
  return new Promise((ok,no)=>{
   const tx=db.transaction('vault',action==='get'?'readonly':'readwrite'),s=tx.objectStore('vault');
   const req=action==='put'?s.put(data,scope):s[action](scope);
   tx.oncomplete=()=>ok(req.result);
   tx.onabort=tx.onerror=()=>no(Error('Could not access the device key.'));
  });
 }
 async function read(){
  const value=await vault('get');if(!value)return null;
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:value.iv,additionalData:asBytes(scope)},value.key,value.payload);
  return JSON.parse(new TextDecoder().decode(data));
 }
 async function storeSession(s){
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const payload=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:asBytes(scope)},key,asBytes(JSON.stringify(s)));
  await vault('put',{key,iv,payload});
  if((await read())?.id!==s.id)throw Error('Storage check failed.');
 }
 function showConnection(status){
  if($('connection'))$('connection').textContent=status||(!session?'Disconnected':session.login+' · '+(session.remember?'Remembered on this device':'This tab only'));
  if($('disconnect'))$('disconnect').hidden=!session&&!local('vault',false);
  if($('verify'))$('verify').hidden=!session;
  if($('applyGit'))$('applyGit').textContent=session?'Verify and replace':'Verify and connect';
  if($('token'))$('token').placeholder=session?'Replacement token':'Paste a fine-grained token';
 }
 function reset(){
  if($('config'))setupPublishing();
 }
 const startup=(async()=>{
  const order=epoch;
  try{
   if(!local('vault',false))return;
   const saved=await read();
   if(saved?.remember&&epoch===order){
    destination=repository(saved.dest);session=saved;reset();
   }
  }catch{showConnection('Could not unlock this browser. Reconnect or disconnect.')}
 })();
 async function verify(s){
  const options={headers:{Authorization:'Bearer '+s.token,Accept:'application/vnd.github+json'}};
  const {owner,repo,branch}=repository(s.dest);
  const path='https://api.github.com/repos/'+owner+'/'+repo;
  const [who,project,head]=await Promise.all([api('https://api.github.com/user',options),api(path,options),api(path+'/branches/'+encodeURIComponent(branch),options)]);
  if(!who.login||!head.commit?.sha||head.name!==branch||project.full_name?.toLowerCase()!==(owner+'/'+repo).toLowerCase()||project.private!==false||project.archived||project.permissions?.push===false)throw Error('Check write access, public repository and branch.');
  s.login=who.login;
 }
 const relayURL=async()=>{
  // Only the host can choose the relay. Never accept an address from a link.
  if(location.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Open the hosted studio to sign in.');
  const config=await api(new URL('./publisher.json',location.href).href);
  const u=new URL(config.bridge);
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error('Invalid sign-in configuration.');
  return u.href;
 };
 async function relay(url,body){
  return api(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 }
 function appAuth(response,bridge){
  if(typeof response.access_token!=='string'||!response.access_token.startsWith('ghu_'))throw Error('Sign-in failed. Try again.');
  return {token:response.access_token,bridge,refresh:response.refresh_token||'',expires:response.expires_in?Date.now()+1000*response.expires_in:0};
 }
 async function authorize(order){
  let bridge;try{bridge=await relayURL()}catch{throw Error('The host must enable GitHub App sign-in. See the publisher guide.')}
  const device=await relay(bridge,{op:'start'});
  if(!device.device_code||!device.user_code)throw Error('Could not start GitHub sign-in.');
  if(epoch!==order)throw Error('Cancelled.');
  const host=$('authCode');host.replaceChildren();
  node('p',host,'','Enter your one-time code on GitHub. Return here after authorizing.');
  node('code',host,'',device.user_code);
  const link=node('a',host,'wide','Open GitHub');link.href='https://github.com/login/device';link.target='_blank';link.rel='noopener noreferrer';
  btn(host,'text','Cancel',()=>{epoch++;host.replaceChildren();active=false;reset()});
  const until=Date.now()+min(900,device.expires_in||900)*1000;
  let delay=max(5,device.interval||5);
  while(Date.now()<until){
   await new Promise(done=>setTimeout(done,1000*delay));
   if(epoch!==order)throw Error('Cancelled.');
   if(document.hidden)continue;
   const data=await relay(bridge,{op:'poll',code:device.device_code});
   if(data.error==='authorization_pending')continue;
   if(data.error==='slow_down'){delay+=5;continue}
   return appAuth(data,bridge);
  }
  throw Error('One-time code expired. Start again.');
 }
 async function current(){
  await startup;
  let s=session;
  if(!s)throw Error('Connect under Settings → GitHub publishing.');
  if(s.expires&&s.expires<=Date.now()+90000){
   const update=async()=>{
    const turn=epoch;
    if(s.remember){
     const saved=await read();if(!saved||saved.id!==s.id)throw Error('Reconnect this browser.');
     s=saved;
    }
    if(s.expires<=Date.now()+90000){
     if(!s.refresh||s.bridge!==await relayURL())throw Error('Reconnect to GitHub.');
     const auth=appAuth(await relay(s.bridge,{op:'renew',refresh:s.refresh}),s.bridge);
     if(turn!==epoch)throw Error('Connection changed.');
     s={...s,...auth};
     if(s.remember)await storeSession(s);
    }
    if(turn===epoch)session=s;
   };
   if(navigator.locks)await navigator.locks.request(scope,update);else await update();
  }
  if(!session||session.id!==s.id||JSON.stringify(s.dest)!==JSON.stringify(destination))throw Error('Reconnect to the selected repository.');
  return s;
 }
 async function connect(dest,token,remember,app=false){
  if(active)return;
  active=true;const order=++epoch;
  showConnection(app?'Starting GitHub sign-in…':'Checking GitHub…');
  try{
   if(!app&&!/^github_pat_[a-zA-Z0-9_]{12,}$/.test(token))throw Error('Use a fine-grained personal token, scoped to this data repository.');
   const creds=app?await authorize(order):{token};
   const s={...creds,id:uniqueID(),remember,dest:repository(dest)};
   await verify(s);
   if(order!==epoch)return;
   if(remember){
    try{
     if(!persist('vault',true))throw Error();
     await storeSession(s);
    }catch{
     await vault('delete').catch(()=>{});persist('vault',false);s.remember=false;
    }
   }else if(local('vault',false)){await vault('delete');persist('vault',false)}
   if(order!==epoch){if(s.remember&&(await read())?.id===s.id)await vault('delete');return}
   session=s;destination=s.dest;persist('destination',destination);channel?.postMessage('changed');
   reset();showConnection(s.login+' · '+(s.remember?'Remembered here':remember?'Storage unavailable, this tab only':'This tab only')+'. Repository and branch verified. Write access is confirmed on publish.');
  }catch(e){if(order===epoch){showConnection(e.message);$('authCode')?.replaceChildren()}}
  finally{if(order===epoch)active=false}
 }
 async function disconnect(){
  epoch++;session=null;active=false;channel?.postMessage('changed');reset();
  try{
   if(local('vault',false))await vault('delete');
   persist('vault',false);showConnection('Disconnected. Revoke access on GitHub to invalidate the credential.');
   if($('disconnect'))$('disconnect').hidden=true;
  }catch{showConnection('Tab disconnected. Clear site data to remove the saved key. Back up your album first.')}
 }
 async function check(){
  try{
   const s=await current();await verify(s);
   showConnection(s.login+' · Repository and branch verified. Write access is confirmed on publish.');
  }catch(e){showConnection(e.message)}
 }
 return {connect,disconnect,current,check,showConnection,ready:startup,remembered:()=>!!session?.remember,hasSecret:text=>!!session&&[session.token,session.refresh].some(t=>t&&text.includes(t))};
})();
function setupPublishing(){
 const panel=$('config');panel.replaceChildren();
 node('p',panel,'notice','Only published bouquets go to GitHub. Use a dedicated public repository.');
 const status=node('p',panel);status.id='connection';status.setAttribute('role','status');
 const controls={};
 for(const [k,title] of [['owner','GitHub owner'],['repo','Data repository'],['branch','Branch']]){
  controls[k]=textField(panel,title,destination[k],128);
  controls[k].autocorrect='off';controls[k].autocapitalize='off';controls[k].spellcheck=false;
 }
 const remember=toggle(panel,'Remember this device',publisher.remembered(),()=>{});remember.id='remember';
 node('p',panel,'','Use only on a trusted personal device. Encrypted credentials are available to this site and scripts on its origin. Site data can be cleared by the browser.');
 const token=field(panel,'Personal token','input','password');
 token.autocomplete='new-password';token.parentElement.classList.add('stack');token.id='token';token.spellcheck=false;
 const run=app=>{
  const value=token.value.trim();token.value='';
  try{const dest=repository(Object.fromEntries(Object.entries(controls).map(([k,el])=>[k,el.value.trim()])));
   if(value&&Object.values(dest).some(txt=>txt.includes(value)))throw Error('Check repository details.');
   publisher.connect(dest,value,remember.checked,app);
  }catch(e){publisher.showConnection(e.message)}
 };
 btn(panel,'wide primary','Verify and connect',()=>run(false)).id='applyGit';
 node('p',panel,'','Owner setup uses a fine-grained token with Contents read and write access to this repository only. For a separate collaborator account, use GitHub App sign-in on a configured host.');
 btn(panel,'wide','Sign in with GitHub App',()=>run(true)).id='appLogin';
 node('div',panel).id='authCode';
 btn(panel,'wide','Check connection',publisher.check).id='verify';
 btn(panel,'wide','Disconnect',publisher.disconnect).id='disconnect';
 btn(panel,'wide','Copy publisher setup link',()=>{
  try{const url=baseURL();url.hash='publisher';copyText(url.href)}catch{toast('Open the V1.0 website to copy a setup link.')}
 });
 node('small',panel,'','The link opens these settings. Each person must have their own GitHub access.');
 publisher.showConnection();
}
