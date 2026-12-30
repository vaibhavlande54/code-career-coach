import {tracks,lessonCount,searchTracks,checkQuiz} from './lessons.mjs';
const $=id=>document.getElementById(id),el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const KEY='interview-coach-learning-v2';
const all=tracks.flatMap(t=>t.lessons.map(l=>({...l,track:t})));
let selected=all[0],visible=all,attempted={},local=false,chosenTrack='';
const guides={en:'Choose a language, read a short explanation and example, answer the quiz, then try the coding exercise in your own editor.',hi:'भाषा चुनें, उदाहरण और व्याख्या पढ़ें, प्रश्न का उत्तर दें और फिर अपने कोड एडिटर में अभ्यास करें।',mr:'भाषा निवडा, उदाहरण व स्पष्टीकरण वाचा, प्रश्नाचे उत्तर द्या आणि नंतर आपल्या कोड एडिटरमध्ये सराव करा.'};
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).filter(([id,a])=>all.some(l=>l.id===id)&&a&&Number.isFinite(a.attempts)&&a.attempts>=0)):{} }catch{return{}}}
attempted=read();$('saveProgress').checked=Object.keys(attempted).length>0;
function persist(){if($('saveProgress').checked){try{localStorage.setItem(KEY,JSON.stringify(attempted))}catch{}}}
function totals(){let vals=Object.values(attempted);$('mastered').textContent=vals.filter(v=>v.correct).length;$('attempts').textContent=vals.reduce((s,v)=>s+v.attempts,0);$('allCount').textContent=lessonCount}
function list(){const ts=searchTracks($('search').value,$('level').value).filter(t=>!chosenTrack||t.id===chosenTrack);visible=ts.flatMap(t=>t.lessons.map(l=>({...l,track:t})));$('trackList').replaceChildren();for(const t of ts){const group=el('section','','trackgroup');group.append(el('h3',t.name));for(const l of t.lessons){const b=el('button',(attempted[l.id]?.correct?'✓ ':'')+l.title,'lessonButton');b.type='button';b.setAttribute('aria-current',l.id===selected?.id?'true':'false');b.onclick=()=>{selected=visible.find(x=>x.id===l.id);render();list()};group.append(b)}$('trackList').append(group)}if(!visible.length){$('empty').hidden=false;$('lessonContent').hidden=true;return}if(!selected||!visible.some(l=>l.id===selected.id)){selected=visible[0];render()}$('empty').hidden=true;$('lessonContent').hidden=false}
function render(){$('studyTrack').textContent=selected.track.name;$('title').textContent=selected.title;$('explain').textContent=selected.explain;$('lessonLevel').textContent=selected.level;$('source').href=selected.track.source;$('code').textContent=selected.code;$('quizQuestion').textContent=selected.question;$('options').replaceChildren();$('quizFeedback').hidden=true;$('task').textContent=selected.task;$('tutorOutput').hidden=true;$('tutorQuestion').value='';selected.choices.forEach((c,i)=>{const b=el('button',c,'quizchoice');b.type='button';b.onclick=()=>{const r=checkQuiz(selected,i);const prior=attempted[selected.id]||{correct:false,attempts:0,missed:false};attempted[selected.id]={correct:prior.correct||r.correct,attempts:prior.attempts+1,missed:!r.correct};$('quizFeedback').textContent=(r.correct?'Correct! ':'Review: '+r.expected+'. ')+r.explanation;$('quizFeedback').className='message '+(r.correct?'related':'review');$('quizFeedback').hidden=false;for(const x of $('options').children)x.disabled=true;persist();totals();list()};$('options').append(b)});const idx=visible.findIndex(x=>x.id===selected.id);$('prev').disabled=idx<=0;$('next').disabled=idx<0||idx>=visible.length-1}
function move(delta){const i=visible.findIndex(x=>x.id===selected.id);if(visible[i+delta]){selected=visible[i+delta];render();list()}}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('weak').onclick=()=>{const l=all.find(q=>attempted[q.id]?.missed);if(!l){$('quizFeedback').textContent='No missed quiz recorded yet.';$('quizFeedback').hidden=false;return}chosenTrack='';$('search').value='';$('level').value='All';selected=l;list();render();tiles()};
$('search').oninput=()=>{chosenTrack='';list()};$('level').onchange=list;$('guideLang').onchange=()=>{$('instructionsText').textContent=guides[$('guideLang').value]};
$('saveProgress').onchange=()=>{if($('saveProgress').checked)persist();else{try{localStorage.removeItem(KEY)}catch{}}};
$('clearScores').onclick=()=>{if(confirm('Clear quiz progress on this device?')){attempted={};try{localStorage.removeItem(KEY)}catch{}totals();render();list()}};
if(['localhost','127.0.0.1'].includes(location.hostname)){fetch('/api/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(x=>{local=!!x?.local_coach;$('tutor').hidden=!local}).catch(()=>{})}
$('askTutor').onclick=async()=>{if(!local)return;const lesson=selected,question=$('tutorQuestion').value.trim()||'Explain this lesson with a new short example.',language=$('tutorLanguage').value.trim()||'English';$('askTutor').disabled=true;$('tutorOutput').textContent='Thinking locally…';$('tutorOutput').hidden=false;try{const r=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:lesson.track.name+' — '+lesson.title,question,language,reference:lesson.explain+'\n'+lesson.code,source:lesson.track.source})});const result=await r.json();if(selected.id===lesson.id)$('tutorOutput').textContent=result.feedback||result.error||'No response.'}catch{if(selected.id===lesson.id)$('tutorOutput').textContent='Local tutor unavailable.'}finally{$('askTutor').disabled=false}};
totals();list();render();

const colors=['#54a5ff','#f9a84f','#ffdc5c','#66a5ff','#72d0ff','#a4b0ff','#a992f5','#74e3e9','#ff9c79','#c69dff','#ff9876','#aeb3ff','#ff95ad','#7ce5c4','#70baff','#b3ec91','#ff9cbe','#60d4ff'];
const symbols=['Py','Jv','JS','TS','C','C++','C#','Go','Rs','Kt','Sw','PHP','Rb','SQL','R','$_','</>','D'];
function tiles(){
 $('trackGrid').replaceChildren();
 tracks.forEach((t,i)=>{
   const b=el('button','','tracktile');b.type='button';b.style.setProperty('--tileColor',colors[i]);b.setAttribute('aria-pressed',String(chosenTrack===t.id));b.setAttribute('aria-label','Study '+t.name);b.append(el('span',symbols[i],'tile-icon'),el('strong',t.name),el('small',t.lessons.length+' lessons'));
   b.onclick=()=>{chosenTrack=t.id;$('search').value=t.name;$('level').value='All';selected=all.find(l=>l.track.id===t.id);list();render();tiles();$('title').focus({preventScroll:true});$('title').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
   $('trackGrid').append(b);
 });
}
$('showAllTracks').onclick=()=>{chosenTrack='';$('search').value='';$('level').value='All';list();tiles()};
$('search').addEventListener('input',()=>{chosenTrack='';tiles()});
tiles();

if(globalThis.CoachAndroid&&typeof globalThis.CoachAndroid.openOfficialGuide==='function')$('source').addEventListener('click',e=>{e.preventDefault();globalThis.CoachAndroid.openOfficialGuide($('source').href)});
