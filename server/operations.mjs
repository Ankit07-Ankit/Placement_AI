// Owner-only aggregated service telemetry; no student data, hashes, raw
// profiles, timestamps per person or user identifiers in results.
const json=(obj,status=200)=>Response.json(obj,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
const bucket=n=>n<10?'Fewer than 10':String(Math.floor(n/10)*10)+'–'+String(Math.floor(n/10)*10+9);
export async function operationsApi(request,env){
 const uid=request.headers.get('oai-authenticated-user-id');
 const email=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
 const admin=typeof env.OPERATIONS_ADMIN_EMAIL==='string'?env.OPERATIONS_ADMIN_EMAIL.trim().toLowerCase():'';
 if(request.method!=='GET')return json({error:'Method not allowed'},405);
 if(!admin||!uid||!email||admin!==email)return json({authorized:false,error:'Owner sign-in required'},403);
 if(!env.DB)return json({authorized:true,databaseReady:false},503);
 try{
  // Query fixed service-wide aggregate only. Bucket small counts to limit
  // disclosure; do not query student profiles or individual request history.
  const since=new Date(Date.now()-6*86400000).toISOString().slice(0,10);
  const row=await env.DB.prepare('SELECT COUNT(*) AS count FROM tutor_requests WHERE day >= ?').bind(since).first();
  const n=Number(row?.count||0);
  return json({authorized:true,databaseReady:true,requestsLastSevenDays:bucket(n),note:'Approximate reserved inference requests, not successful responses or people.'});
 }catch{return json({authorized:true,databaseReady:false},503)}
}
