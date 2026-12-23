/* Publisher links, not copies of official papers. Archive rows are lookup targets. */
const paperUPSC='https://cms.upsc.gov.in/exam-documents/question-papers/';
const paperUPSCArchive='https://cms.upsc.gov.in/archived-exam-documents/question-papers/';
const paperEntries=[];
function addPaper(id,exam,year,title,subjects,kind,url,source){paperEntries.push({id,exam,year:String(year),title,subjects,kind,url,source})}
const directPapers=[
 ['ras-2024','RPSC RAS',2024,'RAS/RTS Preliminary examination','General Studies','https://rpsc.rajasthan.gov.in/Static/PreviousQuestionPaper/8554F13A-94F1-424A-9504-2419778F8FE4.pdf','RPSC'],
 ['ras-2023','RPSC RAS',2023,'RAS/RTS Preliminary examination','General Studies','https://rpsc.rajasthan.gov.in/Static/PreviousQuestionPaper/71EA929E-8711-4496-9DC3-B6E8FC358A08.pdf','RPSC'],
 ['ras-2021','RPSC RAS',2021,'RAS/RTS Preliminary examination','General Studies','https://rpsc.rajasthan.gov.in/Static/PreviousQuestionPaper/51F55D64-D9A6-42FF-BA45-6E1149126927.pdf','RPSC'],
 ['ras-2016','RPSC RAS',2016,'RAS/RTS Preliminary examination','General Studies','https://rpsc.rajasthan.gov.in/Static/PreviousQuestionPaper/A16BABD8-A7E5-485C-A43B-002792C42EFA.pdf','RPSC']
];
for(const [id,ex,y,t,s,u,p] of directPapers)addPaper(id,ex,y,t,s,'pdf',u,p||'UPSC');
for(const [id,ex,subject] of [['cse','UPSC Civil Services','Preliminary & Main papers'],['ese','UPSC Engineering Services','Engineering papers'],['ies','UPSC IES/ISS','Economics & statistics'],['geo','UPSC Geo-Scientist','Science papers']]){
 addPaper(id+'-current',ex,'Multiple',ex,subject,'collection',paperUPSC,'UPSC');
 addPaper(id+'-old',ex,'Multiple',ex+' — older papers',subject,'collection',paperUPSCArchive,'UPSC');
}
addPaper('gate-bulk','GATE','2007–2025','GATE previous-year paper archive','Engineering, technology & science subjects','collection','https://gate2026.iitg.ac.in/download.html','IIT Guwahati / GATE');
addPaper('gate-2026','GATE',2026,'GATE 2026 question papers and keys','All published subjects','collection','https://gate2026.iitg.ac.in/QPs-answer-keys.html','IIT Guwahati / GATE');
for(const e of ['SSC CGL','SSC CHSL','SSC JE'])addPaper(e.toLowerCase().replaceAll(' ','-'),e,'Multiple',e+' — official paper section','Visit the Previous Year Question Paper section; availability varies','collection','https://ssc.gov.in/','SSC');
addPaper('rpsc-archive','RPSC RAS','Multiple','RPSC previous question papers','Search by examination and year','collection','https://rpsc.rajasthan.gov.in/viewcommon?Slice=QP','RPSC');
addPaper('ibps-2024','IBPS',2024,'PO/MT Main information handout','Sample questions (not previous exam questions)','sample','https://www.ibps.in/wp-content/uploads/IBPS-MAIN-PO-MT-XIV-IH-Eng-2024.pdf','IBPS');
addPaper('ibps-2026','IBPS',2026,'PO/MT Main information handout','Sample questions (not previous exam questions)','sample','https://ibps.in/wp-content/uploads/IBPS-MAIN-PO-MT-XV-IH-Eng-2026.pdf','IBPS');
addPaper('ibps-policy','IBPS','Multiple','IBPS paper availability policy','Official FAQ; full previous papers are not published','info','https://www.ibps.in/faq/','IBPS');
addPaper('rrb-info','Railway exams','Multiple','Railway Recruitment Control Board','Official sources may provide candidate-specific response sheets; no complete public archive verified','info','https://rrcb.co.in/','RRCB');
const paperKinds={pdf:'Official PDF',archive:'Archive lookup',collection:'Official collection',sample:'Official sample',info:'Publisher information'};
// Verified publisher indexes, not copied question text or inferred PDF URLs.
const verifiedAcademicIndexes=[
 {exam:'JEE Advanced',start:2007,end:2026,subjects:'Physics, chemistry and mathematics · Paper 1 and Paper 2',url:'https://jeeadv.ac.in/archive.html',publisher:'IIT Delhi / JEE Advanced'},
 {exam:'IIT JAM',start:2012,end:2025,subjects:'Biotechnology, chemistry, geology, mathematics, statistics and physics; economics from 2021',url:'https://jam2026.iitb.ac.in/oldQP.html',publisher:'IIT Bombay / JAM'},
 {exam:'GATE',start:2007,end:2025,subjects:'Engineering, computing and science · subjects vary by year',url:'https://gate2026.iitg.ac.in/download.html',publisher:'IIT Guwahati / GATE'}
];
for(const index of verifiedAcademicIndexes){
 for(let y=index.end;y>=index.start;y--)addPaper(index.exam.toLowerCase().replaceAll(' ','-')+'-'+y,index.exam,y,index.exam+' '+y+' — publisher index',index.subjects,'collection',index.url,index.publisher);
}
addPaper('jam-2026','IIT JAM',2026,'JAM 2026 master papers and final keys','Seven subject papers and answer keys','collection','https://jam2026.iitb.ac.in/qpnkey26.html','IIT Bombay / JAM');
addPaper('jam-2027-downloads','IIT JAM','Multiple','JAM 2027 publisher downloads','2012–2026 archives are listed separately; this index lists recent question papers and keys','collection','https://www.jam.iitkgp.ac.in/download.html','IIT Kharagpur / JAM');
let paperFilters={exam:'',year:'',kind:'',query:'',review:'',limit:12};
const paperExams=[...new Set(paperEntries.map(p=>p.exam))];
const paperYears=[...Array.from({length:20},(_,i)=>String(2026-i)),'2007–2025','Multiple'];
function paperSelect(id,label,items,val,all){return '<label class="paper-field">'+esc(label)+'<select id="'+id+'"><option value="">'+esc(all)+'</option>'+items.map(([v,l])=>'<option value="'+esc(v)+'" '+(v===val?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>'}
function paperLibrary(){
 return title('Previous Year Papers','Find official academic question papers and collections by exam, year and subject.',btn('Analyze academic papers','insights','secondary'))+
 '<section class="card paper-intro"><div><h2>Official exam paper library</h2><p>Find GATE, JEE Advanced, IIT JAM and other academic papers by year. Year-index entries open the official publisher collection; select the paper there. Not every question or exam session is included.</p></div><div class="paper-source-actions"><a class="secondary" href="'+paperUPSC+'" target="_blank" rel="noopener noreferrer">UPSC papers ↗</a><a class="secondary" href="'+paperUPSCArchive+'" target="_blank" rel="noopener noreferrer">Older UPSC papers ↗</a></div></section>'+
 '<div class="stats">'+stat('▤','blue','Direct paper links',directPapers.length,'Publisher-hosted PDFs')+stat('▦','teal','Exam categories',paperExams.length,'Exam and archive sources')+stat('↻','','Academic year indexes','2007–2026','GATE, JEE and JAM')+stat('✓','orange','Study checklist','<span id="paperStudiedCount">0</span>','Saved on this device')+'</div>'+
 '<section class="card paper-panel"><div class="paper-filters">'+paperSelect('paperExam','Exam',paperExams.map(x=>[x,x]),paperFilters.exam,'All exams')+paperSelect('paperYear','Year',paperYears.map(x=>[x,x==='Multiple'?'Multiple years':x]),paperFilters.year,'All years')+paperSelect('paperKind','Resource type',Object.entries(paperKinds),paperFilters.kind,'All resource types')+paperSelect('paperReview','Study status',[['studied','Studied'],['not','Not studied']],paperFilters.review,'All statuses')+
 '<label class="paper-field paper-search">Search papers<input id="paperSearch" type="search" placeholder="Exam, subject or year…" value="'+esc(paperFilters.query)+'"></label></div><div id="paperResults" aria-live="polite">'+paperResults()+'</div></section>'+
 paperAttemptPanel()+
 '<p class="notice">Official PDFs open on the publisher’s website. Archive lookup entries are search targets, not individual verified PDFs. Sample handouts are marked separately. Paper availability and links may change; original interactive questions remain in Practice Tests.</p>';
}
function paperResults(){
 const f=paperFilters,q=f.query.toLowerCase().trim(),studied=state.paperStudied||{};
 const rows=paperEntries.filter(p=>(!f.exam||f.exam===p.exam)&&(!f.year||f.year===p.year||(p.year==='2007–2025'&&+f.year>=2007&&+f.year<=2025))&&(!f.kind||f.kind===p.kind)&&(!q||[p.exam,p.title,p.subjects,p.year,p.source].join(' ').toLowerCase().includes(q))&&(!f.review||(f.review==='studied'===Boolean(studied[p.id])))).sort((a,b)=>(parseInt(b.year)||0)-(parseInt(a.year)||0)||({pdf:0,collection:1,archive:2,sample:3,info:4}[a.kind]-{pdf:0,collection:1,archive:2,sample:3,info:4}[b.kind]));
 return '<div class="section-head paper-result-head"><h2>'+rows.length+' resources</h2><button class="link" id="paperClear">Clear filters</button></div>'+(rows.length?'<div class="paper-list">'+rows.slice(0,f.limit).map(p=>'<article class="paper-row"><div class="paper-main"><div class="paper-labels"><span class="paper-type '+p.kind+'">'+paperKinds[p.kind]+'</span><span>'+esc(p.source)+' · '+esc(p.year)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.subjects)+'</p>'+(p.kind==='archive'?'<small>Search this exam title in the official archive. If missing, check the other UPSC collection.</small>':'')+'</div><div class="paper-row-actions"><a class="primary" href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">'+(p.kind==='pdf'?'Open PDF':p.kind==='archive'?'Search archive':p.kind==='sample'?'View sample':'Open source')+' ↗</a>'+(p.kind==='archive'?'<button class="link" data-paper-copy="'+p.id+'">Copy exam title</button>':'')+'<button class="secondary paper-study" aria-pressed="'+Boolean(studied[p.id])+'" data-paper-study="'+p.id+'">'+(studied[p.id]?'✓ Studied':'Mark studied')+'</button></div></article>').join('')+'</div>'+(rows.length>f.limit?'<button class="secondary paper-more" id="paperMore">Show more resources ('+(rows.length-f.limit)+' remaining)</button>':''):'<p class="empty">No matching resources. Try another year, resource type or keyword.</p>');
}
function refreshPapers(){
 const result=document.getElementById('paperResults');if(!result)return;
 result.innerHTML=paperResults();document.getElementById('paperStudiedCount').textContent=Object.keys(state.paperStudied||{}).filter(k=>state.paperStudied[k]).length;
}
document.addEventListener('change',e=>{const map={paperExam:'exam',paperYear:'year',paperKind:'kind',paperReview:'review'};if(map[e.target.id]){paperFilters[map[e.target.id]]=e.target.value;paperFilters.limit=12;refreshPapers()}});
document.addEventListener('input',e=>{if(e.target.id==='paperSearch'){paperFilters.query=e.target.value;paperFilters.limit=12;refreshPapers()}});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.paperStudy){state.paperStudied=state.paperStudied||{};const id=b.dataset.paperStudy;if(state.paperStudied[id])delete state.paperStudied[id];else state.paperStudied[id]=true;save();refreshPapers();const next=document.querySelector('[data-paper-study="'+id+'"]');if(next)next.focus();toast(state.paperStudied[id]?'Marked as studied.':'Study mark removed.')}
 else if(b.dataset.paperCopy){const p=paperEntries.find(x=>x.id===b.dataset.paperCopy);try{await navigator.clipboard.writeText(p.title);toast('Exam title copied.')}catch{toast('Copy the exam title shown above.');}}
 else if(b.id==='paperMore'){paperFilters.limit+=12;refreshPapers()}
 else if(b.id==='paperClear'){paperFilters={exam:'',year:'',kind:'',query:'',review:'',limit:12};render()}
});
// Self-marked records for civilian exam papers, kept in the account's device-local state.
function paperAttemptPanel(){
 const sources=paperEntries.filter(p=>!['NDA','CDS'].includes(p.exam)&&['pdf','collection'].includes(p.kind));
 const attempts=state.paperAttempts||[];
 return '<section class="card paper-attempt" id="paperAttemptPanel"><h2>Record an official-paper study session</h2><p class="hint">Work through a civilian exam paper from its publisher, then record your own result using the answer key if available. This is a self-reported score, not automatic grading.</p><form id="paperAttemptForm" class="paper-attempt-form"><label class="paper-field">Paper source<select id="attemptSource" required>'+sources.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.title+' · '+p.year)+'</option>').join('')+'</select></label><label class="paper-field">Paper / subject (optional)<input id="attemptSubject" maxlength="80" placeholder="e.g. Computer Science 2024"></label><label class="paper-field">Total questions<input id="attemptTotal" type="number" min="1" max="500" value="20" required></label><label class="paper-field">Correct answers<input id="attemptCorrect" type="number" min="0" max="500" value="0" required></label><label class="paper-field">Minutes spent<input id="attemptMinutes" type="number" min="1" max="600" value="30" required></label><button class="primary" type="submit">Save result</button></form><div id="paperAttemptHistory">'+(attempts.length?attempts.slice(0,8).map(a=>'<div class="paper-attempt-row"><div><strong>'+esc(a.title)+'</strong><p>'+esc(a.subject||'Official paper')+' · '+esc(a.date)+' · '+a.minutes+' min</p></div><strong>'+a.correct+'/'+a.total+' · '+Math.round(a.correct/a.total*100)+'%</strong></div>').join(''):'<p class="empty">No paper-study sessions recorded yet.</p>')+'</div></section>';
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='paperAttemptForm')return;e.preventDefault();
 const source=paperEntries.find(p=>p.id===$('#attemptSource').value),total=Number($('#attemptTotal').value),correct=Number($('#attemptCorrect').value),minutes=Number($('#attemptMinutes').value);
 if(!source||!Number.isInteger(total)||total<1||total>500||!Number.isInteger(correct)||correct<0||correct>total||!Number.isInteger(minutes)||minutes<1||minutes>600){toast('Enter valid totals, correct answers and time.');return}
 state.paperAttempts||=[];state.paperAttempts.unshift({title:source.title+' · '+source.year,subject:$('#attemptSubject').value.trim(),total,correct,minutes,date:date()});state.paperAttempts=state.paperAttempts.slice(0,100);save();
 $('#paperAttemptPanel').outerHTML=paperAttemptPanel();toast('Official-paper study result saved locally.');$('#paperAttemptPanel').scrollIntoView({block:'nearest'});
});
