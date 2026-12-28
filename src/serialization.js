// Portable 12-bit LZW. The bounded dictionary works offline on older Safari.
const maxDesign=100000;
function toBase64(bytes){
 let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(raw);
}
const asBytes=s=>new TextEncoder().encode(s);
function encodeDesign(d){
 const bytes=asBytes(JSON.stringify(validate(d)));
 if(bytes.length>maxDesign)throw Error('This design is too large.');
 const dict=new Map(),out=[];let next=256,buffer=0,bits=0,k=bytes[0];
 function push(code){
  buffer=(buffer<<12)|code;bits+=12;
  while(bits>=8){bits-=8;out.push((buffer>>bits)&255)}
 }
 for(let j=1;j<bytes.length;j++){
  const key=k*256+bytes[j];
  if(dict.has(key))k=dict.get(key);
  else{push(k);if(next<4096)dict.set(key,next++);k=bytes[j]}
 }
 push(k);if(bits)out.push((buffer<<(8-bits))&255);
 return toBase64(Uint8Array.from(out)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
function decodeDesign(value){
 if(!value||value.length>200000||!/^[\w-]+$/.test(value))throw Error('Invalid link.');
 const s=atob(value.replaceAll('-','+').replaceAll('_','/'));
 const dict=Array.from({length:256},(_,j)=>String.fromCharCode(j));
 let buf=0,n=0,prev='',raw='';
 for(let j=0;j<s.length;j++){
  buf=(buf<<8)|s.charCodeAt(j);n+=8;
  if(n<12)continue;
  n-=12;const code=(buf>>n)&4095;
  const word=dict[code]||(code===dict.length&&prev?prev+prev[0]:'');
  if(!word||raw.length+word.length>maxDesign)throw Error('Damaged or oversized design.');
  raw+=word;
  if(prev&&dict.length<4096)dict.push(prev+word[0]);
  prev=word;
 }
 if(n!==0&&n!==4)throw Error('Incomplete link.');
 try{return validate(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0)))))}
 catch{throw Error('Invalid or unsupported bouquet link.')}
}
function checkDesign(d){
 validate(d);
 if(!d.groups.length&&!d.ties.length&&!d.wraps.length)throw Error('The design is empty.');
 return d;
}
const uniqueID=()=>toBase64(crypto.getRandomValues(new Uint8Array(12))).replaceAll('+','-').replaceAll('/','_');
