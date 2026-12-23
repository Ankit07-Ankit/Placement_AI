import assert from 'node:assert/strict';
import {tutorApi} from '../server/tutor.mjs';
const root='https://example.test';
const post=(body,headers={})=>new Request(root+'/api/tutor/generate',{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)});
const status=await tutorApi(new Request(root+'/api/tutor/status'),{});
assert.deepEqual((await status.json()).mode,'reference_only');
const answer=await (await tutorApi(post({task:'explain',question:0}),{})).json();
assert.equal(answer.mode,'reference');assert.match(answer.text,/Answer: 36/);
const plan=await (await tutorApi(post({task:'plan',topic:'Computer Science'}),{})).json();
assert.match(plan.text,/Computer Science/);
assert.equal((await tutorApi(post({task:'plan',topic:'unknown'}),{})).status,400);
assert.equal((await tutorApi(post({task:'explain',question:-1}),{})).status,400);
assert.equal((await tutorApi(post({task:'explain',question:0},{origin:'https://other.test'}),{})).status,403);
assert.equal((await tutorApi(post({task:'explain',question:0,noise:'x'.repeat(2000)}),{})).status,413);
const env={INFERENCE_ENABLED:'true',INFERENCE_URL:'https://dummy.example.test/api/chat',INFERENCE_TOKEN:'test-only',INFERENCE_MODEL:'test',DB:{prepare(){return {bind(){return {first:async()=>({id:1})}}}}}};
const guest=await (await tutorApi(post({task:'explain',question:0}),env)).json();
assert.equal(guest.mode,'reference');assert.match(guest.reason,/signed-in/);
const realFetch=globalThis.fetch;let calls=0;
globalThis.fetch=async(url,o)=>{calls++;assert.equal(url,env.INFERENCE_URL);const b=JSON.parse(o.body);assert.equal(b.model,'test');assert.match(b.messages[1].content,/36/);return Response.json({message:{content:JSON.stringify({steps:['recall','practice','review']})}})};
try{
 const gen=await (await tutorApi(post({task:'explain',question:0},{'oai-authenticated-user-id':'fake-test-id'}),env)).json();
 assert.equal(gen.mode,'generated');assert.equal(calls,1);
 env.DB.prepare=()=>({bind:()=>({first:async()=>null})});
 const limited=await (await tutorApi(post({task:'explain',question:0},{'oai-authenticated-user-id':'fake-test-id'}),env)).json();
 assert.match(limited.reason,/Daily cloud limit/);assert.equal(calls,1);
}finally{globalThis.fetch=realFetch}
console.log('Tutor reference, validation, mock inference, sign-in and quota checks passed.');
