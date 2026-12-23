const json=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
const roles=['Software Developer','Data Scientist','Cloud / DevOps','HR / General'];
// Do not accept identifiers, contact information, uploaded text or interview responses.
export function cleanProfile(p={}){
 const history=(Array.isArray(p.history)?p.history:[]).filter(h=>h&&['Resume','Interview','Test'].includes(h.type)&&Number.isFinite(h.score)&&Number.isFinite(h.time)).slice(0,500).map(h=>({type:h.type,title:String(h.title||'Practice session').slice(0,120),score:Math.max(0,Math.min(100,Math.round(h.score))),date:String(h.date||'').slice(0,20),time:h.time}));
 return {name:'Student',target:roles.includes(p.target)?p.target:roles[0],history,checks:Object.fromEntries(Object.entries(p.checks||{}).filter(([k,v])=>roles.includes(k)&&Array.isArray(v)).map(([k,v])=>[k,[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<6))]]))};
}
export async function profileApi(request,env){
 const url=new URL(request.url),uid=request.headers.get('oai-authenticated-user-id');
 if(url.pathname==='/api/account/status'&&request.method==='GET'){
  // Read-only readiness probe; no user rows or private data are exposed.
  let databaseReady=false;
  try{if(env.DB){await env.DB.prepare('SELECT 1 AS ready FROM practice_profiles LIMIT 0').bind().first();databaseReady=true}}catch{}
  return json({signedIn:!!uid,uid:uid?'site-'+uid:null,phoneTesting:env.FIREBASE_PHONE_TESTING==='true',databaseReady});
 }
 if(!uid)return json({error:'Sign in to your Site account'},401);
 if(!env.DB)return json({error:'Database unavailable'},503);
 if(url.pathname!='/api/account/profile')return json({error:'Not found'},404);
 try{
  if(request.method==='GET'){
   const row=await env.DB.prepare('SELECT profile, revision FROM practice_profiles WHERE user_id = ?').bind(uid).first();
   return json({profile:row?cleanProfile(JSON.parse(row.profile)):null,revision:row?.revision||0});
  }
  if(request.method!=='PUT')return json({error:'Method not allowed'},405);
  if(request.headers.get('origin')!==url.origin)return json({error:'Cross-origin request refused'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'JSON required'},415);
  const reader=request.body?.getReader();if(!reader)return json({error:'Missing data'},400);
  let size=0,raw='',decoder=new TextDecoder();
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>160000){await reader.cancel();return json({error:'Request too large'},413)}raw+=decoder.decode(value,{stream:true})}
  let data;try{data=JSON.parse(raw+decoder.decode())}catch{return json({error:'Invalid JSON'},400)}
  if(!data?.profile||!Number.isSafeInteger(data.revision)||data.revision<0)return json({error:'Invalid profile or revision'},400);
  const p=cleanProfile(data.profile),body=JSON.stringify(p),rev=data.revision;
  const changed=rev===0?await env.DB.prepare('INSERT INTO practice_profiles(user_id,profile,revision) VALUES(?,?,1) ON CONFLICT(user_id) DO NOTHING RETURNING revision').bind(uid,body).first():await env.DB.prepare('UPDATE practice_profiles SET profile=?,revision=revision+1 WHERE user_id=? AND revision=? RETURNING revision').bind(body,uid,rev).first();
  return changed?json({profile:p,revision:changed.revision}):json({error:'Profile changed; retry synchronization'},409);
 }catch{ return json({error:'Database operation failed'},503); }
}
