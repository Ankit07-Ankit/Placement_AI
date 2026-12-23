// Community inference may be unavailable or delayed. Do not render raw output from volunteer workers.
// Only one known general-purpose instruction model is permitted.
export const COMMUNITY_MODEL='koboldcpp/Llama-3.2-3B-Instruct';
const COMMUNITY_URL='https://oai.aihorde.net/v1/chat/completions';
export class CommunityFailure extends Error {}
function failure(reason){return new CommunityFailure(reason)}
const NATIVE='https://aihorde.net/api/v2';
const contact={'apikey':'0000000000','Client-Agent':'PlacementAI:20:local-development'};
function networkKind(e){const msg=String(e?.message||'');if(/denied|blocked|not allowed|forbidden|prohibit|policy|permission/i.test(msg))return 'policy';if(e?.name==='TimeoutError'||e?.name==='AbortError')return 'timeout';if(/certificate|tls|ssl/i.test(msg))return 'tls';if(/dns|resolve|ENOTFOUND/i.test(msg))return 'dns';return 'network'}
function networkDetail(e){return ({policy:'Hosting policy denied outbound access',timeout:'Provider request timed out',tls:'TLS connection failed',dns:'Provider DNS lookup failed',network:'Hosted backend could not reach provider'})[networkKind(e)]}
async function nativeCatalog(){
 try{const r=await fetch(NATIVE+'/status/models?type=text',{signal:AbortSignal.timeout(5000),redirect:'error',headers:{accept:'application/json'}});if(!r.ok)return {ready:false,reason:'Native catalog returned HTTP '+r.status};const d=await r.json();return {ready:Array.isArray(d)&&d.some(x=>x.name===COMMUNITY_MODEL&&x.count>0),reason:'Native instruction model not currently listed'}}catch(e){return {ready:false,reason:'Native route: '+networkDetail(e)}}
}
export async function communityHealth(){
 try{const r=await fetch('https://oai.aihorde.net/v1/models',{signal:AbortSignal.timeout(5000),redirect:'error'});if(!r.ok)return 'Community model catalog returned HTTP '+r.status;const d=await r.json();const m=d?.data?.find(x=>x.id===COMMUNITY_MODEL);return m?'Chat model listed · trusted-worker availability not guaranteed':'Required instruction model is not listed right now'}catch(err){
 if(networkKind(err)==='policy')return networkDetail(err);
 const n=await nativeCatalog();return n.ready?'Native AI Horde route reachable · worker availability varies':'Chat route: '+networkDetail(err)+'; '+n.reason;
 }
}
const activities={
 recall:'Close your notes and recall the main definition from memory.',
 worked:'Read a worked example and explain each step in your own words.',
 practice:'Try a similar question without looking at the answer.',
 compare:'Compare your answer with the reference and identify one difference.',
 teach:'Explain the concept aloud as if teaching a classmate.',
 review:'Write down a mistake and how you would correct it.',
 summarize:'Write a two-sentence summary of the key concept.',
 flashcards:'Attempt the question from memory before turning over the revision card.',
};
const names=Object.keys(activities);
export const systemPrompt='You are a civilian academic study planner. Return only a JSON object with key "steps" containing exactly three different activity IDs from this list: '+names.join(', ')+'. Do not add new keys or any prose. Pick activities appropriate to the provided study reference.';
async function nativeStudy(prompt){
 const health=await nativeCatalog();if(!health.ready)throw failure(health.reason);
 const deadline=Date.now()+19000;let id;
 try{
  const r=await fetch(NATIVE+'/generate/text/async',{method:'POST',redirect:'error',signal:AbortSignal.timeout(5000),headers:{...contact,'content-type':'application/json'},body:JSON.stringify({prompt:systemPrompt+'\n'+prompt+'\nJSON response:',models:[COMMUNITY_MODEL],params:{max_length:96,max_context_length:2048,n:1,temperature:0.2,use_default_badwordsids:true},trusted_workers:true,validated_backends:true,slow_workers:true,context_fit:'reject'})});
  if(!r.ok)throw failure('Native provider returned HTTP '+r.status);
  const d=await r.json(); if(typeof d.id!=='string'||!/^[A-Za-z0-9_-]{10,80}$/.test(d.id))throw failure('Native provider returned an invalid request ID');id=d.id;
  while(Date.now()<deadline){
   const status=await fetch(NATIVE+'/generate/text/status/'+id,{signal:AbortSignal.timeout(4000),redirect:'error',headers:contact});if(!status.ok)throw failure('Native status returned HTTP '+status.status);
   const v=await status.json();if(v.faulted||v.is_possible===false)throw failure('No eligible trusted native worker is available');
   if(v.done){const g=v.generations?.find(x=>x.model===COMMUNITY_MODEL&&x.state==='ok');if(!g)throw failure('Native worker did not return a valid generation');id=null;return g.text}
   await new Promise(resolve=>setTimeout(resolve,2000))
  }
  throw failure('Native worker queue timed out')
 }catch(e){throw e instanceof CommunityFailure?e:failure('Native route: '+networkDetail(e))}
 finally{if(id){try{await fetch(NATIVE+'/generate/text/status/'+id,{method:'DELETE',signal:AbortSignal.timeout(1500),headers:contact,redirect:'error'})}catch{}}}
}
export function renderActivities(text,task,topic,original){
 if(typeof text!=='string'||text.length>500)throw failure('Model returned an invalid response');
 let parsed;try{parsed=JSON.parse(text)}catch{throw failure('Model did not return valid study JSON')}
 if(!parsed||Object.keys(parsed).length!==1||!Array.isArray(parsed.steps)||parsed.steps.length!==3||new Set(parsed.steps).size!==3||!parsed.steps.every(s=>typeof s==='string'&&Object.hasOwn(activities,s)))throw failure('Model returned invalid study activities');
 const chosen=parsed.steps.map((s,i)=>(i+1)+'. '+(task==='plan'?[10,10,5][i]+' min — ':'')+activities[s]).join('\n');
 return 'Cloud AI-selected '+(task==='plan'?'study plan for '+topic:task==='cards'?'revision sequence':'learning sequence')+'\n'+chosen+(task==='plan'?'\n4. 5 min — Take a break.':'')+'\n\n---\n'+original;
}
export async function communityStudy(task,q,topic,original){
 const prompt=task==='plan'?'Subject: '+topic+'\nCreate a 30-minute learning sequence by choosing exactly three distinct activities.':'Original academic reference: '+JSON.stringify(q)+'\nTask: '+task+'. Choose exactly three distinct learning activities that fit this question.';
 const started=Date.now();
 let response;try{response=await fetch(COMMUNITY_URL,{method:'POST',redirect:'error',signal:AbortSignal.timeout(27000),headers:{'content-type':'application/json','accept':'application/json'},body:JSON.stringify({
 model:COMMUNITY_MODEL,stream:false,max_tokens:96,temperature:0.2,
 messages:[{role:'system',content:systemPrompt},{role:'user',content:prompt}],
 response_format:{type:'json_object'},horde:{trusted_workers:true,validated_backends:true,openai_guards:true,context_fit:'reject'}
 })})}catch(err){if(Date.now()-started<11000&&['network','dns','tls'].includes(networkKind(err))){return renderActivities(await nativeStudy(prompt),task,topic,original)}throw failure(networkDetail(err))}
 if(!response.ok){
  // Only transient gateway failures qualify. Never retry authentication,
  // access-policy, rate-limit or other client errors through another route.
  if(Date.now()-started<11000&&[502,503,504].includes(response.status)){
   try{return renderActivities(await nativeStudy(prompt),task,topic,original)}
   catch(e){throw failure('Chat gateway HTTP '+response.status+'; '+(e instanceof CommunityFailure?e.message:'native route unavailable'))}
  }
  let code='';try{const reply=await response.json();const c=reply?.error?.code;if(typeof c==='string'&&/^[A-Za-z][A-Za-z0-9_]{0,55}$/.test(c))code=' · '+c}catch{}
  throw failure('Community provider returned HTTP '+response.status+code)
 }
 let data;try{data=await response.json()}catch{throw failure('Community provider returned unreadable data')}
 if(data.model!==COMMUNITY_MODEL)throw failure('Unexpected model identity');
 return renderActivities(data?.choices?.[0]?.message?.content,task,topic,original);
}
