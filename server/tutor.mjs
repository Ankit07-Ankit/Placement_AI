import { communityStudy, communityHealth, CommunityFailure, COMMUNITY_MODEL, systemPrompt, renderActivities } from './community-tutor.mjs';
import bank from './tutor-bank.json' with { type: 'json' };
const topics=new Set(bank.map(q=>q.topic));
const blocked=/\b(ssb|afcat|nda|cds|tat|wat|gto|ppdt|military|armed forces|combat|weapon|recruitment|enlistment|officer selection|selection board|suicide|self.harm|pornograph\w*|gambling|vaping|cocaine)\b/i;
const json=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
function connectionKind(env){return env.INFERENCE_KIND==='managed'?'managed':'vps'}
function configured(env){
 if(env.INFERENCE_ENABLED!=='true'||!env.INFERENCE_URL||!env.INFERENCE_TOKEN||!env.INFERENCE_MODEL||!env.DB)return false;
 try{const u=new URL(env.INFERENCE_URL);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.hostname.includes('.')&&(connectionKind(env)==='managed'?u.pathname.endsWith('/chat/completions'):u.pathname.endsWith('/api/chat'))}catch{return false}
}
function reference(task,q,topic) {
 if(task==='plan')return 'Cloud reference study plan (not generated):\n'+topic+'\n10 minutes: Review one concept and worked example.\n10 minutes: Practice questions without notes.\n5 minutes: Review mistakes and summarize the key idea.\n5 minutes: Take a break.';
 if(task==='cards')return 'Cloud reference revision card (not generated):\nFront: '+q.question+'\nBack: '+q.answer+'\nWhy: '+q.explanation;
 return 'Cloud reference explanation (not generated):\n'+q.question+'\nAnswer: '+q.answer+'\n'+q.explanation;
}
async function reserve(env,identity,limit=5) {
 const day=new Date().toISOString().slice(0,10);
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(identity));
 const userHash=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
 // Single atomic statement: no concurrent check-then-write race.
 const row=await env.DB.prepare('INSERT INTO tutor_requests (day,user_hash) SELECT ?,? WHERE (SELECT COUNT(*) FROM tutor_requests WHERE day=?)<40 AND (SELECT COUNT(*) FROM tutor_requests WHERE day=? AND user_hash=?)<? RETURNING id').bind(day,userHash,day,day,userHash,limit).first();
 return !!row;
}
export async function tutorApi(request,env){
 const url=new URL(request.url),active=configured(env),community=!active&&!!env.DB&&env.COMMUNITY_AI_DISABLED!=='true';
 const signedIn=Boolean(request.headers.get('oai-authenticated-user-id'));
 if(url.pathname==='/api/tutor/status'&&request.method==='GET'){
 const providerHealth=community&&url.searchParams.get('check')==='1'?await communityHealth():null;
 const providerReachable=providerHealth?(/Chat model listed|Native AI Horde route reachable/.test(providerHealth)):null;
 // Catalog connectivity is not model inference verification.
 return json({providerHealth,providerReachable,liveGenerationVerified:false,online:true,connection:active?connectionKind(env):null,mode:active?'provider_configured':community?'community_configured':'reference_only',generativeAvailable:active?signedIn:community&&providerReachable!==false,signedIn,limits:{perUser:5,total:40,sharedGuest:8},description:active?'Authorized cloud provider configured; generation must be tested.':community?'Free volunteer cloud AI configured; availability varies.':'Cloud academic references available. No generative provider is connected.'});
 }
 if(url.pathname!=='/api/tutor/generate')return json({error:'Not found'},404);
 if(request.method!=='POST')return json({error:'POST required'},405);
 if(request.headers.get('origin')&&request.headers.get('origin')!==url.origin)return json({error:'Cross-origin request refused'},403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'JSON required'},415);
 let data;try{
 const reader=request.body?.getReader();if(!reader)return json({error:'Missing body'},400);
 let length=0;const decoder=new TextDecoder();let text='';
 while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>1024){await reader.cancel();return json({error:'Request too large'},413)}text+=decoder.decode(value,{stream:true})}
 data=JSON.parse(text+decoder.decode())
 }catch{return json({error:'Invalid request'},400)}
 const task=data?.task;let q=null,topic=null;
 if(task==='plan'){if(!topics.has(data.topic))return json({error:'Choose a known academic topic'},400);topic=data.topic}
 else if(task==='explain'||task==='cards'){if(!Number.isInteger(data.question)||data.question<0||data.question>=bank.length)return json({error:'Choose an original practice question'},400);q=bank[data.question];topic=q.topic}
 else return json({error:'Invalid task'},400);
 const original=reference(task,q,topic);
 const fallback=reason=>json({mode:'reference',text:original,reason});
 if(community){
  // Explicit opt-in sends only original academic content; no account data or uploaded documents.
  if(data.communityConsent!==true)return fallback('Confirm community inference or use cloud references');
  try{if(!await reserve(env,signedIn?request.headers.get('oai-authenticated-user-id'):'shared-community-guest',signedIn?5:8))return fallback('Daily cloud limit reached')}catch{return fallback('Cloud quota unavailable; no inference attempted')}
  try{const text=await communityStudy(task,q,topic,original);return json({mode:'community_generated',model:COMMUNITY_MODEL,text})}catch(err){const reason=err instanceof CommunityFailure?err.message:'Community inference failed';console.warn('Community tutor inference: '+reason);return fallback(reason+' — original reference shown')}
 }
 if(!active)return fallback('No authorized generative provider connected');
 if(!signedIn)return fallback('Cloud generation requires signed-in site identity');
 try{if(!await reserve(env,request.headers.get('oai-authenticated-user-id')))return fallback('Daily cloud limit reached')}catch{return fallback('Cloud quota unavailable; no inference attempted')}
 const prompt=task==='plan'?'Subject: '+topic+'; choose three learning activities for a 30-minute study plan.':'Original academic reference: '+JSON.stringify(q)+'; choose three learning activities for '+task+'.';
 const managed=connectionKind(env)==='managed';
 try{
 const body={model:env.INFERENCE_MODEL,stream:false,messages:[{role:'system',content:systemPrompt},{role:'user',content:prompt}],...(managed?{max_tokens:96,temperature:0.2,response_format:{type:'json_object'}}:{options:{num_predict:96,temperature:0.2,num_ctx:2048},format:'json'})};
 const response=await fetch(env.INFERENCE_URL,{method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),headers:{'content-type':'application/json','authorization':'Bearer '+env.INFERENCE_TOKEN},body:JSON.stringify(body)});
 if(!response.ok)return fallback('Authorized inference provider returned HTTP '+response.status);
 const reply=await response.json(),answer=managed?reply?.choices?.[0]?.message?.content:reply?.message?.content;
 const text=renderActivities(answer,task,topic,original);
 return json({mode:'generated',text,connection:connectionKind(env)});
 }catch{return fallback('Authorized cloud inference unavailable or invalid output')}
}
