// Create standalone civilian academic assets from the current public source.
import {cpSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
const from=resolve('public'),to=resolve('preview-public');mkdirSync(to,{recursive:true});cpSync(from,to,{recursive:true});
const edit=(name,fn)=>{const p=join(to,name);writeFileSync(p,fn(readFileSync(p,'utf8')))};
edit('academic-data.js',s=>s.replace(/\['NDA \/ CDS & SSB',[\s\S]*?\n\]\],?\n/g,'').split('\n').filter(l=>!/\['NDA \/ CDS Academic'/.test(l)).join('\n'));
edit('academic.js',s=>s.replaceAll('Government & SSB Prep','Government Exam Prep').replace("['Government Exams','NDA / CDS & SSB'].includes(t[0])","t[0]==='Government Exams'").replace('SSB communication & reflection practice','Classroom communication & reflection').replace('These activities are not an official SSB assessment and do not predict selection.','These activities support civilian learning.').replace('B.Sc., SSC, NDA','B.Sc., SSC, GATE'));
edit('app.js',s=>s.replaceAll('Government & SSB Prep','Government Exam Prep'));
edit('prep.js',s=>s.replace("['Government Exams','NDA / CDS & SSB'].includes(meta[0])","meta[0]==='Government Exams'"));
edit('papers.js',s=>s.replace(/for\(let y=2026;y>=2014;y--\)for\(const s of \['I','II'\]\)\{[\s\S]*?\}\n/,'').split('\n').filter(l=>!/^\s*\['(?:nda-|cds-)/.test(l)).join('\n'));
edit('firebase-config.js',()=> 'export const firebaseConfig = {};\n');
edit('index.html',s=>s.replace('id="siteLogin"','id="siteLogin" hidden'));
console.log('Prepared standalone guest assets.');
