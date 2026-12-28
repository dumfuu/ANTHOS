const {bundle,core}=require('../build.cjs'),assert=require('node:assert/strict');
(async()=>{const browser=await require('./browser.cjs')();try{
 const p=await browser.newPage();await p.setContent('<canvas width="440" height="520"></canvas>');
 await p.addScriptTag({content:bundle(core.concat('renderer'))});
 const q=await p.evaluate(()=>{
  const cv=document.querySelector('canvas'),gpu=renderer(cv),g=gpu.gl,d=collection(3),mesh=designMesh(d);
  const draw=()=>{
   gpu.upload(mesh);gpu.light({...lightFor(d),bloom:0});gpu.draw(0,.47,1,2,1,.89);
   const out=new Uint8Array(cv.width*cv.height*4);g.readPixels(0,0,cv.width,cv.height,g.RGBA,g.UNSIGNED_BYTE,out);return out;
  };
  const lit=draw();mesh.lamps=[];const dark=draw();let changed=0;
  for(let i=0;i<lit.length;i+=4)if(lit[i]>dark[i]+4)changed++;
  return [g.getError(),changed];
 });
 assert(q[0]===0&&q[1]>90);console.log(q[1],'pixels affected by local light with bloom disabled');
}finally{await browser.close()}})()
