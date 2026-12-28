const {bundle,core}=require('../build.cjs'),fs=require('fs');
(async()=>{const b=await require('./browser.cjs')();try{
 const p=await b.newPage({viewport:{width:1000,height:850}});
 await p.setContent('<style>body{margin:0;background:#100e19;display:grid;grid-template-columns:repeat(6,1fr);font:14px Georgia;color:wheat;text-align:center}img{display:block;width:161px;height:141px;margin:0 auto 4px}</style><canvas hidden width="320" height="280"></canvas>');
 await p.addScriptTag({content:bundle(core.concat('renderer'))});
 console.log(await p.evaluate(()=>{
 const c=document.querySelector('canvas'),g=renderer(c);
 for(let id of Object.keys(plants).filter(id=>!flora[id])){
  const m=study(id);g.upload(m);g.draw(0,.34,1,2,1,.9);
  const box=document.createElement('div'),a=new Image();a.src=c.toDataURL();box.append(a,plants[id].name);document.body.append(box);
 }
 return g.gl.getError();
 }));await p.screenshot({path:'proof/botany.jpg',fullPage:true});
}finally{await b.close()}})();
