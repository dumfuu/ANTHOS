function tool(parent,key,title,fn,cls=''){
 const b=btn(parent,cls,'',fn);b.title=title;b.setAttribute('aria-label',title);icon(b,key);return b;
}
function row(parent,cls=''){return node('div',parent,'row '+cls)}
function field(parent,title,tag='input',type='text'){
 const label=node('label',parent,'field');
 node('span',label,'',title);
 const input=node(tag,label);
 if(tag==='input')input.type=type;
 return input;
}
function select(parent,title,values,current,fn){
 const el=field(parent,title,'select');
 values.forEach(v=>{const [key,name]=Array.isArray(v)?v:[v,v];const a=node('option',el,'',name);a.value=key});
 el.value=current;el.onchange=()=>fn(el.value);return el;
}
function toggle(parent,title,value,fn){
 const el=field(parent,title,'input','checkbox');el.checked=!!value;el.onchange=()=>fn(el.checked);return el;
}
function textField(parent,title,value,n,fn,multi=false){
 const el=field(parent,title,multi?'textarea':'input');el.value=value||'';el.maxLength=n;el.dir='auto';
 el.parentElement.classList.add('stack');if(fn)el.oninput=()=>fn(el.value,el);
 return el;
}
const terms={size:'Size',spacing:'Spacing',height:'Height',tilt:'Outward tilt',variation:'Height variation',randomness:'Randomness',width:'Width',coverage:'Stem coverage',depth:'Fold depth',folds:'Folds',asymmetry:'Asymmetry',edge:'Uneven edge',tightness:'Tightness',tails:'Tail length',loops:'Loops',position:'Around grip',length:'Drop length',thickness:'Thickness',density:'Count',brightness:'Brightness',direction:'Direction',power:'Light intensity',ambient:'Ambient light',bloom:'Glow'};
function range(parent,title,limit,val,fn){
 const input=field(parent,title,'input','range'),[lo,hi,start]=limit;
 const label=input.parentElement;label.classList.add('slider');
 const out=node('output',label);
 input.min=lo;input.max=hi;input.value=val??start;
 const paint=()=>{out.textContent=input.value+(title==='Direction'?'°':hi>50?'%':'');input.style.setProperty('--p',(input.value-lo)*100/(hi-lo)+'%')};
 input.oninput=()=>{paint();fn(+input.value,input)};
 input.onchange=()=>dragTarget=null;paint();return input;
}
function paletteControl(parent,title,pairs,hex,fn,custom=true){
 const box=node('div',parent,'palette');
 const top=row(box);node('span',top,'',title);const current=node('small',top);
 const swatches=node('div',box,'swatches');
 const set=(c,trigger,el)=>{
  hex=c;current.textContent=pairs.find(a=>a[1]===c)?.[0]||'Custom';
  for(const b of swatches.children)b.classList.toggle('picked',b.dataset.hex===c);
  if(custom){picker.value='#'+c;if(el!==entry)entry.value='#'+c.toUpperCase()}
  if(trigger)fn(c,el);
 };
 for(const [name,value] of pairs){
  const b=btn(swatches,'swatch','',()=>set(value,true));
  b.style.setProperty('--tone','#'+value);b.dataset.hex=value;
  b.title=name+' · #'+value.toUpperCase();b.setAttribute('aria-label',title+' '+name);
 }
 let picker,entry;
 if(custom){
  const panel=row(box,'custom');node('span',panel,'','Custom');
  picker=node('input',panel);picker.type='color';picker.setAttribute('aria-label',title+' colour picker');
  entry=node('input',panel);entry.maxLength=7;entry.spellcheck=false;entry.setAttribute('aria-label',title+' HEX');
  entry.oninput=()=>{const h=entry.value.trim().replace(/^#/,'').toLowerCase();if(isHex(h))set(h,true,entry)};
  picker.oninput=()=>set(picker.value.slice(1),true,picker);
  entry.onblur=picker.onchange=()=>{dragTarget=null;set(hex,false)};
 }
 set(hex,false);
 return box;
}
function luminosity(parent,o,apply,repaint){
 const cfg={...skies[max(0,skyModes.indexOf(o.mode))],...o};
 select(parent,'Light',skyModes,o.mode||skyModes[0],v=>{apply(()=>{retune(o,lightRanges);delete o.color;o.mode=v});repaint()});
 paletteControl(parent,'Light colour',glints,cfg.color,(v,el)=>apply(()=>o.color=v,el));
 for(const k in lightRanges)range(parent,terms[k],lightRanges[k],cfg[k],(v,el)=>apply(()=>o[k]=v,el));
}
function thumb(parent,id,cls=''){
 const img=node('img',parent,cls);img.src=thumbs[id];img.alt='';img.draggable=false;return img;
}
function tabs(parent,items,selected,callback){
 parent.replaceChildren();for(const t of items){const b=btn(parent,t===selected?'active':'',t,()=>callback(t));b.setAttribute('aria-pressed',String(t===selected))}
}
function local(key,fallback){
 try{return JSON.parse(localStorage.getItem('anthos.'+key))??fallback}catch{return fallback}
}
function persist(key,obj){
 try{localStorage.setItem('anthos.'+key,JSON.stringify(obj));return true}catch{return false}
}
