// Two isolated browser profiles and an offline GitHub simulator.
// All credential-shaped inputs are random per run.
const {randomBytes}=require('node:crypto'),assert=require('node:assert/strict');
const make=prefix=>[...prefix,randomBytes(16).toString('hex')].join('_');
const primary=make(['github','pat']),second=make(['ghu']),renewed=make(['ghu']),refresh=make(['ghr']),replacement=make(['github','pat']);
const base='https://studio.test/app/',bridge='https://sign-in.test/',repo='dumfuu/ANTHOS-Bouquets';
const html=require('node:fs').readFileSync(process.argv[2]||'dist/index.html');
(async()=>{const b=await require('./browser.cjs')();
 const written=[],errors=[];
 async function profile(){
  const p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(8000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',async route=>{
   const req=route.request(),url=req.url(),u=new URL(url);
   const reply=(body,status=200)=>route.fulfill({body:JSON.stringify(body),status,contentType:'application/json',headers:{'access-control-allow-origin':'*'}});
   if(url.startsWith(base+'publisher.json'))return reply({bridge});
   if(url.startsWith(base))return route.fulfill({body:html,contentType:'text/html; charset=utf-8'});
   for(const value of [primary,second,renewed,refresh,replacement])assert(!url.includes(value));
   if(url===bridge){
    const r=req.postDataJSON();assert(!req.headers().authorization);
    if(r.op==='start')return reply({device_code:randomBytes(20).toString('hex'),user_code:'DEMO-ONLY',interval:1,expires_in:90});
    if(r.op==='poll')return reply({access_token:second,refresh_token:refresh,expires_in:1});
    assert(r.op==='renew'&&r.refresh===refresh);
    return reply({access_token:renewed,refresh_token:make(['ghr']),expires_in:28800});
   }
   if(u.hostname!=='api.github.com')return route.abort();
   const key=req.headers().authorization?.split(' ')[1],login=key===primary?'owner':key===second||key===renewed?'friend':key===replacement?'updated':'';
   if(!login)return reply({},401);
   if(u.pathname==='/user')return reply({login});
   if(u.pathname.includes('/branches/'))return reply({name:'main',commit:{sha:'b'.repeat(40)}});
   if(req.method()==='PUT'){
    assert(u.pathname.startsWith('/repos/'+repo+'/contents/bouquets/'));
    assert(!Buffer.from(req.postDataJSON().content,'base64').toString().includes(key));
    written.push([login,url]);return reply({commit:{sha:'2'.repeat(40)},content:{sha:'b'.repeat(40)}},201);
   }
   return reply({full_name:repo,private:false,permissions:{push:true}});
  });
  await p.goto(base+'#publisher');await p.waitForSelector('#remember');return p;
 }
 const status=async(p,phrase)=>p.waitForFunction(s=>document.getElementById('connection')?.textContent.includes(s),phrase);
 const put=async p=>{await p.click('#close');await p.click('#types button:text("Templates")');await p.click('#tiles [data-starter="0"]');await p.click('#send');await p.click('#publish');await p.waitForSelector('#short')};
 const verifyStore=async(p)=>{
  const stored=await p.evaluate(async()=>{
   const db=await new Promise(resolve=>{const r=indexedDB.open('anthos-publisher-v1');r.onsuccess=()=>resolve(r.result)});
   const records=await new Promise(resolve=>{const r=db.transaction('vault').objectStore('vault').getAll();r.onsuccess=()=>resolve(r.result)});
   return {safe:records.every(r=>!r.key.extractable&&r.payload.byteLength>20),count:records.length,publicData:JSON.stringify(localStorage)};
  });
  for(const value of [primary,second,renewed,refresh,replacement])assert(!stored.publicData.includes(value));
  assert(stored.safe);return stored.count;
 };
 try{
  const owner=await profile(),friend=await profile();
  await owner.check('#remember');await owner.fill('#token',primary);await owner.click('#applyGit');await status(owner,'owner · Remembered');
  assert.equal(await verifyStore(owner),1);
  await owner.reload();await status(owner,'owner · Remembered');
  await friend.check('#remember');await friend.click('#appLogin');await friend.waitForSelector('#authCode code');
  await put(owner);await status(friend,'friend · Remembered');await friend.reload();await status(friend,'friend · Remembered');
  await put(friend);assert.equal(await verifyStore(friend),1);
  assert.equal(written[0][0],'owner');assert.equal(written[1][0],'friend');assert.notEqual(written[0][1],written[1][1]);
  await owner.goto(base+'#publisher');await owner.fill('#token',make(['github','pat']));await owner.click('#applyGit');await status(owner,'Check your token');
  await owner.reload();await status(owner,'owner · Remembered');
  await owner.fill('#token',replacement);await owner.click('#applyGit');await status(owner,'updated · Remembered');
  await owner.click('#disconnect');await status(owner,'Disconnected.');assert.equal(await verifyStore(owner),0);
  await owner.reload();await status(owner,'Disconnected');await friend.reload();await status(friend,'friend · Remembered');
  await friend.goto(base+'#publisher');await friend.click('#verify');await status(friend,'verified');
  assert.deepEqual(errors,[]);console.log('Two publishers, encrypted remember, sign-in, refresh, bad key, replacement, disconnect and isolation passed',b.version());
 }finally{await b.close()}
})();
