// Stress the same standalone release over HTTP, observing the real GL context.
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {bundle,core}=require('../build.cjs'),{collection,blank,encodeDesign,item,validate}=Function(bundle(core)+';return {collection,blank,encodeDesign,item,validate}')();
const html=fs.readFileSync(process.argv[2]||'dist/index.html');
const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)});
(async()=>{
 const b=await require('./browser.cjs')();
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 try{
 const p=await b.newPage({viewport:{width:1280,height:760},hasTouch:true});
 const errors=[];p.on('pageerror',e=>{console.log('Error',e.message);errors.push(e.message)});
 p.setDefaultTimeout(6500);
 const check=async()=>{
  assert.equal(await p.textContent('#failure'),'');
  const status=await p.evaluate(()=>{
   const g=document.querySelector('canvas').getContext('webgl');
   return g?[g.getError(),g.isContextLost()]:null;
  });
  assert.deepEqual(status,[0,false]);
 };
 await p.goto(url);await check();
 const d=collection(3);
 d.groups=[{...item('AE',undefined,19),n:100},{...item('XH',undefined,25),n:50}];
 for(let n of [3,5,10,11])d.wraps.push(item('W'+n,'dcbbce',n));
 for(let id of ['P','F','H'])d.ties.push(item('T'+id,'fbd7ae',32));
 const load=async design=>{await p.goto(url+'#s='+encodeDesign(validate(design)));await p.waitForTimeout(650)};
 await load(d);await p.waitForFunction(()=>document.querySelector('#totals').textContent.startsWith('100 /'));
 await p.waitForTimeout(1750);await check();
 await p.screenshot({path:'proof/max.jpg',quality:85});
 await p.click('#remix');await p.waitForTimeout(640);await check();
 await p.click('#back');await p.waitForTimeout(450);await check();
 await p.click('[data-pane=settings]');await p.click('#pixel');await p.selectOption('#level','3');await p.click('#close');
 assert.equal(await p.evaluate(()=>document.querySelector('canvas').style.imageRendering),'pixelated');
 await p.goto(url+'#gift=2-AC1%7CBloom');await p.waitForSelector('#unwrap');
 await p.tap('#unwrap');await p.waitForSelector('#caption');await p.waitForTimeout(1800);
 await check();assert.equal(await p.textContent('#piece'),'Bloom');
 await p.tap('#edit');
 for(const [width,height] of [[320,568],[375,667],[430,932],[844,390],[1024,768],[1280,720]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(90);
  const problems=await p.evaluate(()=>{
   const result=[];
   for(let id of ['#canvas','header','#library','#composition','#dock','#controls','#send']){
    const el=document.querySelector(id),r=el.getBoundingClientRect();
    if(r.width&& (r.x< -1||r.y< -1||r.right>innerWidth+1||r.bottom>innerHeight+1))result.push([id,r.x,r.y,r.right,r.bottom]);
   }return result;
  });assert.deepEqual(problems,[],width+'x'+height+' '+JSON.stringify(problems));
 }
 await check();assert.deepEqual(errors,[]);
 console.log('Local HTTP, 150 stems, 5 sheets, 5 accessories, touch gift animation, shuffle, undo, pixelation, responsive bounds passed',await b.version());
 }finally{await b.close();server.close()}
})()
