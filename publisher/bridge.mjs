// Optional device flow relay for a GitHub App. No PATs, shared credentials,
// stored sessions or application secrets. Deploy on a trusted HTTPS worker.
// Configure STUDIO_ORIGIN (no trailing slash) and GITHUB_CLIENT_ID at deploy.
export default {
 async fetch(request,env){
  const source=request.headers.get('Origin');
  if(!env.GITHUB_CLIENT_ID||!source||source!==env.STUDIO_ORIGIN)return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':source,'Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Content-Type':'application/json','Vary':'Origin'};
  const reply=(data,status=200)=>new Response(JSON.stringify(data),{headers,status});
  if(request.method==='OPTIONS')return new Response(null,{headers,status:204});
  if(request.method!=='POST'||!request.headers.get('Content-Type')?.startsWith('application/json'))return reply({},405);
  try{
   const raw=await request.text();if(raw.length>2048)return reply({},413);
   const {op,code,refresh}=JSON.parse(raw);
   const body={client_id:env.GITHUB_CLIENT_ID};
   if(op==='poll'&&typeof code==='string'&&/^[\w-]{16,200}$/.test(code)){
    Object.assign(body,{device_code:code,grant_type:'urn:ietf:params:oauth:grant-type:device_code'});
   }else if(op==='renew'&&typeof refresh==='string'&&/^ghr_[\w-]+$/.test(refresh)){
    Object.assign(body,{refresh_token:refresh,grant_type:'refresh_token'});
   }else if(op!=='start')return reply({},400);
   const url=op==='start'?'https://github.com/login/device/code':'https://github.com/login/oauth/access_token';
   const response=await fetch(url,{method:'POST',redirect:'error',headers:{Accept:'application/json','Content-Type':'application/json','User-Agent':'ANTHOS-studio'},body:JSON.stringify(body)});
   const data=await response.json();
   if(data.error)return reply({error:data.error});
   const keys=op==='start'?['user_code','device_code','expires_in','interval']:['access_token','expires_in','refresh_token','refresh_token_expires_in'];
   return reply(Object.fromEntries(keys.map(k=>[k,data[k]])));
  }catch{return reply({error:'unavailable'},502)}
 }
};
