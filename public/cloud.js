// Verified Firebase accounts can sync only their own educational practice summaries.
let sdk, db, current = null, queue = Promise.resolve(), refreshQueued=false, lastRefresh=0;
const send = (name,detail)=>window.dispatchEvent(new CustomEvent(name,{detail}));
const storage = uid=>'placementai-account-'+uid;
const pendingKey = uid=>'placementai-pending-'+uid;
const roles=['Software Developer','Data Scientist','Cloud / DevOps','HR / General'];
function sanitized(value={}) {
  return {
    name: String(value.name||'Student').slice(0,60),
    target: roles.includes(value.target)?value.target:roles.includes(value.cloudTarget)?value.cloudTarget:roles[0],
    history: (Array.isArray(value.history)?value.history:[]).filter(h=>h&&['Resume','Interview','Test'].includes(h.type)&&Number.isFinite(h.score)&&Number.isFinite(h.time)).slice(0,500).map(h=>({type:h.type,title:String(h.title||'Practice session').slice(0,120),score:Math.max(0,Math.min(100,Math.round(h.score))),date:String(h.date||'').slice(0,20),time:h.time})),
    checks:Object.fromEntries(Object.entries(value.checks||{}).filter(([k,v])=>roles.includes(k)&&Array.isArray(v)).map(([k,v])=>[k,[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<6))]]))
  };
}
function readLocal(uid){try{return JSON.parse(localStorage.getItem(storage(uid))||'{}')}catch{return {}}}
function dirty(uid){try{return JSON.parse(localStorage.getItem(pendingKey(uid))||'null')}catch{return null}}
function mark(uid,kind){try{localStorage.setItem(pendingKey(uid),JSON.stringify({kind,stamp:Date.now()}))}catch{}}
function mergeHistory(a,b){const map=new Map();for(const h of [...a,...b])map.set([h.type,h.title,h.time,h.score].join('|'),h);return [...map.values()].sort((a,b)=>b.time-a.time).slice(0,500)}
function report(uid,label){if(current?.uid===uid)send('placement-sync-status',{label})}
function publish(uid,data){if(current?.uid!==uid)return;send('placement-cloud-profile',{uid,profile:data})}
function enqueue(uid,operation){
 const session=current;
 const job=queue.catch(()=>{}).then(async()=>{if(current!==session||!session||session.uid!==uid)return;await operation(session)});
 queue=job.catch(()=>{});return job;
}
async function reconcile(session){
 const uid=session.uid;
 if(session.site)return reconcileSite(session);
 const ref=sdk.doc(db,'practiceProfiles',uid);
 report(uid,'Syncing…');
 try{
   // Use a transaction to merge history and avoid wiping records saved on another device.
   const local=sanitized(readLocal(uid));
   const marker=dirty(uid);
   let final;
   await sdk.runTransaction(db,async tx=>{
     const snap=await tx.get(ref);
     const remote=snap.exists()?sanitized(snap.data()):null;
     if(marker?.kind==='reset') final=local;
     else if(!remote) final=local;
     else if(marker) final={...local,history:mergeHistory(local.history,remote.history)};
     else final={...remote,history:mergeHistory(local.history,remote.history)};
     const unchanged=remote&&JSON.stringify(final)===JSON.stringify(remote);
     if(!unchanged) tx.set(ref,{...final,updatedAt:sdk.serverTimestamp()});
   });
   if(current!==session)return;
   // A user may have made another change while the request was in flight.
   const latest=dirty(uid);
   if(JSON.stringify(latest)===JSON.stringify(marker)){localStorage.removeItem(pendingKey(uid));publish(uid,final);report(uid,'Cloud synced')}
   else report(uid,'Sync pending');
 }catch(e){report(uid,'Local only · sync unavailable')}
}
export async function initCloud(app){
 try{sdk=await import('./vendor/firebase/client.mjs');db=sdk.getFirestore(app);if(current&&!current.site)enqueue(current.uid,reconcile)}
 catch{if(current&&!current.site)report(current.uid,'Local only · sync unavailable')}
}
export function connectCloud(user){
 lastRefresh=0;
 current=user?.site?{uid:user.uid,site:true}:user?.emailVerified||user?.phoneNumber?{uid:user.uid}:null;
 if(!current){send('placement-sync-status',{label:'Guest · local data'});return}
 const uid=current.uid;
 if(!db&&!current.site){report(uid,'Local only · sync unavailable');return}
 enqueue(uid,reconcile);
}
window.addEventListener('placement-local-save',e=>{
 const {uid,reset}=e.detail||{};if(!current||uid!==current.uid)return;
 const existing=dirty(uid);mark(uid,reset||existing?.kind==='reset'?'reset':'change');report(uid,'Sync pending');
 if(db||current.site)enqueue(uid,reconcile);
});
window.addEventListener('placement-retry-sync',()=>{if(current&&(db||current.site))enqueue(current.uid,reconcile)});
// Refresh after returning to the page or recovering a connection. Coalesce
// visibility/focus events, avoid repeated writes, and never run for guests.
function refreshAccount(force=false){
 if(!current||(!db&&!current.site)||refreshQueued||navigator.onLine===false||document.visibilityState==='hidden')return;
 if(!force&&Date.now()-lastRefresh<15000)return;
 lastRefresh=Date.now();refreshQueued=true;
 enqueue(current.uid,reconcile).finally(()=>{refreshQueued=false}).catch(()=>{});
}
window.addEventListener('online',()=>refreshAccount(true));
window.addEventListener('focus',()=>refreshAccount());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshAccount()});


async function reconcileSite(session){
 const uid=session.uid;
 report(uid,'Syncing…');
 try{
  const local=sanitized(readLocal(uid)),marker=dirty(uid);
  for(let attempt=0;attempt<3;attempt++){
   if(current!==session)return;
   const response=await fetch('/api/account/profile',{cache:'no-store'});
   if(!response.ok)throw Error('Read failed');
   const {profile,revision}=await response.json(),remote=profile?sanitized(profile):null;
   let final=marker?.kind==='reset'||!remote?local:marker?{...local,history:mergeHistory(local.history,remote.history)}:{...remote,history:mergeHistory(local.history,remote.history)};
   // Names remain on-device with this provider.
   const payload={...final,name:'Student'};
   // An unchanged profile should not increment the cloud revision just because
   // the user returned to the tab. This also reduces database writes.
   if(remote&&JSON.stringify(payload)===JSON.stringify({...remote,name:'Student'})){
    if(JSON.stringify(dirty(uid))===JSON.stringify(marker)){
     localStorage.removeItem(pendingKey(uid));publish(uid,{...remote,name:local.name});report(uid,'Cloud synced · Site database');
    }else report(uid,'Sync pending');
    return;
   }
   const result=await fetch('/api/account/profile',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({profile:payload,revision})});
   if(result.status===409)continue;
   if(!result.ok)throw Error('Write failed');
   const saved=await result.json(); if(current!==session)return;
   if(JSON.stringify(dirty(uid))===JSON.stringify(marker)){
    localStorage.removeItem(pendingKey(uid));publish(uid,{...saved.profile,name:local.name});report(uid,'Cloud synced · Site database');
   }else report(uid,'Sync pending');
   return;
  }
  throw Error('Conflict');
 }catch{report(uid,'Local only · sync unavailable')}
}
