// Build the handbook images entirely from the release catalogue.
const fs=require('node:fs'),{bundle,core}=require('../build.cjs'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path');
fs.mkdirSync('proof',{recursive:true});
const register=Function(bundle(core)+';return {plants,sheets,ribbons,titles}')();
fs.writeFileSync('proof/register.json',JSON.stringify(register));
(async()=>{const browser=await require('../tests/browser.cjs')();try{
 const p=await browser.newPage({viewport:{width:1440,height:890},reducedMotion:'reduce'});
 await p.goto(pathToFileURL(resolve('dist/index.html')).href);
 await p.click('#types button:text("Templates")');await p.click('#tiles [data-starter="0"]');await p.waitForTimeout(400);
 await p.screenshot({path:'proof/studio.jpg',quality:94});
 await p.setViewportSize({width:390,height:844});await p.click('#showComposition');await p.click('.pieceName');
 await p.waitForTimeout(200);await p.screenshot({path:'proof/inspector.jpg',quality:93});
 await p.goto('about:blank');await p.setViewportSize({width:960,height:1200});
 await p.setContent('<style>body{margin:0;background:radial-gradient(ellipse,#302637,#12111d 65%,#100f19)}</style><canvas width="960" height="1200"></canvas>');
 await p.addScriptTag({content:bundle(core.concat('renderer'))});
 await p.evaluate(()=>{window.viewer=renderer(document.querySelector('canvas'))});
 for(let i=0;i<6;i++){
  await p.evaluate(i=>{const d=collection(i);viewer.light(lightFor(d));viewer.upload(designMesh(d));viewer.draw(i===0?1.27:0,.56,1,2,1,.958)},i);
  await p.screenshot({path:'proof/study'+i+'.jpg',quality:94});
 }
}finally{await browser.close()}})();
