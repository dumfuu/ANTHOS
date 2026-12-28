const icons={
 undo:'M9 5L3 11L9 17M3 11H14Q21 11 21 19',
 redo:'M15 5L21 11L15 17M21 11H10Q3 11 3 19',
 search:'M19 10A8 8 0 1 1 3 10A8 8 0 1 1 19 10M17 16L22 21',
 heart:'M12 21L4 13C-3 6 6 -1 12 6C18 -1 27 6 20 13Z',
 next:'M9 5L16 12L9 19',prev:'M15 5L8 12L15 19',
 save:'M5 3H19V21L12 16L5 21Z',
 album:'M3 5H9L11 7H21V20H3ZM7 12H17M7 16H13',
 new:'M4 12H20M12 4V20',minus:'M5 12H19',plus:'M5 12H19M12 5V19',
 shuffle:'M3 6H6C11 6 13 18 18 18H21M18 15L21 18L18 21M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M18 3L21 6L18 9',
 filter:'M3 5H21M6 12H18M9 19H15',
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
 flower:'M12 9C3 0 2 14 10 13C0 19 14 24 12 15C16 25 24 13 15 12C25 8 13 2 12 9ZM12 9C19 0 5 0 12 9Z',
 trash:'M4 6H20M9 6V3H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17',
 duplicate:'M8 8H21V21H8ZM16 5V3H3V16H5',
 check:'M4 12L10 18L20 6',up:'M5 15L12 8L19 15',down:'M5 9L12 16L19 9',
 book:'M12 6Q8 2 2 5V20Q8 17 12 21Q16 17 22 20V5Q16 2 12 6V21',
 share:'M12 15V2M7 7L12 2 17 7M6 10H4A1 1 0 0 0 3 11V20Q3 22 5 22H19Q21 22 21 20V11A1 1 0 0 0 20 10H18',
 tune:'M3 6H7M11 6H21M3 18H6M10 18H21M3 12H14M18 12H21M11 6A2 2 0 1 1 7 6A2 2 0 1 1 11 6M18 12A2 2 0 1 1 14 12A2 2 0 1 1 18 12M10 18A2 2 0 1 1 6 18A2 2 0 1 1 10 18',
 pause:'M8 5V19M16 5V19',play:'M6 4L19 12 6 20Z',
 reset:'M4 8A9 9 0 1 1 3.2 15M3 3V9H9',
 close:'M5 5L19 19M19 5L5 19',
 dice:'M4 6Q4 4 6 4H18Q20 4 20 6V18Q20 20 18 20H6Q4 20 4 18ZM8 8h.8v.8H8zM11.6 11.6h.8v.8h-.8zM15.3 15.3h.8v.8h-.8z',
 spark:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2V8M16 5H22'
};
const NS='http://www.w3.org/2000/svg';
function icon(el,name){
 const svg=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 p.setAttribute('d',icons[name]);svg.append(p);el.replaceChildren(svg);
}
function node(tag,parent,cls='',content=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=content;parent.append(el);return el;
}
function btn(parent,cls,title,fn){
 const b=node('button',parent,cls,title);b.onclick=fn;return b;
}
let toastID,prevFocus;
function toast(msg){clearTimeout(toastID);$('toast').textContent=msg;$('toast').hidden=false;toastID=setTimeout(()=>$('toast').hidden=true,1850)}
function errorText(msg){$('error').textContent=msg;$('hint').hidden=!!msg;$('code').setAttribute('aria-invalid',String(!!msg))}
function hidePanel(){
 if($('panel').hidden)return;
 if($('token'))$('token').value='';
 $('shade').hidden=$('panel').hidden=true;$('room').inert=false;
 prevFocus?.focus({preventScroll:true});
}
function openPanel(name){
 prevFocus=document.activeElement;
 $('heading').textContent={index:'V0.1 guide',settings:'Settings',share:'Share & gift',album:'My bouquets',saveForm:'Save bouquet',ideas:'Arrangements'}[name];
 for(const k of ['index','settings','share','ideas','album','saveForm'])$(k).hidden=k!==name;
 if(name==='index'){catalogue()}
 if(name==='ideas')ideas();
 if(name==='share')sharePanel();
 if(name==='album')albumPanel();
 if(name==='saveForm')savePanel();
 $('shade').hidden=$('panel').hidden=false;$('room').inert=true;$('panel').scrollTop=0;$('close').focus({preventScroll:true});
}
function generate(raw){
 try{
  const spec=parse(raw);loadDesign(migrate(spec));clearFragment();$('code').blur();return true;
 }catch(err){errorText(err.message);return false}
}
const categories=['Flowers','Foliage','Paper','Accessories','Styles','Examples','Guide'];
let category=0;
function catalogue(){
 const query=$('search').value.toLowerCase().trim(),res=$('results');res.replaceChildren();
 const tabs=$('tabs');tabs.replaceChildren();
 categories.forEach((name,j)=>btn(tabs,!query&&category===j?'active':'',name,()=>{
  $('search').value='';category=j;catalogue();$('panel').scrollTop=0;
 }));
 function match(j,...fields){
  if(!query)return category===j;
  if(/^[ax][a-z][1-9]$/.test(query))return j<=1&&fields.some(x=>String(x).toLowerCase()===query);
  return fields.join(' ').toLowerCase().includes(query);
 }
 function chip(list,code,label,color){
  const b=btn(list,'chip','',()=>copyText(code));
  b.title='Copy '+code;
  if(color)node('i',b).style.background='#'+color;
  node('b',b,'',code);node('span',b,'',label);
 }
 function demo(name,code,description){
  const item=node('div',res,'item');node('h2',item,'',name);node('p',item,'',description);
  const row=node('div',item,'meta');node('code',row,'',code);
  btn(row,'action','View',()=>{if(generate(code))hidePanel()});
  btn(row,'chip','Copy',()=>copyText(code));
 }
 if(!query)node('p',res,'',[
  'Tap a color to copy its code. Add a quantity and hyphen, as in 3-AA2. Choose up to 50 flowering stems.',
  'Tap to copy. Add up to 25 foliage stems alongside at least one flower, as in 3-AC1,2-XA1.',
  "Tap to copy. Join up to three layers with +, inside first. Try 'w4+sg2:3-AA2.",
  "Tap to copy. Combine different accessories with +. Try '0'wB+gH:3-AC1.",
  'Append a style to your stems, before the optional seed. Rounded is the default.',
  'View a finished bouquet or copy its full code.',
  'Build a code from left to right. Each example opens in the viewer.'
 ][category]);
 for(const sp of Object.values(flora)){
  let id=sp.id,vars=sp.colors.map((name,i)=>[id+(i+1),name,tones[name]]);
  if(!match(sp.green?1:0,sp.name,id,...vars.flatMap(v=>v.slice(0,2))))continue;
  let item=node('div',res,'item'),row=node('div',item,'line');
  if(thumbs[id]){let img=node('img',row);img.alt='';img.loading='lazy';img.src=thumbs[id]}
  const detail=node('div',row);node('h2',detail,'',sp.name);node('p',detail,'',sp.look);
  const chips=node('div',item,'chips');vars.forEach(v=>chip(chips,...v));
 }
 function product(k,type,title,descr){
  const options=Object.entries(inks).map(([key,[name,hex]])=>[key+type,name,hex]);
  if(!match(k,title,type,...options.flatMap(v=>v.slice(0,2))))return;
  const item=node('div',res,'item');node('h2',item,'',title+' · '+type);node('p',item,'',descr);
  const chips=node('div',item,'chips');if(type===0)chip(chips,'0','Bare stems');else options.forEach(x=>chip(chips,...x));
 }
 papers.forEach((title,i)=>product(2,i,title,paperNotes[i]));
 Object.entries(trims).forEach(([type,[name,info]])=>product(3,type,name,info));
 for(let [k,[name,desc]] of Object.entries(styles))if(match(4,name,'@'+k)){
  demo(name,comparison+'@'+k+'#21',desc);chip(res,'@'+k,'Copy style');
 }
 for(let x of examples)if(match(5,x[0],x[1]))demo(...x);
 if(!query&&category===6){
  node('p',res,'',"Use 'paper'accessories:stems@style#seed|note. Only stems are required. Use #0 through #4294967295. A one-line note of up to 160 characters comes last. Gift mode is a switch under Share.");
  for(let x of lessons)demo(...x);
 }
 if(!res.children.length)node('p',res,'','No matches. Try peony, blue or AC1.');
}
function installUI(){
 for(let i=0;i<8;i++){
  const p=document.createElementNS(NS,'path');p.setAttribute('d','M22 21Q11 13 22 2Q33 13 22 21Z');
  p.setAttribute('transform','rotate('+45*i+' 22 22)');$('mark').append(p);
 }
 document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
 document.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>openPanel(b.dataset.pane));
 if(matchMedia('(pointer:coarse)').matches)$('hint').textContent='Drag to rotate   ·   Pinch to zoom';
 $('close').onclick=$('shade').onclick=hidePanel;
 $('composer').onsubmit=e=>{e.preventDefault();generate($('code').value)};
 $('code').oninput=()=>errorText('');
 $('code').onfocus=()=>{if($('code').value===live?.code)$('code').select()};
 $('search').oninput=catalogue;
 $('shuffle').onclick=()=>{
  const pool=examples.filter(x=>x[1]!==live.code);generate(pool[Math.floor(performance.now()*17)%pool.length][1]);
 };
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')hidePanel();
  if(e.key==='Tab'&&!$('panel').hidden){
   const els=[...$('panel').querySelectorAll('button,input,select,textarea')].filter(b=>b.offsetHeight&&!b.disabled);
   const a=els[0],b=els[els.length-1];
   if(e.shiftKey&&document.activeElement===a){b.focus();e.preventDefault()}
   else if(!e.shiftKey&&document.activeElement===b){a.focus();e.preventDefault()}
  }
 });
}
