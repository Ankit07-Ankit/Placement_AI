// Shared track selection, grouped academic navigation and exam learning tools.
const basicRoles=['Software Developer','Data Scientist','Cloud / DevOps','HR / General'];
const basicGroup=['Professional & IT'];
function isBasicRole(role){return basicRoles.includes(role)}
function trackMeta(role){return academicTracks.find(t=>t[1]===role)}
function trackOptions(selected){
 const groups=[...basicGroup,...new Set(academicTracks.map(t=>t[0]))];
 return groups.map(group=>'<optgroup label="'+esc(group)+'">'+(group===basicGroup[0]?basicRoles:academicTracks.filter(t=>t[0]===group).map(t=>t[1])).map(role=>'<option value="'+esc(role)+'" '+(role===selected?'selected':'')+'>'+esc(role)+'</option>').join('')+'</optgroup>').join('');
}
function questionCountOptions(count,quiz=false){const sizes=(quiz?[3,5,10,15,20]:[3,5,10,12,15,20]).filter(n=>n<=count);if(!sizes.includes(count))sizes.push(count);const preferred=sizes.includes(5)?5:sizes[0];return sizes.map(n=>'<option value="'+n+'" '+(n===preferred?'selected':'')+'>'+n+'</option>').join('')}
function quizTheme(cat){return /ML|Coding|Engineering/.test(cat)?'blue':/Pharmacy|Life|Physical/.test(cat)?'teal':/Aptitude|Mathematics/.test(cat)?'orange':''}
function quizIcon(cat){return /Pharmacy/.test(cat)?'✚':/Science/.test(cat)?'⚗':/Engineering/.test(cat)?'⌘':/Mathematics|Aptitude/.test(cat)?'∑':/Verbal|English/.test(cat)?'Aa':/Academic|Studies/.test(cat)?'▤':/Coding/.test(cat)?'⌘':'◇'}
function updateTrackCount(){const track=$('#track');if(!track)return;const count=questions[track.value].length+state.custom.filter(x=>x.role===track.value).length;$('#qCount').innerHTML=questionCountOptions(count);const label=$('#trackQuestionCount');if(label)label.textContent=count+' questions available for this track.'}
function updateQuizCount(){const category=$('#category');if(!category)return;const count=testBank.filter(q=>q[0]===category.value).length;$('#quizCount').innerHTML=questionCountOptions(count,true)}
function chooseTrack(role){if(!Object.hasOwn(roleSkills,role))return;state.target=role;save();navigate('prep')}
function subjectTracks(){
 const groups=[['Professional & IT',basicRoles.map(r=>[null,r,null,roleSkills[r]])],...([...new Set(academicTracks.map(t=>t[0]))].map(g=>[g,academicTracks.filter(t=>t[0]===g)]))];
 return title('Study & Exam Tracks','Choose your course, branch or exam focus to personalize your study plan and practice.')+
 '<div class="card track-current"><div><p class="hint">Current study track</p><h2>'+esc(state.target)+'</h2></div>'+btn('Continue my plan','prep')+'</div>'+
 '<div class="card form track-search"><label for="trackSearch">Search by course, branch or exam</label><input type="search" id="trackSearch" placeholder="e.g. Pharmacy, Civil, B.Sc., SSC, GATE"></div>'+
 '<div id="trackGroups">'+groups.map(([group,rows])=>'<section class="card track-group" data-track-group><div class="section-head"><h2>'+esc(group)+'</h2><span class="hint">'+rows.length+' tracks</span></div><div class="track-grid">'+rows.map(t=>{const role=t[1];return '<article class="track-card" data-track-card data-track-search="'+esc(group+' '+role+' '+t[3].join(' '))+'"><h3>'+esc(role)+'</h3><p>'+questions[role].length+' interview and oral-revision questions</p><div class="track-topics">'+t[3].slice(0,3).map(k=>'<span class="tag">'+esc(k)+'</span>').join('')+'</div><div class="actions"><button class="'+(role===state.target?'primary':'secondary')+'" data-choose-track="'+esc(role)+'">'+(role===state.target?'Continue plan':'Choose track')+'</button></div></article>'}).join('')+'</div></section>').join('')+'</div><p id="trackEmpty" class="empty" hidden>No tracks match your search.</p>'+
 '<div class="notice">These are foundational educational tracks, not official exam syllabi or a guarantee of recruitment or selection. Use Other Engineering Branches and custom questions for specializations not listed.</div>';
}
const discussionTopics=[
 ['Team project deadline','A student group has different ideas and a limited class-project deadline.','Discuss how to clarify goals, divide tasks fairly and include quieter members.'],
 ['Community problem','A school wants to reduce single-use plastic waste.','Discuss practical options, trade-offs, evidence and how students could evaluate results.'],
 ['Learning challenge','A group member is struggling to understand a shared topic.','Discuss how peers can offer respectful support and manage shared responsibilities.'],
 ['Public transport','A community is considering improving its public transportation.','Discuss accessibility, cost, environment and how to gather community views.']
];
function examPrep(){
 const examTracks=academicTracks.filter(t=>t[0]==='Government Exams');
 return title('Government Exam Prep','Academic foundations, reasoning and honest communication practice.')+
 '<section class="card exam-hero"><div><h2>Build a foundation for competitive exams</h2><p>Choose a study track, practise topic-based questions, and review mistakes. Questions are original educational exercises, not previous-year or official exam papers.</p></div>'+btn('Previous year papers','papers')+'</section>'+
 '<div class="features exam-grid">'+examTracks.map(t=>'<article class="card feature"><span class="feature-icon blue">▤</span><h3>'+esc(t[1])+'</h3><p>'+esc(t[3].slice(0,4).join(' · '))+'</p><button class="secondary" data-choose-track="'+esc(t[1])+'">Open preparation plan</button><button class="link" data-academic-quiz="'+esc(t[2])+'">Practise topic MCQs</button></article>').join('')+'</div>'+
 '<section class="card exam-ssb"><h2>Classroom communication & reflection</h2><p>Develop general interview skills through truthful self-description, respectful discussion, listening and reflection. These activities support civilian learning.</p><div class="two"><div><h3>Group discussion prompts</h3>'+discussionTopics.map(x=>'<details class="bank-question"><summary><strong>'+esc(x[0])+'</strong><span class="bank-expand" aria-hidden="true">+</span></summary><div class="bank-answer"><p>'+esc(x[1])+'</p><p>'+esc(x[2])+'</p></div></details>').join('')+'</div><div><h3>Personal interview practice</h3><ul class="coach-tips"><li>Introduce yourself honestly using your education and interests.</li><li>Describe a genuine example of teamwork or responsibility.</li><li>Reflect on something you are learning and a realistic next step.</li><li>Listen carefully, avoid rehearsed false stories, and make concise points.</li></ul><div class="actions">'+btn('STAR answer builder','toolkit','secondary')+btn('Interview practice','interview','secondary')+'</div></div></div></section>'+
 '<div class="notice">For exact exam structure, eligibility and dates, consult the relevant official examination notification. This workspace covers general education and civilian communication only.</div>';
}
document.addEventListener('input',e=>{if(e.target.id!=='trackSearch')return;const q=e.target.value.trim().toLowerCase();let total=0;for(const group of document.querySelectorAll('[data-track-group]')){let n=0;for(const card of group.querySelectorAll('[data-track-card]')){card.hidden=!card.dataset.trackSearch.toLowerCase().includes(q);if(!card.hidden)n++}group.hidden=n===0;total+=n}$('#trackEmpty').hidden=total!==0});
document.addEventListener('change',e=>{if(e.target.id==='track')updateTrackCount();if(e.target.id==='category')updateQuizCount()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.chooseTrack){chooseTrack(b.dataset.chooseTrack)}else if(b.dataset.academicQuiz){if(quizSession&&!quizSession.done){if(quizSession.cat===b.dataset.academicQuiz){navigate('quiz');return}if(!confirm('End the unfinished test and start this topic?'))return}current='quiz';startQuiz(b.dataset.academicQuiz,5)}});
