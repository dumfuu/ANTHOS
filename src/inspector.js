let section='Stems',selectionKey=null;
function stepper(parent,val,fn,limit){
 const group=row(parent,'stepper');
 const update=n=>{n=clamp(Math.round(n)||1,1,limit);if(n!==val&&fn(n)!==false)val=n;number.value=val};
 tool(group,'minus','Decrease quantity',()=>update(val-1));
 const number=node('input',group);number.type='number';number.min=1;number.max=limit;number.value=val;number.setAttribute('aria-label','Quantity');
 number.onchange=()=>update(+number.value);
 tool(group,'plus','Increase quantity',()=>update(val+1));return group;
}
function totals(){
 const [flowers,greens]=counts(design);
 $('totals').textContent=flowers+' / 100 flowers   ·   '+greens+' / 50 foliage';
 $('dockCount').textContent='Bouquet'+(flowers+greens?' ('+(flowers+greens)+')':'');
}
function switchEditor(s,key=null){
 section=s;selectionKey=key;inspect();$('editor').scrollTop=0;
}
const categoryName={groups:'Botanicals',wraps:'Wrapping',ties:'Accessories'};
function openChooser(i){
 $('criteria').hidden=true;openFamily(i);drawer('library');if(!compact.matches)$('find').focus();
}
function inspect(){
 const panel=$('editor');totals();
 tabs($('sections'),['Stems','Arrange','Light'],section,v=>switchEditor(v));
 const topScroll=panel.scrollTop;panel.replaceChildren();
 if(selectionKey){
  const [k,i]=selectionKey;if(!design[k][i])selectionKey=null;
 }
 if(section==='Stems'&&selectionKey)details(panel,...selectionKey);
 else if(section==='Arrange'){
  select(panel,'Style',Object.entries(styles).map(([k,v])=>[k,v[0]]),design.settings.style||'R',v=>change(()=>design.settings.style=v));
  sliders(panel,design.settings,arrangements);
  btn(panel,'wide','Shuffle bouquet',remix);
  btn(panel,'text','Reset arrangement',()=>{change(()=>design.settings={});inspect()});
 }else if(section==='Light'){
  luminosity(panel,design.light,(fn,el)=>change(fn,el,'light'),inspect);
  btn(panel,'wide','Reset lighting',()=>{change(()=>design.light={},null,'light');inspect()});
 }else{
  if(design.legacy)node('p',panel,'','Original V0.1 layout. Your first arrangement or material edit switches to V1.0. Undo restores it.');
  for(const key of ['groups','wraps','ties']){
   const arr=design[key],top=row(panel,'listTop');
   node('h3',top,'grow',categoryName[key]);
   if(key==='wraps'&&arr.length)tool(top,'shuffle','Shuffle all layers',()=>change(()=>shuffle(design,key)));
   tool(top,'new','Add '+categoryName[key].toLowerCase(),()=>openChooser(key==='groups'?0:key==='wraps'?2:3));
   if(!arr.length){
    const choices=key==='groups'?['Flowers','Foliage']:key==='wraps'?['Wrapping']:['Accessories'];
    const empty=row(panel,'addEmpty');
    for(let name of choices)btn(empty,'grow','+ '+name,()=>openChooser(speciesTabs.indexOf(name)));
   }
   arr.forEach((a,i)=>{
    const line=row(panel,'piece'+(a.hidden?' muted':''));
    const open=()=>switchEditor('Stems',[key,i]);
    const name=btn(line,'pieceName grow','',open);
    thumb(name,a.id);const text=node('span',name,'',assetName(a.id));const info=row(text);
    node('i',info,'dot').style.background='#'+a.c;
    node('small',info,'',key==='groups'?a.place||'Auto':key==='wraps'?a.hidden?'Hidden':a.shape:'Edit');
    if(key==='groups')stepper(line,a.n,n=>change(()=>a.n=n),plants[a.id].green?50:100);
    if(key==='wraps'){
     tool(line,'up','Move inward',()=>move(key,i,-1)).disabled=!i;
     tool(line,'down','Move outward',()=>move(key,i,1)).disabled=i===arr.length-1;
    }
    tool(line,'next','Edit '+assetName(a.id),open);
   });
   if(key==='wraps'&&arr.length>1)node('small',panel,'','Inside to outside, top to bottom');
  }
  btn(panel,'wide','Browse arrangements',()=>openPanel('ideas'));
 }
 panel.scrollTop=topScroll;
}
function move(key,i,offset){
 change(()=>{const a=design[key];a.splice(i+offset,0,a.splice(i,1)[0])});inspect();
}
function sliders(parent,o,defs,keys=Object.keys(defs),fallback={}){
 for(let k of keys){
  const label=k==='size'&&defs===arrangements?'Bloom size':k==='height'&&defs===arrangements?'Stem height':terms[k];
  const input=range(parent,label,defs[k],o[k]??fallback[k],(v,el)=>change(()=>o[k]=v,el));
  input.dataset.control=k;
 }
}
function details(panel,key,i){
 const a=design[key][i],botanical=key==='groups',sheet=key==='wraps',code=a.id[1];
 const back=btn(panel,'text return','All components',()=>switchEditor('Stems'));
 const arrow=node('i',back);icon(arrow,'prev');back.prepend(arrow);
 const header=row(panel,'selectHead');thumb(header,a.id);
 node('h2',header,'grow',assetName(a.id));
 const operations=row(panel,'ops');
 tool(operations,'duplicate','Duplicate',()=>{
  if(change(()=>design[key].splice(i+1,0,{...copy(a),seed:fresh()})))switchEditor('Stems',[key,i+1]);
 });
 if(key!=='ties')tool(operations,'shuffle',sheet?'Shuffle layer':'Shuffle group',()=>change(()=>shuffle(design,key,i)));
 tool(operations,'trash','Remove',()=>{change(()=>design[key].splice(i,1));switchEditor('Stems')});
 if(botanical)stepper(operations,a.n,n=>change(()=>a.n=n),plants[a.id].green?50:100);
 const color=(title,k,values,def)=>paletteControl(panel,title,values,a[k]||def,(v,el)=>change(()=>a[k]=v,el));
 const pickValue=(title,k,vals,def)=>select(panel,title,vals,a[k]??def??vals[0],v=>change(()=>a[k]=v));
 if(sheet){
  select(panel,'Material',sheets.slice(1).map((s,j)=>['W'+(j+1),s]),a.id,v=>{change(()=>{a.id=v;const preset=item(v,a.c,a.seed);a.finish=preset.finish});inspect()});
  toggle(panel,'Visible',!a.hidden,v=>change(()=>a.hidden=!v));
 }
 color(sheet?'Exterior':a.id==='TM'?'Frame':'Colour','c',colorsFor(a.id));
 if(botanical){
  pickValue('Placement','place',placements);
  sliders(panel,a,arrangements,undefined,design.settings);
  btn(panel,'wide','Use global settings',()=>{change(()=>{retune(a,arrangements);delete a.place});inspect()});
 }else if(sheet){
  pickValue('Outside finish','finish',options.finish);
  color('Interior','inner',pigments,a.c);pickValue('Inside finish','lining',options.finish);
  pickValue('Shape','shape',folds);sliders(panel,a,layers);
  btn(panel,'wide','Reset folds',()=>{change(()=>retune(a,layers));inspect()});
 }else{
  const keys={
   B:'width thickness loops tails',R:'width thickness tails',W:'width thickness loops tails',V:'width loops tails',O:'width loops tails',T:'thickness loops',S:'thickness loops length',
   P:'size density',H:'size length thickness',C:'size length thickness',D:'size',J:'size length thickness',L:'width density',F:'size density brightness',M:'size length brightness',G:'thickness loops brightness density'
  };
  if(code==='M')color('Lantern light','glow',glints,'ffac37');
  if(code==='C')textField(panel,'Tag inscription',a.text??'With love',28,(v,el)=>change(()=>a.text=v,el));
  if(code==='L')pickValue('Pattern','pattern',options.pattern);
  if('MFG'.includes(code))pickValue('Animation','animation',options.animation);
  sliders(panel,a,trimRanges,[...keys[code].split(' '),'position']);
 }
}
