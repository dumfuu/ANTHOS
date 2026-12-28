let album=local('album',[]),editing='',onlyLoved=false;
if(!Array.isArray(album))album=[];
function download(name,value){
 if(credentialLike(name)||credentialLike(JSON.stringify(value))){toast('Remove credentials before exporting.');return}
 const data=new Blob([JSON.stringify(value)],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(data),a=node('a',document.body);
 a.download=name.replace(/[^a-z0-9 _\-.]/gi,'_').slice(0,80)+'.anthos';a.href=url;a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function writeAlbum(next){
 if(!persist('album',next)){toast('Storage unavailable or full. Export a backup to keep your work.');return false}
 album=next;return true;
}
function photo(){
 renderNow();gpu.draw(angle,pitch,1,2,1,.94);
 const small=document.createElement('canvas'),k=224/max(canvas.width,canvas.height);
 small.width=max(1,Math.round(canvas.width*k));small.height=max(1,Math.round(canvas.height*k));
 small.getContext('2d').drawImage(canvas,0,0,small.width,small.height);dirty=true;
 return small.toDataURL('image/webp',.78);
}
function savePanel(){
 const panel=$('saveForm');panel.replaceChildren();
 const current=album.find(x=>x.uid===editing);
 const name=textField(panel,'Name',current?.name||assetName((design.groups[0]||design.wraps[0]||design.ties[0]).id),70);
 const desc=textField(panel,'Description',current?.description||'',280,null,true);
 const liked=toggle(panel,'Favourite',current?.liked,()=>{});
 function save(replace){
  if(credentialLike(name.value)||credentialLike(desc.value)){toast('Remove credentials before saving.');return}
  const now=Date.now(),entry={uid:replace?current.uid:uniqueID(),name:name.value.trim()||'Untitled bouquet',description:desc.value,liked:liked.checked,created:replace?current.created:now,edited:now,photo:photo(),design:copy(design)};
  if(!writeAlbum([entry,...album.filter(x=>x.uid!==entry.uid)]))return;
  editing=entry.uid;hidePanel();toast('Saved to My bouquets');
 }
 if(current)btn(panel,'wide primary','Update saved bouquet',()=>save(true));
 btn(panel,'wide'+(current?'':' primary'),current?'Save as a copy':'Save to catalogue',()=>save(false));
 btn(panel,'wide','Export design',()=>download(name.value||'bouquet',design));
 node('p',panel,'','Stored in this browser. Back up My bouquets before moving devices or clearing browser data.');
}
function readEntry(x){
 if(!x||!string(70)(x.name)||!string(280)(x.description)||!bool(x.liked)||!whole(0,8640000000000000)(x.created)||!whole(0,8640000000000000)(x.edited))throw Error('Invalid album metadata.');
 const img=typeof x.photo==='string'&&x.photo.length<=400000&&/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(x.photo)?x.photo:'';
 return {uid:uniqueID(),name:x.name,description:x.description,liked:x.liked,created:x.created,edited:x.edited,photo:img,design:checkDesign(x.design)};
}
async function importFile(file){
 if(!file)return;
 try{
  if(file.size>12582912)throw Error('File exceeds 12 MB.');
  const data=JSON.parse(await file.text());
  if(data?.anthosAlbum===1&&Array.isArray(data.items)){
   const items=data.items.map(readEntry);
   if(!Array.isArray(data.favourites)||data.favourites.some(id=>!allAssets.includes(id)))throw Error('Invalid favourites.');
   if(!writeAlbum(items.concat(album)))return;
   data.favourites.forEach(id=>assetFav.add(id));persist('favourites',[...assetFav]);drawTiles();
   onlyLoved=false;albumPanel();toast('Imported '+items.length+' bouquets');
  }else if(data?.anthosItem===1){
   const x=readEntry(data.item);if(writeAlbum([x,...album])){onlyLoved=false;albumPanel();toast('Bouquet imported')}
  }else{loadDesign(checkDesign(data));toast('Opened. Save to add it to My bouquets.')}
 }catch{toast('Could not open this file. Use an ANTHOS V1.0 design or backup.')}
}
function albumPanel(){
 const panel=$('album');panel.replaceChildren();
 const actions=row(panel);
 const file=node('input',actions);file.type='file';file.accept='.anthos,.json,application/json';file.hidden=true;
 file.onchange=()=>importFile(file.files[0]);
 btn(actions,'wide grow','Import',()=>file.click());
 btn(actions,'wide grow','Back up all',()=>download('ANTHOS-backup',{anthosAlbum:1,items:album,favourites:[...assetFav]}));
 const details=node('details',panel);node('summary',details,'','Open a self-contained link');
 const link=textField(details,'Link or fragment','',200500,null,true);
 btn(details,'wide','Open',()=>{
  try{
   const m=/#(s|g)=([\w-]+)$/.exec(link.value.trim());if(!m)throw Error();
   const d=checkDesign(decodeDesign(m[2]));if(m[1]==='g')give(d);else loadDesign(d);
  }catch{toast('Paste a complete V1.0 long link.')}
 });
 toggle(panel,'Favourites only',onlyLoved,v=>{onlyLoved=v;albumPanel()});
 const items=album.filter(x=>!onlyLoved||x.liked);
 if(!items.length)node('p',panel,'',onlyLoved?'No favourites yet.':'Save a design to start your album, or import a backup.');
 for(const entry of items){
  const card=node('article',panel,'saved'),top=row(card);
  const preview=btn(top,'albumArt','',()=>loadDesign(entry.design,true,entry.uid));
  const img=node('img',preview);img.alt='Edit '+entry.name;img.src=entry.photo||thumbs[entry.design.groups[0]?.id]||thumbs.AA;
  const info=node('div',top,'grow');node('h2',info,'',entry.name);node('small',info,'',new Date(entry.created).toLocaleDateString());
  if(entry.description)node('p',info,'',entry.description);
  tool(top,'heart',entry.liked?'Unfavourite':'Favourite',()=>{
   if(writeAlbum(album.map(x=>x===entry?{...x,liked:!x.liked}:x)))albumPanel();
  },entry.liked?'loved':'');
  const ops=row(card,'savedOps');
  btn(ops,'chip','Edit',()=>loadDesign(entry.design,true,entry.uid));
  btn(ops,'chip','Gift',()=>{loadDesign(entry.design,true,entry.uid);shareAsGift=true;openPanel('share')});
  btn(ops,'chip','Export',()=>download(entry.name,{anthosItem:1,item:entry}));
  tool(ops,'duplicate','Duplicate bouquet',()=>{
   const now=Date.now();
   if(writeAlbum([{...copy(entry),uid:uniqueID(),created:now,edited:now,name:(entry.name+' copy').slice(0,70)},...album]))albumPanel();
  });
  tool(ops,'trash','Delete bouquet',()=>{if(confirm('Delete “'+entry.name+'” from this browser?')&&writeAlbum(album.filter(x=>x!==entry)))albumPanel()});
 }
 node('p',panel,'','Full backups include favourites. Imports add copies and leave existing bouquets intact.');
}
