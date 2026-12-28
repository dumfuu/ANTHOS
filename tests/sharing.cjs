const assert=require('node:assert/strict'),{resolve}=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
const url=pathToFileURL(resolve(process.argv[2]||'dist/index.html')).href;
(async()=>{const b=await require('./browser.cjs')();try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 const shot=async n=>{await p.waitForTimeout(260);await p.screenshot({path:'proof/'+n+'.jpg',quality:92})};
 const click=s=>p.locator(s).first().click(),open=async hash=>{await p.goto('about:blank');await p.goto(url+hash);assert.equal(await p.textContent('#failure'),'')};
 await open('#b=2-AA2');assert.match(await p.textContent('#totals'),/^2 /);
 await open('#gift=2-AA2%7CHi');await click('#unwrap');assert.equal(await p.textContent('#piece'),'Hi');
 await click('#edit');await click('[data-pane=settings]');await click('#legacy');await click('#close');await p.fill('#code','2-AC1,3-AL2');await click('#generate');
 assert.match(await p.textContent('#totals'),/^5 /);
 await open('');await click('#showLibrary');await click('#types button:text("Templates")');await click('#tiles [data-starter="3"]');await click('#send');await click('#share button:text-is("Gift")');
 await p.fill('#recipient','Mira');await p.fill('#note','Love 🌼 | وردة <b>hello</b>');
 await click('#share input[type=checkbox]');await click('summary:text("Box & ribbon")');
 await p.selectOption('#share select >> nth=0','Constellation');await click('summary:text("Atmosphere")');
 await p.selectOption('#share select >> nth=1','Enchanted');await p.selectOption('#share select >> nth=2','Gradient');
 await p.selectOption('#share select >> nth=3','Fireflies');
 await click('summary:text("Gift lighting")');await click('#share input[type=checkbox] >> nth=1');
 await p.selectOption('#share select >> nth=5','Golden glow');await click('#preview');await shot('gift');
 await p.tap('#unwrap');await shot('reveal');assert.equal(await p.locator('#piece b').count(),0);
 await click('#edit');assert.match(await p.inputValue('#note'),/hello/);
 const link=await p.inputValue('#url');assert(link.startsWith('#g='));await open(link);await click('#unwrap');
 assert.match(await p.textContent('#piece'),/وردة/);await click('#edit');
 await click('#send');await click('#share button:text-is("Bouquet")');
 const plain=await p.inputValue('#url');await open(plain);assert(await p.isHidden('#unwrap'));assert.match(await p.textContent('#totals'),/^10 /);
 console.log('V0.1 entry, links, V1 gift customization, preview, reveal and long links passed');
 const file='proof/public.json';
 const api='https://api.github.com/repos/dumfuu/ANTHOS-Bouquets/contents/bouquets/';
 let record,writeCount=0,removeCount=0,readCount=0,fail=false;
 const token=['github','pat',require('node:crypto').randomBytes(16).toString('hex')].join('_');
 await p.route('https://api.github.com/**',route=>{
  const u=new URL(route.request().url());
  const data=u.pathname==='/user'?{login:'test-user'}:u.pathname.includes('/branches/')?{name:'main',commit:{sha:'a'.repeat(40)}}:{full_name:'dumfuu/ANTHOS-Bouquets',private:false,permissions:{push:true}};
  return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(data)});
 });
 await p.route(api+'**',async route=>{
  const r=route.request(),method=r.method();
  const respond=(status,body)=>route.fulfill({status,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(body)});
  if(method==='GET'){
   readCount++;assert(!r.headers().authorization);
   if(r.url().includes('AnthosNightDemo1')&&fs.existsSync(file))return respond(200,JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')));
   return respond(record?200:404,record||{});
  }
  assert.equal(r.headers().authorization,'Bearer '+token);
  const payload=r.postDataJSON();assert(!JSON.stringify(payload).includes(token));
  if(fail)return respond(403,{});
  if(method==='DELETE'){removeCount++;assert.equal(payload.sha,record.sha);return respond(200,{commit:{sha:'b'.repeat(40)}})}
  assert.equal(method,'PUT');if(writeCount===1)assert.equal(payload.sha,record.sha);
  writeCount++;
  record={type:'file',encoding:'base64',content:payload.content,size:Buffer.from(payload.content,'base64').length,sha:String(writeCount).repeat(40)};
  assert(!Buffer.from(record.content,'base64').toString().includes(token));
  return respond(201,{content:record,commit:{sha:'c'.repeat(40)}});
 });
 await click('[data-pane=settings]');await click('#github summary');await p.fill('#token',token);await click('#applyGit');await p.waitForFunction(()=>document.getElementById('connection').textContent.includes('verified'));await click('#close');
 await click('#send');await p.fill('#host','https://example.test/ANTHOS/');await click('#publish');await p.waitForSelector('#short');
 const short=await p.inputValue('#short');assert(!short.includes(token)&&short.includes('?b='));
 p.on('dialog',d=>d.accept());
 await click('#publications summary');await click('button:text("Update URL")');await p.waitForFunction(()=>document.querySelector('#short'));
 await click('#publications summary');await click('button:text("Unpublish")');await p.waitForFunction(()=>!document.querySelector('#publications summary'));
 fail=true;await click('#publish');await p.waitForFunction(()=>document.querySelector('#shareError').textContent.includes('limit'));
 assert.equal(await p.locator('#short').count(),0);
 assert(!JSON.stringify(await p.evaluate(()=>Object.entries(localStorage))).includes(token));
 await open(new URL(short).search);await p.waitForFunction(()=>document.querySelector('#totals').textContent.startsWith('10 '));
 assert.deepEqual([writeCount,removeCount,readCount],[2,1,1]);
 if(fs.existsSync(file)){
  await open('?g=AnthosNightDemo1&ref=v1-preview');await click('#unwrap');
  assert.match(await p.textContent('#piece'),/A little light/);console.log('Public fixture decoded and rendered');
 }
 assert.deepEqual(errors,[]);console.log('Mock publish, update, delete, 403, recipient read and credential separation passed');
}finally{await b.close()}})();
