// ANTHOS 0.1 • only the first vertical bar has syntax.
function parse(raw){
 const fail=s=>{throw new Error(s)};
 if(typeof raw!=='string'||raw.length>2048)fail('Use a code up to 2,048 characters long.');
 const bar=raw.indexOf('|'),note=bar<0?'':raw.slice(bar+1).trim();
 if(bar>=0&&(!note||[...note].length>160||/[\u0000-\u001f\u007f]/u.test(note)))fail('After | add a one-line note of 1–160 characters.');
 try{encodeURIComponent(note)}catch{fail('Check the last character of your note.')}
 const base=(bar<0?raw:raw.slice(0,bar)).replace(/[‘’ʼ]/g,"'").trim().replace(/\s*([',:+@#-])\s*/g,'$1');
 const parts=base.split('#');
 if(parts.length>2||parts.length===2&&(!/^(0|[1-9][0-9]{0,9})$/.test(parts[1])||+parts[1]>4294967295))fail('Use one final seed between #0 and #4294967295.');
 const shape=parts[0].split('@'),style=(shape[1]??'R').toUpperCase();
 if(shape.length>2||!/^[RNC]$/.test(style))fail('Choose @R, @N or @C before the seed.');
 const fields=shape[0].split(':');
 if(fields.length>2||fields.length===2&&!fields[0].startsWith("'")||fields.length===1&&fields[0].includes("'"))fail("Put a colon after wrapping, as in 'br1:3-AC1.");
 let wraps=[],ties=[];
 if(fields.length===2){
  const sections=fields.shift().slice(1).split("'");
  if(sections.length>2)fail('Join extra layers or accessories with +.');
  if(!sections[0]&&sections.length===1)fail("Choose '0 for bare stems or omit the prefix.");
  if(sections[0]&&sections[0]!=='0')for(const word of sections[0].toLowerCase().split('+')){
   let m=/^([a-z]{1,2})([1-8])$/.exec(word);
   if(!m||!Object.hasOwn(inks,m[1]))fail('Use a paper color followed by 1–8, e.g. br1. Use 0 alone for no paper.');
   wraps.push({ink:m[1],type:+m[2]});
  }
  if(wraps.length>3)fail('Choose up to 3 wrapping layers.');
  if(sections[1]&&sections[1]!=='0')for(const word of sections[1].split('+')){
   const ink=word.slice(0,-1).toLowerCase(),type=word.slice(-1).toUpperCase();
   if(!Object.hasOwn(inks,ink)||!Object.hasOwn(trims,type))fail('Use a color and accessory letter, e.g. wR or gH.');
   if(ties.some(t=>t.type===type))fail('Use each accessory once. Remove the duplicate '+type+'.');
   ties.push({ink,type});
  }
 }
 let nf=0,ng=0;
 if(!fields[0])fail('Add at least one flower, e.g. 1-AC1.');
 const entries=fields[0].toUpperCase().split(',').map(item=>{
  const m=/^(\d+)-([A-Z]{2})(\d+)$/.exec(item);
  if(!m)fail('Use quantity, hyphen, species and color, e.g. 3-AA2. Separate entries with commas.');
  const [,n,id,v]=m,sp=flora[id];
  if(!sp)fail(id+' is unknown. Choose AA–AX or XA–XJ.');
  if(!/^[1-9]\d?$/.test(n))fail('Use a positive whole quantity up to 50, without leading zeroes.');
  if(!/^[1-9]$/.test(v)||+v>sp.colors.length)fail('Use '+id+'1 through '+id+sp.colors.length+' for '+sp.name.toLowerCase()+'.');
  if(sp.green)ng+=+n;else nf+=+n;
  return {n:+n,id,v:+v};
 });
 if(nf<1||nf>50)fail('Choose 1–50 flowering stems. You have '+nf+'.');
 if(ng>25)fail('Choose at most 25 foliage stems. You have '+ng+'.');
 const list=arr=>arr.map(x=>x.ink+x.type).join('+');
 const header=wraps.length||ties.length?"'"+(list(wraps)||'0')+(ties.length?"'"+list(ties):'')+':':'';
 const body=header+entries.map(e=>e.n+'-'+e.id+e.v).join(',')+(style==='R'?'':'@'+style);
 const seed=parts.length===2?+parts[1]:hash(body);
 const code=body+(parts.length===2?'#'+seed:'')+(note?'|'+note:'');
 return {entries,wraps,ties,style,seed,note,code,nf,ng};
}
