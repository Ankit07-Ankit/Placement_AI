import assert from 'node:assert/strict';
import {tutorApi} from '../server/tutor.mjs';
const env={INFERENCE_ENABLED:'true',INFERENCE_KIND:'managed',INFERENCE_URL:'https://example.invalid/v1/chat/completions',INFERENCE_TOKEN:'mock-only',INFERENCE_MODEL:'mock-model',DB:{prepare(){return {bind(){return {first:async()=>({id:1})}}}}}};
const status=await (await tutorApi(new Request('https://example.test/api/tutor/status'),env)).json();assert.equal(status.connection,'managed');
const old=globalThis.fetch;let calls=0;
globalThis.fetch=async(url,opts)=>{calls++;assert.equal(url,env.INFERENCE_URL);assert.equal(JSON.parse(opts.body).response_format.type,'json_object');return Response.json({choices:[{message:{content:'{"steps":["worked","practice","review"]}'}}]})};
try{
 const req=new Request('https://example.test/api/tutor/generate',{method:'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':'mock-user'},body:JSON.stringify({task:'explain',question:0})});
 const res=await (await tutorApi(req,env)).json();assert.equal(res.mode,'generated');assert.equal(res.connection,'managed');assert.match(res.text,/Answer: 36/);assert.equal(calls,1);
}finally{globalThis.fetch=old}
console.log('Managed adapter verified with a mock authorized endpoint; no external inference or billing.');
