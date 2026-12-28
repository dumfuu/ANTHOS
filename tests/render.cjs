// Run with --thumbnails to refresh the offline specimen atlas.
const fs=require('node:fs'),{bundle,core}=require('../build.cjs');
(async()=>{const b=await require('./browser.cjs')();try{
 const p=await b.newPage({viewport:{width:1080,height:900}});
 await p.setContent('<style>body{margin:0;background:radial-gradient(ellipse,#282036,#0d0c13 78%);display:grid;grid-template-columns:repeat(3,1fr)} img{width:360px;height:450px}</style><canvas hidden width="152" height="152"></canvas>');
 await p.addScriptTag({content:bundle(core.concat('renderer'))});
 const r=await p.evaluate(save=>{
 const cv=document.querySelector('canvas'),gpu=renderer(cv),atlas={};
 if(save)for(let id of [...Object.keys(plants),...sheets.slice(1).map((_,i)=>'W'+(i+1)),...Object.keys(ribbons).map(x=>'T'+x)]){
  const hue=plants[id]?plants[id].palette[id==='AA'?1:0][1]:id[0]==='W'?['bc8253','af7889','98c4df','f3b6d1','e3a6a3','f4d7af','bf8b56','534682','edbc78','d6a6d9','ffeed9','94b2a3','ca94dd'][+id.slice(1)-1]:id==='TM'?'c59952':'edbd8a';
  const m=sampleAsset(id,hue);
  gpu.upload(m);gpu.draw(0,.397,1,2,1,.945);
  atlas[id]=cv.toDataURL('image/webp',.83);
  if(gpu.gl.getError())throw Error(id);
 }
 cv.width=720;cv.height=900;
 for(let j=0;j<6;j++){
  let d=collection(j);
  gpu.light(lightFor(d));gpu.upload(designMesh(d));gpu.draw(0,.567,1,2,1,.922);
  if(save){
   const tiny=document.createElement('canvas');tiny.width=272;tiny.height=340;tiny.getContext('2d').drawImage(cv,0,0,272,340);atlas['demo'+j]=tiny.toDataURL('image/webp',.87);
  }
  const a=document.createElement('img');a.src=cv.toDataURL();document.body.append(a);
  if(gpu.gl.getError())throw Error('Studio render '+j);
 }
 return atlas;
 },process.argv.includes('--thumbnails'));
 if(Object.keys(r).length)fs.writeFileSync('src/thumbs.json',JSON.stringify(r));
 await p.screenshot({path:'proof/collections.jpg',fullPage:true,quality:94});
}finally{await b.close()}})();
