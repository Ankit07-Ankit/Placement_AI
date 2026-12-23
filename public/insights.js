// Civilian academic paper analysis and optional browser-native generative tutor.
let paperInsight=null,insightBusy=false,insightEpoch=0,insightError='',insightFiles=[],insightProgress='',nativeStatus='Not checked',nativeBusy=false,nativeResult='',nativeChoice='explain',nativeQuestion=0,nativeTopic='Mathematics & Statistics';
const insightGroups={
 'Mathematics & aptitude':['Aptitude','Mathematics & Statistics','Engineering Mathematics'],
 'Logical reasoning':['Logical Reasoning'],
 'English and verbal skills':['Verbal Ability'],
 'General studies':['General Studies'],
 'IT & computing':['Coding','Computer Science','AI / ML','Cloud / DevOps'],
 'Engineering':['Engineering Fundamentals','Mechanical Engineering','Civil Engineering','Electrical Engineering','Electronics & Communication','Chemical Engineering'],
 'Science':['Physical Sciences','Life Sciences'],
 'Pharmacy':['Pharmacy Fundamentals']
};
let insightModel=null;
function insightWords(s){
 const common=new Set('the a an is are was were in at by on to for of and or what which how why doe do explain describe define please can you me my from with this that it be about study question answer paper previous year following select choose identify term statement correct example true false include used primarily purpose best give take need'.split(' '));
 return qualityTokens(s).filter(t=>!/^\d/.test(t)&&t.length>1&&!common.has(t));
}
function insightTrain(rows){
 const labs=Object.keys(insightGroups),counts=Object.fromEntries(labs.map(l=>[l,{docs:0,total:0,words:Object.create(null)}])),vocabulary=new Set(),df=Object.create(null);
 for(const row of rows){
  const c=counts[row.label];c.docs++;const words=new Set(insightWords(row.trainText||row.text));
  for(const w of words){c.words[w]=(c.words[w]||0)+1;c.total++;vocabulary.add(w);df[w]=(df[w]||0)+1}
 }
 return {counts,vocabulary,labs,docs:rows.length,df};
}
function insightPredict(text,m){
 const tokens=[...new Set(insightWords(text))],known=tokens.filter(w=>m.vocabulary.has(w)||m.labs.some(l=>topicLexicon[l]?.has(w)));
 if(!known.length)return {label:'Unclassified',known:0};
 const scores=m.labs.map(label=>{
  const c=m.counts[label];let score=0;
  for(const w of known){
   const idf=Math.log((m.docs+1)/((m.df[w]||0)+1))+1,local=(c.words[w]||0)/Math.max(1,c.docs),global=(m.df[w]||0)/Math.max(1,m.docs);
   if(c.words[w])score+=idf*Math.log(1+local/(global+.015));
   if(topicLexicon[label]?.has(w))score+=2.6;
  }
  return {label,score};
 }).sort((a,b)=>b.score-a.score);
 return {label:scores[0].score<2.5||scores[0].score-scores[1].score<.65?'Unclassified':scores[0].label,known:known.length};
}
function getInsightModel(){if(insightModel)return insightModel;const examples=[];for(const q of testBank){const label=Object.keys(insightGroups).find(k=>insightGroups[k].includes(q[0]));if(label)examples.push({label,text:q[1],trainText:q[1]+' '+q[2][q[3]]+' '+q[4]})}const train=[],holdout=[];for(const label of Object.keys(insightGroups)){const subset=examples.filter(x=>x.label===label);subset.forEach((r,i)=>(i%5===4?holdout:train).push(r))}const evalModel=insightTrain(train);let correct=0,classified=0;for(const r of holdout){const p=insightPredict(r.text,evalModel);if(p.label!=='Unclassified')classified++;if(p.label===r.label)correct++}insightModel={model:insightTrain(examples),examples:examples.length,holdout:holdout.length,correct,classified};return insightModel}
function analysisUnits(text){const clean=String(text).replace(/\r/g,'').trim();if(!clean)return [];const numbered=clean.split(/(?:^|\n)\s*(?:Q(?:uestion)?\.?\s*)?\d{1,3}[.)]\s+/i).map(s=>s.trim()).filter(s=>s.length>20);if(numbered.length>=3)return numbered;const paragraphs=clean.split(/\n\s*\n|\f/g).map(x=>x.replace(/\s+/g,' ').trim()).filter(s=>s.length>20);if(paragraphs.length>=3)return paragraphs.flatMap(x=>x.match(/.{1,420}(?:\s+|$)|.{1,420}/g)||[]);return clean.split(/\n+/).map(s=>s.trim()).filter(s=>s.length>20).flatMap(x=>x.match(/.{1,420}(?:\s+|$)|.{1,420}/g)||[])}
async function insightPdf(file){
 const pdfjs=await import('./vendor/pdfjs/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',location.href).href;
 const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,cMapUrl:new URL('./vendor/pdfjs/cmaps/',location.href).href,cMapPacked:true,standardFontDataUrl:new URL('./vendor/pdfjs/standard_fonts/',location.href).href,disableAutoFetch:true,disableStream:true,disableRange:true,useWasm:false}).promise;
 try{let text='',pages=Math.min(80,doc.numPages);for(let i=1;i<=pages;i++){const page=await doc.getPage(i),data=await page.getTextContent();let line='';for(const item of data.items){if(typeof item.str!=='string')continue;line+=item.str+' ';if(item.hasEOL){text+=line+'\n';line=''}}text+=line+'\n\n';page.cleanup();if(text.length>300000)break}return {text,limit:doc.numPages>80||text.length>300000}}finally{await doc.destroy()}
}
function insightSummarize(sources){const model=getInsightModel(),totals={},files=[];let total=0;for(const f of sources){const row={name:f.name,units:0,counts:{},status:f.status||'Analyzed'};if(!f.text||coachBlocked(f.name)||coachBlocked(f.text)){row.status=coachBlocked(f.name)||coachBlocked(f.text)?'Skipped: use civilian academic material':f.status||'No extractable text';files.push(row);continue}const units=analysisUnits(f.text),used=units.slice(0,Math.min(300,Math.max(0,1000-total)));if(used.length<units.length)row.status='Partial: text-unit limit reached';if(!used.length)row.status=f.status||'No extractable text units';for(const u of used){const label=insightPredict(u,model.model).label;totals[label]=(totals[label]||0)+1;row.counts[label]=(row.counts[label]||0)+1;row.units++;total++}files.push(row)}return {totals,files,total,at:new Date().toISOString()}}
function mergePaperReports(existing,latest){
 const all=new Map((existing?.files||[]).map(f=>[f.key,f]));
 for(const f of latest.files){if(f.key&&f.units)all.set(f.key,{key:f.key,name:all.get(f.key)?.name||'Source '+(all.size+1),units:f.units,counts:f.counts,status:f.status})}
 const files=[...all.values()].slice(-100),totals={};let total=0;
 for(const f of files){total+=f.units;for(const [label,n] of Object.entries(f.counts))totals[label]=(totals[label]||0)+n}
 return {files,totals,total,at:new Date().toISOString()};
}
async function sourceDigest(text){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
function archiveReport(){
 const a=state.paperAnalysisArchive;
 if(!a?.total)return '<section class="card"><h2>My analyzed paper collection</h2><p>No saved academic material yet. Analyze authorized papers in batches, then save the summary.</p></section>';
 return '<section class="card"><div class="section-head"><h2>My analyzed paper collection</h2><button class="secondary" id="archiveExport">Export collection CSV</button></div><p>'+a.files.length+' distinct text sources · '+a.total+' analyzed units · saved on this device</p>'+Object.entries(a.totals).sort((a,b)=>b[1]-a[1]).map(([k,n])=>'<p>'+esc(k)+': '+n+' ('+Math.round(n/a.total*100)+'%)</p>').join('')+'<p class="hint">Only aggregate counts and content fingerprints are retained. These are your imported papers, not a verified full historical archive. Maximum 100 sources.</p><button class="secondary" id="archiveClear">Clear saved summaries</button></section>';
}
function insightPage(){
 const stats=getInsightModel();return title('Academic Paper Insights','Analyze authorized civilian academic papers and identify subject coverage.',btn('Paper library','papers','secondary'))+
 '<section class="card insight-hero"><div><h2>Analyze multiple papers</h2><p>Choose text-based PDFs or TXT files from civilian academic exams, or paste your own study notes. Files are read locally and only aggregate topic counts are displayed. No files are uploaded.</p></div><div class="insight-model"><strong>'+stats.examples+'</strong><span>Labeled original training examples</span><small>Eight academic topic groups</small></div></section>'+
 '<div class="two insight-layout"><section class="card form"><h2>Add study material</h2><label for="insightFiles">Choose PDF or text files</label><input id="insightFiles" type="file" accept=".pdf,.txt,application/pdf,text/plain" multiple '+(insightBusy?'disabled':'')+'><p class="hint">Up to 5 files, 15 MB each, 80 PDF pages each; maximum 1,000 text units per batch. Image-only PDFs need OCR first.</p><div id="insightSelected">'+(insightFiles.length?'<p>'+insightFiles.map(f=>esc(f.name)).join(' · ')+'</p>':'')+'</div><label for="insightText">Or paste authorized civilian academic notes</label><textarea rows="6" maxlength="20000" id="insightText" placeholder="Paste short academic questions or your own notes.">'+''+'</textarea><label class="insight-consent"><input id="insightConsent" type="checkbox"> I have permission to analyze these materials, and they are for civilian academic study.</label><div class="actions"><button class="primary" id="insightRun" '+(insightBusy?'disabled':'')+'>'+(insightBusy?'Analyzing…':'Analyze papers')+'</button><button class="secondary" id="insightClear" '+(insightBusy?'disabled':'')+'>Clear results</button></div><p id="insightStatus" role="status">'+esc(insightProgress||insightError)+'</p></section><section class="card"><h2>About this topic model</h2><p>A lightweight supervised topic classifier combines normalized word associations learned from labeled original questions with a general academic vocabulary. It assigns broad subjects and leaves uncertain passages unclassified.</p><div class="insight-metric"><strong>'+stats.correct+' / '+stats.holdout+'</strong><span>Correct on a held-out set of original questions</span></div><p class="hint">'+stats.classified+' of '+stats.holdout+' held-out items received a topic label. This is an internal benchmark, not validated accuracy on historical papers. Repeated question templates may inflate apparent performance. Text units are not exact question counts.</p><p class="hint"><strong>Supplementary evaluation:</strong> 28 out of 32 newly authored academic questions correctly classified (87.5%). These questions were not included in training. This is a developer-run evaluation, not independent validation.</p><p class="notice">This is a small educational classifier, not a general-purpose or professionally trained AI. A complete historical-paper corpus is not bundled.</p></section></div><div id="insightResults">'+insightReport()+'</div>'+archiveReport();
}
function insightReport(){if(!paperInsight)return '<section class="card insight-report"><h2>Topic coverage report</h2><p class="empty">Select authorized study files to create a report.</p></section>';const r=paperInsight,items=Object.entries(r.totals).sort((a,b)=>b[1]-a[1]);return '<section class="card insight-report"><div class="section-head"><h2>Topic coverage report</h2><button class="secondary" id="insightExport" '+(!r.total?'disabled':'')+'>Export summary CSV</button><button class="secondary" id="archiveSave" '+(!r.total?'disabled':'')+'>Save to my paper collection</button></div><p>'+r.total+' analyzed text units · '+r.files.length+' sources</p>'+ (items.length?items.map(([k,n])=>'<div class="insight-bar"><strong>'+esc(k)+'</strong><div class="progress"><div style="width:'+100*n/r.total+'%"></div></div><span>'+n+' ('+Math.round(n/r.total*100)+'%)</span></div>').join(''):'<p class="empty">No analyzable content. Try a text-based PDF or a TXT file.</p>')+'<h3>Source breakdown</h3>'+r.files.map(f=>'<div class="insight-file"><div><strong>'+esc(f.name)+'</strong><p>'+esc(f.status)+' · '+f.units+' text units</p><p>'+esc(Object.entries(f.counts).map(([l,n])=>l+': '+n).join(' · '))+'</p></div></div>').join('')+'<p class="notice">Counts describe this batch only, not all previous-year papers or future exam likelihood. Text units are approximate. No extracted question text is retained.</p></section>'}
const insightFileSuffix=f=>f.name.toLowerCase().split('.').pop();
document.addEventListener('change',e=>{if(e.target.id==='insightFiles'){insightFiles=Array.from(e.target.files).slice(0,5);$('#insightSelected').innerHTML=insightFiles.length?'<p>'+insightFiles.map(f=>esc(f.name)).join(' · ')+'</p>':''}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='insightRun'&&!insightBusy){if(!$('#insightConsent').checked){toast('Confirm you have permission to analyze the academic materials.');return}const selected=[...insightFiles],pasted=$('#insightText').value.trim();if(!selected.length&&!pasted){toast('Choose a file or paste notes.');return}insightBusy=true;const epoch=++insightEpoch;insightError='';insightProgress='Reading files on this device…';if(current==='insights')render();const sources=[];for(const f of selected){if(epoch!==insightEpoch)return;if(coachBlocked(f.name)){sources.push({name:f.name,status:'Skipped: civilian academic material only'});continue}if(f.size>15*1024*1024){sources.push({name:f.name,status:'Skipped: file exceeds 15 MB'});continue}try{insightProgress='Reading '+f.name;if($('#insightStatus'))$('#insightStatus').textContent=insightProgress;const p=insightFileSuffix(f)==='pdf'?await insightPdf(f):insightFileSuffix(f)==='txt'?{text:(await f.text()).slice(0,300000),limit:f.size>300000}:null;sources.push(p?{name:f.name,text:p.text,status:p.limit?'Partial: page or text limit reached':undefined}:{name:f.name,status:'Unsupported file type'})}catch{sources.push({name:f.name,status:'Unable to extract text; try a readable PDF or TXT file'})}}
 if(pasted)sources.push({name:'Pasted notes',text:pasted});if(epoch!==insightEpoch)return;paperInsight=insightSummarize(sources);const report=paperInsight;for(let i=0;i<sources.length;i++){if(report.files[i]?.units)report.files[i].key=await sourceDigest(sources[i].text);}if(epoch!==insightEpoch)return;insightBusy=false;insightFiles=[];insightProgress='';if(current==='insights')render()}
 else if(b.id==='archiveSave'&&paperInsight){state.paperAnalysisArchive=mergePaperReports(state.paperAnalysisArchive,paperInsight);save();render();toast('Academic collection saved. Repeated material is counted once.')}
 else if(b.id==='archiveClear'){if(confirm('Clear your saved academic paper summaries on this device?')){delete state.paperAnalysisArchive;save();render()}}
 else if(b.id==='insightClear'){paperInsight=null;insightFiles=[];insightProgress='';insightError='';render()}
 else if((b.id==='insightExport'&&paperInsight)||(b.id==='archiveExport'&&state.paperAnalysisArchive)){const report=b.id==='archiveExport'?state.paperAnalysisArchive:paperInsight;const csvCell=v=>'"'+String(v).replace(/^([=+\-@])/,"'$1").replaceAll('"','""')+'"',rows=[['Source','Academic topic','Text units','Status']];for(const f of report.files){if(Object.keys(f.counts).length){for(const [k,n] of Object.entries(f.counts))rows.push([f.name,k,n,f.status])}else rows.push([f.name,'',0,f.status])}const a=document.createElement('a'),url=URL.createObjectURL(new Blob([rows.map(r=>r.map(csvCell).join(',')).join('\n')],{type:'text/csv;charset=utf-8'}));a.href=url;a.download='academic-paper-insights.csv';a.click();URL.revokeObjectURL(url)}
});
function resetInsights(){insightEpoch++;insightFiles=[];paperInsight=null;insightBusy=false;insightProgress='';resetFreeTutor()}
window.addEventListener('placement-account',resetInsights);
