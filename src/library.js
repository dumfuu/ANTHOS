const speciesTabs=['Flowers','Foliage','Wrapping','Accessories','Templates'];
const allAssets=[...Object.keys(plants),...sheets.slice(1).map((_,i)=>'W'+(i+1)),...Object.keys(ribbons).map(x=>'T'+x)];
const usage=local('usage',{}),assetFav=new Set(local('favourites',[]));
let family=0,chosen='',choice='',amount=1;
const filters={sort:'Featured',form:'All',shape:'All',size:'All',colour:'All',fav:false};
const featured=['AA','AC','BA','AE','BD','BE','BB','BC','BF','AB','AH','AK','AG','AP','BG','BK'];
function familyOf(hex){
 const [r,g,b]=col(hex),hi=max(r,g,b),lo=min(r,g,b),d=hi-lo;
 if(hi<75)return 'Black';
 if(d<39)return 'White';
 const hue=((hi===r?(g-b)/d:hi===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360;
 if(hue<12||hue>338)return (g>114&&b>=g-19||hue>338&&b>117)?'Pink':'Red';
 if(hue<36)return 'Orange';if(hue<69)return 'Yellow';if(hue<173)return 'Green';if(hue<254)return 'Blue';if(hue<315)return 'Purple';return 'Pink';
}
function matchesFamily(id){return plants[id]?family===+plants[id].green:family===(id[0]==='W'?2:3)}
function favButton(el,id){
 return tool(el,'heart',assetFav.has(id)?'Remove favourite':'Add favourite',()=>{
  if(assetFav.has(id))assetFav.delete(id);else assetFav.add(id);
  persist('favourites',[...assetFav]);drawTiles();selection();
 },'fave'+(assetFav.has(id)?' loved':''));
}
function drawTiles(){
 const tiles=$('tiles'),query=$('find').value.toLowerCase().trim(),f=filters;
 if(speciesTabs[family]==='Templates'){
  tiles.replaceChildren();
  const grid=node('div',tiles,'templateGrid');
  ideas(grid,query);
  if(!grid.children.length)node('p',grid,'empty','No matching templates.');
  return;
 }
 const ids=allAssets.filter(id=>{
  if(!matchesFamily(id))return false;
  const p=plants[id];
  if(![id,assetName(id),p?.alias,...colorsFor(id).map(v=>v[0])].join(' ').toLowerCase().includes(query))return false;
  if(f.fav&&!assetFav.has(id))return false;
  if(p&&(['form','shape'].some(k=>f[k]!=='All'&&f[k]!==p[k])||f.size!=='All'&&f.size!==(p.r<.6?'Small':p.r<.98?'Medium':'Large')))return false;
  return f.colour==='All'||colorsFor(id).some(v=>familyOf(v[1])===f.colour);
 });
 const order=id=>featured.includes(id)?featured.indexOf(id):100+allAssets.indexOf(id);
 ids.sort((a,b)=>f.sort==='A to Z'?assetName(a).localeCompare(assetName(b)):f.sort==='Newest'?allAssets.indexOf(b)-allAssets.indexOf(a):f.sort==='Featured'?order(a)-order(b):(usage[b]?.[f.sort]||0)-(usage[a]?.[f.sort]||0));
 tiles.replaceChildren();
 for(let id of ids){
  const tile=node('div',tiles,'tile'+(chosen===id?' current':''));
  const el=btn(tile,'asset','',()=>pick(id));el.dataset.asset=id;
  thumb(el,id);node('span',el,'',assetName(id));favButton(tile,id);
 }
 if(!ids.length)node('p',tiles,'empty','No matches. Try clearing filters.');
 $('filter').classList.toggle('on',filters.fav||Object.values(filters).some(v=>typeof v==='string'&&!['All','Featured'].includes(v)));
}
function criteria(){
 const panel=$('criteria');panel.replaceChildren();
 const values=allAssets.filter(matchesFamily).map(id=>plants[id]);
 function add(k,name,vals){select(panel,name,vals,filters[k],v=>{filters[k]=v;drawTiles()})}
 add('sort','Sort',['Featured','A to Z','Recently used','Most used','Newest']);
 add('colour','Colour',['All','Red','Pink','Orange','Yellow','Green','Blue','Purple','White','Black']);
 if(family<2){
  add('size','Size',['All','Small','Medium','Large']);
  for(let k of ['shape','form'])add(k,k==='shape'?'Shape':'Growth',['All',...new Set(values.map(p=>p[k]))]);
 }
 toggle(panel,'Favourites',filters.fav,v=>{filters.fav=v;drawTiles()});
 btn(panel,'text','Clear filters',()=>{Object.assign(filters,{sort:'Featured',fav:false,form:'All',size:'All',colour:'All',shape:'All'});criteria();drawTiles()});
}
function openFamily(i){
 $('filter').hidden=speciesTabs[i]==='Templates';
 if($('filter').hidden)$('criteria').hidden=true;
 family=i;chosen='';$('find').value='';$('find').placeholder='Search '+speciesTabs[i].toLowerCase();
 filters.shape=filters.form=filters.size='All';
 tabs($('types'),speciesTabs,speciesTabs[i],v=>openFamily(speciesTabs.indexOf(v)));
 $('tiles').scrollTop=0;criteria();drawTiles();selection();
}
function pick(id){
 chosen=id;amount=1;choice=colorsFor(id)[0][1];$('criteria').hidden=true;
 drawTiles();selection();
}
function selection(){
 const panel=$('selection');panel.replaceChildren();panel.hidden=!chosen;
 if(!chosen)return;
 const id=chosen,top=row(panel,'selectHead');
 thumb(top,id);const meta=node('div',top,'grow');node('h2',meta,'',assetName(id));
 if(plants[id])node('small',meta,'',plants[id].shape+' · '+plants[id].form);
 tool(top,'close','Close selection',()=>{chosen='';selection();drawTiles()});
 paletteControl(panel,id==='TM'?'Frame':'Colour',colorsFor(id),choice,c=>choice=c);
 const bottom=row(panel,'addRow');
 if(plants[id])stepper(bottom,amount,v=>amount=v,plants[id].green?50:100);
 const add=btn(bottom,'primary grow','Add to bouquet',()=>{
  const key=assetType(id),a=item(id,choice);
  if(plants[id])a.n=amount;
  if(!change(()=>design[key].push(a),null,'structure'))return;
  usage[id]={'Recently used':Date.now(),'Most used':(usage[id]?.['Most used']||0)+1};
  persist('usage',usage);selectionKey=null;section='Stems';inspect();
  chosen='';drawTiles();selection();toast(assetName(id)+' added');
 });add.id='add';
}
function setupLibrary(){
 $('filter').onclick=()=>{$('criteria').hidden=!$('criteria').hidden;if(!$('criteria').hidden){chosen='';selection()}};
 $('find').oninput=()=>{chosen='';selection();drawTiles()};
 $('find').onfocus=()=>{if(chosen){chosen='';selection();drawTiles()}};
 openFamily(0);
}
