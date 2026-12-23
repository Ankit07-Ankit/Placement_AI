// Student study tools. Only question identifiers and checklist marks are stored locally.
let revisionFilter='all',revisionTrack='',flashIndex=0,flashShown=false;
function resetPrepUI(){revisionFilter='all';revisionTrack='';flashIndex=0;flashShown=false}
function coachState(){if(!state.coach||typeof state.coach!=='object')state.coach={plans:{},review:{}};state.coach.plans||={};state.coach.review||={};return state.coach}
function reviewLibrary(){
 return [...Object.entries(questions).flatMap(([track,qs])=>qs.map((q,i)=>({id:'i-'+Object.keys(questions).indexOf(track)+'-'+i,type:'Interview',track,question:q[0],answer:q[1],keys:q[2]}))),...testBank.map((q,i)=>({id:'q-'+i,type:'MCQ',track:q[0],question:q[1],answer:q[2][q[3]],explanation:q[4],keys:[]}))];
}
function questionId(track,question,type='Interview'){return reviewLibrary().find(r=>r.track===track&&r.question===question&&r.type===type)?.id}
function recordReview(track,question,needsReview,type='Interview'){
 const id=questionId(track,question,type);if(!id)return;
 const review=coachState().review,old=review[id]||{};
 if(needsReview||old.saved||old.weak){review[id]={saved:!!old.saved,weak:!!needsReview};if(!review[id].weak&&!review[id].saved)delete review[id];save()}
}
function reviewCounts(){const entries=Object.values(coachState().review);return {weak:entries.filter(r=>r.weak).length,saved:entries.filter(r=>r.saved).length,total:entries.filter(r=>r.weak||r.saved).length}}
function bookmarkButton(id){if(!id)return '';let saved=!!coachState().review[id]?.saved;return '<button type="button" class="secondary bookmark-button" data-bookmark="'+esc(id)+'" aria-pressed="'+saved+'">'+(saved?'★ Saved':'☆ Save for revision')+'</button>'}
function toggleBookmark(id,b){if(!reviewLibrary().some(r=>r.id===id))return;const list=coachState().review,old=list[id]||{};list[id]={weak:!!old.weak,saved:!old.saved};if(!list[id].saved&&!list[id].weak)delete list[id];save();if(current==='revision'){flashIndex=0;flashShown=false;render()}else{b.setAttribute('aria-pressed',String(!old.saved));b.textContent=!old.saved?'★ Saved':'☆ Save for revision';toast(!old.saved?'Saved to your revision cards.':'Removed from saved questions.')}}
function planItems(track){
 const focus=road[track],meta=trackMeta(track),test=meta?meta[2]:track==='Data Scientist'?'AI / ML':track==='Cloud / DevOps'?'Cloud / DevOps':track==='HR / General'?'Verbal Ability':'Coding';
 return [
 meta&&meta[0]==='Government Exams'?['Choose your starting topics','Read the academic topic list and identify two subjects to strengthen.','exams','Open exam readiness hub','20 min']:['Know your starting point','Review your resume and choose two skills to improve.','resume','Review resume','20 min'],
 [focus[0]+' & '+focus[1],'Read reference answers and explain the key ideas without notes.','questions','Study questions','25 min'],
 ['Practice '+test,'Complete a short practice test, then read the explanations.','quiz','Start practice test','20 min',test],
 ['Build a project story','Use the STAR structure to describe one real project or teamwork experience.','toolkit','Open answer builder','20 min'],
 ['Track-focused practice interview','Answer a short set of questions aloud or in writing. Review the feedback after each.','interview','Start mock interview','25 min'],
 ['Review mistakes','Revisit saved or missed questions until you can explain the answer independently.','revision','Open revision','20 min'],
 ['Interview rehearsal','Try a second mock interview, prepare questions for the interviewer and review your checklist.','toolkit','Open final checklist','25 min']
 ];
}
function planProgress(){return coachState().plans[state.target]||[]}
function prepPlan(){
 const items=planItems(state.target),done=planProgress(),completed=items.filter((_,i)=>done.includes(i)).length,next=items.findIndex((_,i)=>!done.includes(i)),c=reviewCounts();
 return title('Preparation Plan','Build a manageable study routine around your target role. Explore the steps at your own pace.')+
 '<div class="card prep-banner"><div><span class="tag">7-step plan</span><h2>'+esc(state.target)+'</h2><p>'+(next<0?'Your plan is complete. Revisit questions whenever you need more practice.':'Your next step: '+esc(items[next][0]))+'</p><div class="prep-meter"><div class="progress"><div style="width:'+completed/7*100+'%"></div></div><strong>'+completed+' / 7 steps</strong></div></div><div class="form"><label for="prepRole">Target role</label><select id="prepRole">'+options(state.target)+'</select>'+ (next<0?btn('Review questions','revision'):'<button class="primary" data-plan-open="'+next+'">Continue preparation</button>')+'</div></div>'+
 '<div class="two prep-columns"><section class="card"><h2>Your study plan</h2>'+items.map((item,i)=>'<div class="plan-row"><label class="plan-checkbox"><input type="checkbox" data-plan-step="'+i+'" '+(done.includes(i)?'checked':'')+' aria-label="Mark step '+(i+1)+' complete"></label><div class="plan-detail"><small>Step '+(i+1)+' · '+item[4]+'</small><h3>'+esc(item[0])+'</h3><p>'+esc(item[1])+'</p><button class="link" data-plan-open="'+i+'">'+esc(item[3])+'</button></div>'+(done.includes(i)?'<span class="plan-done">Done</span>':'')+'</div>').join('')+'</section><div class="prep-side"><section class="card"><h2>Focus your revision</h2><div class="revision-summary"><strong>'+c.weak+'</strong><span>Questions to revisit</span></div><p>Missed test questions and interview answers with missed concepts are collected automatically.</p>'+btn('Review flashcards','revision','secondary')+'</section><section class="card"><h2>Interview toolkit</h2><p>Build a STAR answer, practise coding problems, and check your interview preparation.</p>'+btn('Open toolkit','toolkit','secondary')+'</section><section class="card"><h2>Practice tips</h2><ul class="coach-tips"><li>Explain ideas in your own words, rather than memorizing the reference answer.</li><li>Use real examples of projects and teamwork.</li><li>Make time for breaks and adjust the plan to suit your schedule.</li></ul></section></div></div>';
}
function openPlanStep(i){
 const item=planItems(state.target)[i];if(!item)return;
 if(item[2]==='quiz'&&item[5]){if(quizSession&&!quizSession.done){if(quizSession.cat===item[5]){navigate('quiz');return}if(!confirm('End the unfinished test and start this topic?'))return}current='quiz';startQuiz(item[5],5)}
 else if(item[2]==='interview'){if(session&&!session.done){if(session.track===state.target){navigate('interview');return}if(!confirm('End the unfinished interview and start this track?'))return}session={track:state.target,qs:shuffled(questions[state.target]).slice(0,Math.min(5,questions[state.target].length)),index:0,results:[],answer:'',feedback:null,timed:false,started:Date.now()};navigate('interview')}
 else {navigate(item[2]);if(item[2]==='questions'){$('#bankTrack').value=state.target;updateBank()}}
}
function reviewCards(){
 const list=coachState().review;
 let cards=reviewLibrary().filter(r=>revisionFilter==='all'?(list[r.id]?.saved||list[r.id]?.weak):revisionFilter==='saved'?list[r.id]?.saved:revisionFilter==='weak'?list[r.id]?.weak:true);
 if(revisionTrack)cards=cards.filter(r=>r.track===revisionTrack);
 return cards;
}
function revision(){
 const counts=reviewCounts(),cards=reviewCards();
 if(flashIndex>=cards.length)flashIndex=Math.max(0,cards.length-1);
 const card=cards[flashIndex],tracks=[...new Set(reviewLibrary().map(r=>r.track))];
 return title('Revision & Flashcards','Recall the answer before revealing it. Return to topics you find challenging.',btn('Browse question bank','questions','secondary'))+
 '<div class="stats profile-stats">'+stat('★','','Saved questions',counts.saved,'Your bookmarks')+stat('↻','orange','Needs revision',counts.weak,'Missed concepts or answers')+stat('▤','blue','Available flashcards',reviewLibrary().length,'All built-in questions')+'</div>'+
 '<div class="card revision-controls"><div class="revision-tabs" aria-label="Revision source">'+[['all','My revision'],['weak','Needs practice'],['saved','Saved'],['library','All questions']].map(([v,l])=>'<button class="secondary '+(revisionFilter===v?'selected':'')+'" data-revision-filter="'+v+'" aria-pressed="'+(revisionFilter===v)+'">'+l+'</button>').join('')+'</div><label class="revision-track">Topic <select class="select" id="revisionTrack"><option value="">All topics</option>'+tracks.map(t=>'<option '+(t===revisionTrack?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label></div>'+
 (card?'<section class="card flashcard"><div class="section-head"><span class="tag">'+esc(card.type)+' · '+esc(card.track)+'</span><span class="hint">Card '+(flashIndex+1)+' of '+cards.length+'</span></div><div class="flash-content"><p class="hint">Try answering without looking at the solution.</p><h2>'+esc(card.question)+'</h2>'+(flashShown?'<div class="flash-answer"><h3>Reference answer</h3><p>'+esc(card.answer)+'</p>'+(card.explanation?'<p>'+esc(card.explanation)+'</p>':'')+(card.keys.length?'<div>'+card.keys.map(k=>'<span class="tag">'+esc(k)+'</span>').join('')+'</div>':'')+'</div>':'<div class="flash-hidden">Answer hidden</div>')+'</div><div class="actions"><button class="primary" id="flipFlash">'+(flashShown?'Hide answer':'Reveal answer')+'</button>'+bookmarkButton(card.id)+(flashShown?'<button class="secondary" data-review-result="learned" data-card-id="'+card.id+'">I understand</button><button class="secondary" data-review-result="again" data-card-id="'+card.id+'">Review again</button>':'')+'</div><div class="flash-nav"><button class="secondary" id="prevFlash" '+(flashIndex===0?'disabled':'')+'>Previous card</button><button class="secondary" id="nextFlash" '+(flashIndex>=cards.length-1?'disabled':'')+'>Next card</button></div></section>':
 '<section class="card directory-empty"><span class="feature-icon">↻</span><h3>No matching revision cards</h3><p>Save a question, practise a test or study the complete library.</p><button class="primary" data-revision-filter="library">Browse all flashcards</button></section>')+
 '<p class="hint">Bookmarks, revision status and study-plan checkmarks stay on this device. Raw interview responses are not saved.</p>';
}
const codingExercises=[
 ['Reverse a string','Given a string, return the characters in reverse order.','Input: hello · Output: olleh','Think about indexing from the end.','Python: return text[::-1]','O(n) time and O(n) output space.'],
 ['Find the maximum','Return the largest number in a non-empty list.','Input: [3, 8, 1, 5] · Output: 8','Keep track of the largest value seen so far.','Python: return max(nums) or scan the list once.','O(n) time; O(1) extra space for the scan.'],
 ['Check a palindrome','Return whether a string reads the same forward and backward (case-sensitive).','Input: radar · Output: True','Compare characters from both ends.','Python: return text == text[::-1]','O(n) time; slicing uses O(n) extra space. Two pointers use O(1) extra space.'],
 ['Count character frequency','Return the frequency of each character in a string.','Input: aba · Output: {a: 2, b: 1}','Use a dictionary with a default count of zero.','Python: counts = {}; for c in text: counts[c] = counts.get(c, 0) + 1; return counts (write the loop on separate indented lines).','O(n) expected time, O(k) space for k distinct characters.'],
 ['Find two indices with a target sum','Given a list of integers and a target, return indices of two distinct elements that add up to the target, or None.','Input: [2, 7, 11, 15], target 9 · Output: [0, 1]','For each number, look for target minus that number in previously seen values.','Use a dictionary from value to index; check for the complement before recording the current value, then return the matching indices.','O(n) expected time and O(n) space.'],
 ['Binary search','Find the index of a target in a sorted list, or return -1.','Input: [1, 4, 7, 9], target 7 · Output: 2','Compare the middle element, then continue with the half that could contain the target.','Maintain inclusive left and right bounds; compute mid = (left + right) // 2; return mid on equality, otherwise move left to mid + 1 or right to mid - 1; return -1 when bounds cross.','O(log n) time, O(1) extra space for an iterative implementation.']
];
const interviewChecklist=['Review the role and its required skills','Prepare a short personal introduction','Practise explaining one project and your contribution','Prepare one teamwork or problem-solving STAR example','Complete a mock interview and review missed concepts','Prepare two questions for the interviewer','Check interview location or meeting link and required materials'];
function toolkit(){
 const checked=coachState().checklist||[];
 return title('Interview Toolkit','Prepare clear stories, practise coding and organize your final rehearsal.')+
 '<div class="two toolkit-grid"><section class="card form"><h2>STAR answer builder</h2><p>Structure a behavioral answer using a genuine experience. Use a project, coursework or teamwork example.</p><form id="starForm"><label for="starPrompt">Practice question</label><select id="starPrompt"><option>Describe a time you worked in a team.</option><option>Tell me about a problem you solved.</option><option>Describe a challenge you overcame.</option><option>How did you respond to feedback?</option></select>'+[['Situation','What was happening?'],['Task','What was your responsibility?'],['Action','What did you personally do?'],['Result','What changed or what did you learn?']].map(([k,p])=>'<label for="star'+k+'">'+k+'</label><textarea required maxlength="800" id="star'+k+'" placeholder="'+p+'"></textarea>').join('')+'<div class="actions"><button class="primary">Build practice answer</button></div></form><div id="starResult" hidden></div><p class="hint">Your text stays in this page and is not stored or sent to a server. Do not include personal contact details.</p></section>'+
 '<section class="card"><h2>Interview preparation checklist</h2><div class="section-head"><p class="hint">'+checked.length+' of '+interviewChecklist.length+' done</p></div><div class="progress"><div style="width:'+checked.length/interviewChecklist.length*100+'%"></div></div>'+interviewChecklist.map((t,i)=>'<label class="road-step"><input type="checkbox" data-interview-check="'+i+'" '+(checked.includes(i)?'checked':'')+'><span>'+esc(t)+'</span></label>').join('')+'<p class="hint">Use this as a self-check, not an assessment of hiring readiness.</p></section></div>'+
 '<section class="card coding-lab"><div class="section-head"><h2>Coding practice lab</h2><span class="tag">'+codingExercises.length+' exercises</span></div><p>Try solving each problem independently. Reveal hints and approaches after attempting the problem; code is not executed.</p>'+codingExercises.map((x,i)=>'<details class="bank-question"><summary><span class="bank-q"><small>Exercise '+(i+1)+'</small><strong>'+esc(x[0])+'</strong></span><span class="bank-expand" aria-hidden="true">+</span></summary><div class="bank-answer"><p>'+esc(x[1])+'</p><pre class="coding-example">'+esc(x[2])+'</pre><label for="code'+i+'">Your approach or pseudocode</label><textarea id="code'+i+'" placeholder="Write a solution or explain your logic…" rows="4"></textarea><details><summary>Show hint</summary><p>'+esc(x[3])+'</p></details><details><summary>Show solution approach</summary><p>'+esc(x[4])+'</p><p><strong>Complexity:</strong> '+esc(x[5])+'</p></details></div></details>').join('')+'</section>';
}
function timerText(){if(!session?.timed)return '';let secs=Math.max(0,Math.floor(((session.answeredAt||Date.now())-session.started)/1000));return String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0')}
setInterval(()=>{const el=document.getElementById('interviewTimer');if(el&&session?.timed)el.textContent=timerText()},1000);
function feedbackDetail(f){return '<div class="coach-feedback"><h3>Concepts recognized</h3><div>'+(f.found.length?f.found.map(k=>'<span class="tag matched">'+esc(k)+'</span>').join(''):'<span class="hint">None of the expected concepts matched yet.</span>')+'</div><h3>Concepts to revisit</h3><div>'+(f.miss.length?f.miss.map(k=>'<span class="tag missing">'+esc(k)+'</span>').join(''):'<span class="hint">All expected concepts matched.</span>')+'</div><p class="hint">This is automated text matching. Different but correct wording can be missed.</p></div>'}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.bookmark){toggleBookmark(b.dataset.bookmark,b);return}
 if(b.dataset.planOpen!==undefined){openPlanStep(+b.dataset.planOpen);return}
 if(b.dataset.revisionFilter){revisionFilter=b.dataset.revisionFilter;revisionTrack='';flashIndex=0;flashShown=false;render();return}
 if(b.id==='flipFlash'){flashShown=!flashShown;render()}
 else if(b.id==='prevFlash'){flashIndex=Math.max(0,flashIndex-1);flashShown=false;render()}
 else if(b.id==='nextFlash'){flashIndex++;flashShown=false;render()}
 else if(b.dataset.reviewResult){const id=b.dataset.cardId,old=coachState().review[id]||{};coachState().review[id]={saved:!!old.saved,weak:b.dataset.reviewResult==='again'};if(!coachState().review[id].weak&&!coachState().review[id].saved)delete coachState().review[id];save();flashShown=false;render();toast(b.dataset.reviewResult==='again'?'Added to revision queue.':'Marked as understood.')}
 else if(b.id==='retryAnswer'){session.feedback=null;session.answeredAt=null;session.started=Date.now();render()}
 else if(b.id==='retryMissed'){const missed=quizSession.qs.filter((q,i)=>quizSession.answers[i]!==q[3]);if(!missed.length)return;quizSession={cat:quizSession.cat,qs:shuffled(missed),index:0,answers:[],selected:null};render()}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='prepRole'){state.target=t.value;save();render()}
 else if(t.dataset.planStep!==undefined){const i=+t.dataset.planStep,done=new Set(planProgress());t.checked?done.add(i):done.delete(i);coachState().plans[state.target]=[...done];save();render()}
 else if(t.id==='revisionTrack'){revisionTrack=t.value;flashIndex=0;flashShown=false;render()}
 else if(t.dataset.interviewCheck!==undefined){const i=+t.dataset.interviewCheck,done=new Set(coachState().checklist||[]);t.checked?done.add(i):done.delete(i);coachState().checklist=[...done];save();const card=t.closest('.card');card.querySelector('.section-head .hint').textContent=done.size+' of '+interviewChecklist.length+' done';card.querySelector('.progress>div').style.width=done.size/interviewChecklist.length*100+'%'}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='starForm')return;e.preventDefault();
 const sections=['Situation','Task','Action','Result'],values=sections.map(k=>$('#star'+k).value.trim());if(values.some(v=>!v))return toast('Complete each STAR section.');
 const result=$('#starResult');result.hidden=false;result.innerHTML='<div class="feedback"><strong>'+esc($('#starPrompt').value)+'</strong>'+sections.map((k,i)=>'<p><b>'+k+':</b> '+esc(values[i])+'</p>').join('')+'<p class="hint">Read this aloud. Check that your contribution and result are clear, and include only accurate details.</p></div>';result.scrollIntoView({block:'nearest',behavior:'smooth'});
});
