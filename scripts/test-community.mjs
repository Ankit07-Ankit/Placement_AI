import assert from 'node:assert/strict';
import {tutorApi} from '../server/tutor.mjs';
import {COMMUNITY_MODEL} from '../server/community-tutor.mjs';
const env={DB:{prepare(){return {bind(){return {first:async()=>({id:1})}}}}}};
const url='https://example.test/api/tutor/generate';
const post=(consent)=>new Request(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({task:'explain',question:0,communityConsent:consent})});
const originalFetch=globalThis.fetch;let calls=0,output={steps:['recall','practice','review']};
globalThis.fetch=async(url,options)=>{calls++;assert.equal(url,'https://oai.aihorde.net/v1/chat/completions');assert.equal(options.headers.authorization,undefined);const b=JSON.parse(options.body);assert.equal(b.model,COMMUNITY_MODEL);assert.equal(b.horde.trusted_workers,true);assert.match(b.messages[1].content,/36/);return Response.json({model:COMMUNITY_MODEL,choices:[{message:{content:JSON.stringify(output)}}]})};
try{
 const no=await (await tutorApi(post(false),env)).json();assert.equal(no.mode,'reference');assert.equal(calls,0);
 const yes=await (await tutorApi(post(true),env)).json();assert.equal(yes.mode,'community_generated');assert.match(yes.text,/Cloud AI-selected/);assert.match(yes.text,/Answer: 36/);assert.equal(calls,1);
 output={steps:['recall','practice','not-a-valid-activity']};const rejected=await (await tutorApi(post(true),env)).json();assert.equal(rejected.mode,'reference');assert.ok(!rejected.text.includes('not-a-valid-activity'));
 console.log('Community consent, anonymous request, valid activity selection and invalid-output rejection passed.');
}finally{globalThis.fetch=originalFetch}
