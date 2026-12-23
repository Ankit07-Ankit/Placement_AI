import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
execFileSync(process.execPath,['scripts/prepare-civilian-preview.mjs'],{stdio:'ignore'});
const child=spawn(process.execPath,['scripts/local-preview.mjs'],{env:{...process.env,PORT:'0',PREVIEW_PUBLIC_DIR:'preview-public',PLACEMENTAI_CONTAINER:'false'},stdio:['ignore','pipe','pipe']});
try{
 const base=await new Promise((resolve,reject)=>{let out='';const timer=setTimeout(()=>reject(Error('Preview did not start')),10000);child.once('exit',()=>{clearTimeout(timer);reject(Error('Preview exited'))});child.stdout.on('data',c=>{out+=c;const m=out.match(/http:\/\/127\.0\.0\.1:(\d+)/);if(m){clearTimeout(timer);resolve(m[0])}})});
 const html=await (await fetch(base+'/')).text();assert.match(html,/upgrade-core\.js/);
 assert.match(await (await fetch(base+'/firebase-config.js')).text(),/firebaseConfig = \{\}/);
 assert.equal((await fetch(base+'/api/account/status')).status,200);
 const unauthorized=await fetch(base+'/api/account/profile',{headers:{'oai-authenticated-user-id':'forged'}});assert.equal(unauthorized.status,401);
 const r=await fetch(base+'/api/tutor/generate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({task:'explain',question:0,communityConsent:true})});assert.equal(r.status,200);assert.equal((await r.json()).mode,'reference');
 assert.equal((await fetch(base+'/missing.js')).status,404);
 assert.doesNotMatch(readFileSync('preview-public/academic-data.js','utf8'),/NDA \/ CDS & SSB/);
 console.log('Standalone guest HTML, sanitized configuration, anonymous protection and reference-only tutor verified via HTTP.');
}finally{child.kill();}
