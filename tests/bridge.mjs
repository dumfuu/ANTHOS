import bridge from '../publisher/bridge.mjs';
import assert from 'node:assert/strict';
const env={GITHUB_CLIENT_ID:'test-only',STUDIO_ORIGIN:'https://studio.test'};
const invoke=(data,origin=env.STUDIO_ORIGIN)=>bridge.fetch(new Request('https://bridge.test/',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)}),env);
let hits=0;
globalThis.fetch=async(url,options)=>{
 const body=JSON.parse(options.body);
 assert.equal(body.client_id,env.GITHUB_CLIENT_ID);assert.equal(options.redirect,'error');
 assert(!options.headers.Authorization);
 assert.equal(new URL(url).hostname,'github.com');hits++;
 return Response.json({user_code:'DEMO',interval:5,extra:'omit'});
};
assert.equal((await invoke({op:'start'},'https://elsewhere.test')).status,403);
assert.equal((await invoke({op:'renew',refresh:'invalid'})).status,400);
assert.deepEqual(await (await invoke({op:'start'})).json(),{user_code:'DEMO',interval:5});
assert.equal((await invoke({op:'poll',code:'opaque-device-code'})).status,200);
assert.equal(hits,2);console.log('Bridge origin and request validation passed');
