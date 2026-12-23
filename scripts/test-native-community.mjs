import assert from 'node:assert/strict';
import {communityStudy, COMMUNITY_MODEL} from '../server/community-tutor.mjs';
const old=globalThis.fetch;let calls=[];
try{
 globalThis.fetch=async(url,opt)=>{calls.push(url);if(url.includes('oai.aihorde.net'))throw Error('Network connection failed');
 if(url.includes('/status/models'))return Response.json([{name:COMMUNITY_MODEL,count:1}]);
 if(url.endsWith('/generate/text/async')){const p=JSON.parse(opt.body);assert.deepEqual(p.models,[COMMUNITY_MODEL]);assert.equal(p.trusted_workers,true);return Response.json({id:'test-0123456789'},{status:202})}
 if(url.includes('/generate/text/status/'))return Response.json({done:true,generations:[{model:COMMUNITY_MODEL,state:'ok',text:'{"steps":["recall","practice","review"]}'}]});
 throw Error('Unexpected URL')};
 const value=await communityStudy('plan',null,'Mathematics','Original reference');assert.match(value,/Cloud AI-selected/);assert.equal(calls.length,4);
 calls=[];
 const initialFetch=globalThis.fetch;
 globalThis.fetch=async(url,opt)=>url.includes('oai.aihorde.net')?(calls.push(url),new Response(null,{status:503})):initialFetch(url,opt);
 assert.match(await communityStudy('plan',null,'Mathematics','Original reference'),/Cloud AI-selected/);
 assert.equal(calls.length,4);
 for(const status of [401,403,429]){
  calls=[];globalThis.fetch=async(url)=>{calls.push(url);return new Response(null,{status})};
  await assert.rejects(()=>communityStudy('plan',null,'Mathematics','Original reference'),new RegExp('HTTP '+status));
  assert.equal(calls.length,1);
 }
 calls=[];globalThis.fetch=async(url)=>{calls.push(url);throw Error('Access blocked by network policy')};
 await assert.rejects(()=>communityStudy('plan',null,'Mathematics','Original reference'),/policy denied/);assert.equal(calls.length,1);
 console.log('Mock native response and no-fallback-on-policy-denial tests passed.');
}finally{globalThis.fetch=old}
