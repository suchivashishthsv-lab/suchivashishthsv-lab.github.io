(function(){
"use strict";
const D=window.AARAV_DEC28;
const root=document.getElementById("dec28-root");
if(!D||!window.SuchiChecker||!root){if(root)root.textContent="Could not load the lesson. Refresh this page.";return;}
const KEY="aarav-ela-dec28-v1";
const BASE_KEY="aarav-ela-adventure-v1";
const PORTAL_KEY="aarav-ela-portal-v1";
const E=x=>String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const initial=()=>({answers:{},attempts:{},words:{},ixl:{},done:[],tab:"classwork",updatedAt:null});
let state=initial();
try{const prev=JSON.parse(localStorage.getItem(KEY)||"null");if(prev&&typeof prev==="object")state={...initial(),...prev};}catch{}
state.answers=state.answers||{};state.attempts=state.attempts||{};state.words=state.words||{};state.ixl=state.ixl||{};state.done=Array.isArray(state.done)?state.done:[];
let page="home",tab=state.tab||"classwork",activeSet="simple",wordIndex=0,spellStage="look",spellError="",hintOpen={},toast="",toastTimer,spellText="";
const allSets=[...D.sets,...D.homework];
const allQuestions=allSets.flatMap(s=>s.questions||[]);
const allWriting=[...D.sets.flatMap(s=>s.writing||[]),...D.writing];
const questionById=Object.fromEntries(allQuestions.map(q=>[q.id,q]));
const writingById=Object.fromEntries(allWriting.map(w=>[w.id,w]));
const setById=Object.fromEntries(allSets.map(s=>[s.id,s]));
// Rotate choices deterministically so answer positions are varied without changing their meaning.
allQuestions.forEach(q=>{const n=[...q.id].reduce((sum,x)=>sum+x.charCodeAt(0),0)%q.options.length;if(n){q.options=q.options.slice(-n).concat(q.options.slice(0,-n));q.correct=(q.correct+n)%q.options.length;}});
const correct=q=>state.answers[q.id]===q.correct;
const correctCount=()=>allQuestions.filter(correct).length;
const setCorrect=s=>(s.questions||[]).filter(correct).length;
const wordMastered=()=>D.words.filter(w=>state.words[w.word]?.mastered).length;
const firstUnmastered=()=>{const x=D.words.findIndex(w=>!state.words[w.word]?.mastered);return x===-1?0:x;};
const wordByIndex=()=>D.words[wordIndex];
const readJSON=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")||{};}catch{return {};}};
const store=()=>{try{state.updatedAt=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
const notify=s=>{toast=s;const el=document.querySelector(".gram-toast");if(el)el.textContent=s;else render(false);clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast="";document.querySelector(".gram-toast")?.remove()},3600)};
function speak(text){if(!("speechSynthesis" in window))return notify("Read-aloud is unavailable in this browser.");speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.88;speechSynthesis.speak(u);}
function letters(text){if(!("speechSynthesis" in window))return notify("Letter audio is unavailable here.");speechSynthesis.cancel();[...text].forEach(letter=>{const u=new SpeechSynthesisUtterance(letter);u.lang="en-US";u.rate=.7;speechSynthesis.speak(u)})}
function goto(p){page=p;render();}
function progressbar(n,max){return '<div class="gram-progressbar" role="progressbar" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+(max?Math.min(100,100*n/max):0)+'%"></span></div>';}
function statBlock(symbol,n,label){return '<div><span>'+symbol+'</span><div><strong>'+n+'</strong><small>'+E(label)+'</small></div></div>';}
function home(){
const done=D.sets.filter(s=>state.done.includes(s.id)).length,doneQ=correctCount(),totalQ=allQuestions.length;
const homeSet=D.sets.find(s=>!state.done.includes(s.id))||D.sets[0];
const items=tab==="classwork"?D.sets:D.homework;
return '<section class="gram-hero"><div><small>28 DECEMBER 2026 · GRADE 5 ENGLISH</small><h1>Welcome to the<br>Grammar Time Machine!</h1><p>Travel between past, present and future, master tricky verb forms and collect twenty brand-new vocabulary words.</p><div class="actions"><button class="gram-button" data-action="open-set" data-set="'+homeSet.id+'">⏰ Start grammar practice</button><button class="gram-outline" data-action="words">📚 Explore 20 words</button></div></div><div class="clock">⏰📖</div></section>'+
'<section class="gram-stats">'+statBlock("🌟",done+"/6","Grammar sets completed")+statBlock("📚",wordMastered()+"/20","Vocabulary words mastered")+statBlock("✅",doneQ+"/"+totalQ,"Practice questions correct")+'</section>'+
'<div class="gram-section-title"><h2>28 December lesson</h2><p>One detailed grammar topic, separated into clear subtopics and independent homework.</p></div>'+
'<div class="gram-tab" role="tablist"><button role="tab" aria-selected="'+(tab==="classwork")+'" data-tab="classwork">📕 Classwork sets</button><button role="tab" aria-selected="'+(tab==="homework")+'" data-tab="homework">🏠 Homework assignments</button></div>'+
'<section class="gram-banner"><span>🌱</span><div><strong>20 new vocabulary words</strong><small>Look, hear, say, cover, spell and use each word in a sentence.</small></div><button class="gram-button gram-mini" data-action="words">Open word bank</button></section>'+
'<section class="gram-cards">'+items.map((s,i)=>'<button class="gram-set" data-action="open-set" data-set="'+s.id+'"><span>'+s.icon+'</span><span class="copy"><strong>'+E(s.title)+'</strong><small>'+E(s.subtitle)+'</small><em>'+setCorrect(s)+' / '+s.questions.length+' correct'+(s.duration?' · '+E(s.duration):"")+'</em></span><span class="state">'+(state.done.includes(s.id)?"✓ Done":"Start")+'</span></button>').join("")+'</section>'+
(tab==="homework"?'<section class="gram-banner"><span>✍️</span><div><strong>Homework Writing Studio</strong><small>Three independent writing tasks with highlighted Student Response and five-part feedback.</small></div><button class="gram-button gram-mini" data-action="homework-writing">Start writing</button></section>':'<section class="gram-banner"><span>🏆</span><div><strong>Grammar Mastery: 10-question challenge</strong><small>Set 6 checks everything from irregular verbs to tense consistency.</small></div><button class="gram-button gram-mini" data-action="open-set" data-set="challenge">Open challenge</button></section>')+
'<section class="gram-passage" style="margin-top:16px"><strong>📅 Earlier lessons are safe.</strong><p style="font-size:12px;color:#6b8774;margin:7px 0">Your 20 December Word Detective and earlier chapters remain available on the main homepage. The new 28 December practice has its own saved progress.</p><a href="./" class="gram-outline" style="display:inline-block;text-decoration:none">← Back to all lessons</a></section>';
}
function setPage(){
const s=setById[activeSet];if(!s)return home();
const isLesson=!!s.notes,isHomework=!isLesson;
const qs=s.questions||[];
const n=setCorrect(s),w=s.writing?.[0];
const notes=(s.notes||[]).map(x=>'<li>'+E(x)+'</li>').join("");
const exam=s.example;
const first=qs.slice(0,Math.ceil(qs.length/2)),second=qs.slice(Math.ceil(qs.length/2));
const skill= D.skills[s.skill||"simple"];
return '<button class="gram-back" data-action="home">‹ Back to '+(isHomework?"Homework":"Classwork")+' sets</button>'+
'<section class="gram-heading"><span>'+s.icon+'</span><div><small>28 DECEMBER · '+(isHomework?"HOMEWORK":"CLASSWORK")+(s.level?" · "+E(s.level):"")+'</small><h1>'+E(s.title)+'</h1><p>'+E(s.subtitle)+(s.duration?" · "+E(s.duration):"")+'</p></div></section>'+
progressbar(n,qs.length)+'<div class="gram-points"><span>✅ '+n+'/'+qs.length+' correct</span><span>✏️ '+(w?"1 writing response":"Mixed practice")+'</span><span>🎯 Target: complete every question</span></div>'+
'<div class="gram-topics">'+(isLesson?'<section class="gram-note"><h3>📖 Short, clear lesson notes</h3><p>'+E(s.intro)+'</p><ul>'+notes+'</ul></section>':'<section class="gram-note"><h3>🏠 Homework instructions</h3><p>'+E(s.note)+'</p></section>')+
(isLesson?videoCard(s.video):"")+
(exam?'<section class="gram-example"><h3>✅ Fully solved example</h3><p class="bad"><b>Needs fixing:</b> '+E(exam.bad)+'</p><p class="good"><b>Correct version:</b> '+E(exam.good)+'</p><p><b>Why:</b> '+E(exam.why)+'</p></section>':"")+
'<div class="gram-section-title"><h2>🎯 Guided and independent practice</h2><p>Choose an answer. Use the hint if needed, then try again.</p></div>'+
first.map((q,i)=>question(q,i)).join("")+
ixlCard(skill,s.skill||"simple")+
second.map((q,i)=>question(q,Math.ceil(qs.length/2)+i)).join("")+
(w?'<div class="gram-section-title"><h2>✍️ Written explanation</h2><p>Write in your own words. After checking, revise using the five feedback boxes.</p></div>'+writeCard(w):"")+
'<section class="gram-score"><div><strong>'+n+' / '+qs.length+' correct in this set</strong><span>All practice is saved on this browser</span></div><button class="gram-button gram-mini" data-action="complete-set" data-set="'+s.id+'">'+(state.done.includes(s.id)?"✓ Completed":"Mark set complete")+'</button></section>'+
'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="gram-outline" data-action="home">← Lesson dashboard</button>'+(isLesson&&D.sets.indexOf(s)<D.sets.length-1?'<button class="gram-button" data-action="open-set" data-set="'+D.sets[D.sets.indexOf(s)+1].id+'">Next grammar set →</button>':"")+'</div></div>';
}
function videoCard(which){
const vid=D.videos[which];if(!vid)return "";
return '<section class="gram-resource gram-video"><span>🎬</span><div class="info"><h3>'+E(vid.title)+'</h3><p>'+E(vid.provider)+' · '+E(vid.length)+' · '+E(vid.description)+'</p><a href="'+E(vid.url)+'" target="_blank" rel="noreferrer">▶ Watch video lesson ↗</a></div></section>';
}
function ixlCard(skill,key){
if(!skill)return "";
const x=state.ixl[key]||{};
return '<section class="gram-ixl"><div class="gram-resource"><span>💻</span><div class="info"><h3>IXL practice break</h3><p>Grade 5 · '+E(skill.code)+' · '+E(skill.name)+'</p><a href="'+E(skill.url)+'" target="_blank" rel="noreferrer">Open direct IXL skill ↗</a></div></div><div class="score-fields"><label>Questions Answered<input type="number" min="0" max="999" data-ixl="'+key+'" data-field="answered" inputmode="numeric" value="'+E(x.answered||"")+'" placeholder="15"></label><label>SmartScore<input type="number" min="0" max="100" data-ixl="'+key+'" data-field="score" inputmode="numeric" value="'+E(x.score||"")+'" placeholder="80"></label></div></section>';
}
function question(q,i){
const has=Object.prototype.hasOwnProperty.call(state.answers,q.id),selection=state.answers[q.id],isRight=correct(q);
return '<article class="gram-question" id="q-'+E(q.id)+'"><small>QUESTION '+(i+1)+'</small><h3>'+E(q.prompt)+'</h3><div class="gram-answers">'+q.options.map((o,j)=>'<button data-q="'+E(q.id)+'" data-ans="'+j+'" class="'+(has&&selection===j?(isRight?"good":"bad"):"")+'" '+(isRight?"disabled":"")+'><b>'+String.fromCharCode(65+j)+'</b>'+E(o)+(has&&selection===j?(isRight?" ✓":" ↻"):"")+'</button>').join("")+'</div>'+
(has?'<div class="gram-feedback '+(isRight?"":"warn")+'"><strong>'+(isRight?"Great! You found the correct tense.":"Not yet. Check the time clue and try again.")+'</strong><p>'+E(isRight?q.explanation:"Use the hint or read the notes again. You can choose another answer.")+'</p></div>':"")+
'<button class="gram-hint" data-hint="'+E(q.id)+'">💡 '+(hintOpen[q.id]?"Hide hint":"Need a hint?")+'</button>'+(hintOpen[q.id]?'<div class="gram-hintbox">'+E(q.hint)+'</div>':"")+'</article>';
}
function writeCard(w){
return window.SuchiChecker.render({source:"dec28",id:w.id,question:w.prompt,guide:w.guide,starter:w.starter,sample:w.sample});
}
function writingsPage(){
const attempts=D.writing.filter(x=>window.SuchiChecker.attempts("dec28:"+x.id)>0).length;
return '<button class="gram-back" data-action="home">‹ Back to homework</button><section class="gram-heading"><span>📝</span><div><small>28 DECEMBER · HOMEWORK</small><h1>Writing Studio</h1><p>Three longer responses. Every answer has the universal Suchistyle checker.</p></div></section>'+
'<div class="gram-banner"><span>✍️</span><div><strong>'+attempts+' of 3 responses checked</strong><small>Draft → Check My Answer → Read feedback → Revise → Check Again</small></div></div>'+
'<div class="gram-topics">'+D.writing.map(writeCard).join("")+'</div>';
}
function wordsPage(){
return '<button class="gram-back" data-action="home">‹ Back to lesson</button><section class="gram-heading"><span>📚</span><div><small>28 DECEMBER · VOCABULARY</small><h1>20 new Grade 5 words</h1><p>Word meanings, spelling chunks, example sentences, audio and practice.</p></div></section>'+
progressbar(wordMastered(),20)+'<div class="gram-banner"><span>🧠</span><div><strong>'+wordMastered()+' / 20 words mastered</strong><small>Follow the Look → Hear → Say → Cover → Spell steps to master a word.</small></div><button class="gram-button gram-mini" data-action="spell" data-index="'+firstUnmastered()+'">Start spelling</button></div>'+
'<div class="gram-words">'+D.words.map((w,i)=>'<article class="gram-word"><small>WORD '+(i+1)+' OF 20 '+(state.words[w.word]?.mastered?" · ✓ MASTERED":"")+'</small><h3>'+E(w.word)+'</h3><div class="parts">'+w.parts.map(part=>'<span>'+E(part)+'</span>').join("")+'</div><p><strong>Meaning:</strong> '+E(w.meaning)+'</p><p><strong>Example:</strong> '+E(w.example)+'</p><p><strong>Remember:</strong> '+E(w.memory)+'</p><div class="buttons"><button data-action="speak" data-index="'+i+'">🔊 Hear</button><button data-action="spell" data-index="'+i+'">'+(state.words[w.word]?.mastered?"Review spelling":"Practice spelling")+'</button></div></article>').join("")+'</div>';
}
function spellingPage(){
const x=wordByIndex();if(!x)return wordsPage();
const count=wordMastered(),success=spellStage==="mastered";
return '<button class="gram-back" data-action="words">‹ Word Bank</button><div style="display:flex;justify-content:space-between;gap:12px;font-weight:900;font-size:12px"><span>✍️ Learn your 20 new words</span><span>Word '+(wordIndex+1)+' of 20</span></div>'+progressbar(count,20)+
'<section class="gram-spell"><span class="badge">'+(spellStage==="look"?"👀 LOOK + 🔊 HEAR + 🗣️ SAY":spellStage==="cover"?"🙈 COVER + ✏️ SPELL":"✅ WORD MASTERED")+'</span>'+
(spellStage==="cover"?'<div class="wordbig" style="color:#8eab98;letter-spacing:7px">••••••••</div>':'<div class="wordbig">'+E(x.word)+'</div>')+
(spellStage==="look"?'<div class="parts">'+x.parts.map(s=>'<span>'+E(s)+'</span>').join("")+'</div>':'')+
'<p>'+E(x.meaning)+'</p>'+
(spellStage==="look"?'<div class="remember"><b>Remember:</b> '+E(x.memory)+'<br><b>Example:</b> '+E(x.example)+'</div>':'')+
'<div class="toolrow"><button class="gram-button gram-mini" data-action="hear-word">🔊 Hear word</button><button class="gram-outline gram-mini" data-action="hear-letters">🔠 Hear letters</button></div>'+
(spellStage==="look"?'<div class="gram-banner" style="text-align:left"><span>🗣️</span><div><strong>Say the word aloud</strong><small>Read each spelling chunk, then say every letter while you look.</small></div></div><button class="gram-button" data-action="cover">I said it aloud — cover the word</button>':"")+
(spellStage==="cover"?'<label style="font-size:12px;font-weight:900;display:block;margin:14px 0 6px" for="spelling-entry">Type the word from memory</label><input id="spelling-entry" class="spell-entry" value="'+E(spellText)+'" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="Type here...">'+(spellError?'<p class="error">'+E(spellError)+'</p>':'')+'<button class="gram-button" data-action="check-spell">Check spelling ✓</button><div class="toolrow"><button class="gram-outline gram-mini" data-action="look-again">👀 Look again</button><button class="gram-outline gram-mini" data-action="next-word">Skip →</button></div>':"")+
(success?'<div class="gram-banner" style="text-align:left"><span>🌟</span><div><strong>Correct spelling!</strong><small>That word is now saved as mastered.</small></div></div><button class="gram-button" data-action="next-word">'+(wordIndex===19?"Finish word practice":"Next word →")+'</button>':"")+'</section>';
}
function reportPage(){
const answered=correctCount(),total=allQuestions.length;
const writingRecords=Object.values(window.SuchiChecker.records()).filter(r=>r.source==="dec28");
const attempted=writingRecords.filter(r=>r.attempts?.length).length;
return '<button class="gram-back" data-action="home">‹ Back to lessons</button><section class="gram-heading"><span>🏅</span><div><small>28 DECEMBER · MY PROGRESS</small><h1>My grammar report</h1><p>Saved locally on this device. Download a backup to keep your work.</p></div></section>'+
'<section class="gram-stats">'+statBlock("✅",answered+"/"+total,"Correct questions")+statBlock("📚",wordMastered()+"/20","Words mastered")+statBlock("✍️",attempted+"/9","Writing tasks checked")+'</section>'+
'<section class="gram-report"><h3>Classwork and homework sets</h3><div class="gram-list">'+allSets.map(s=>'<div><strong>'+E(s.title)+'</strong><span>'+setCorrect(s)+' / '+s.questions.length+' · '+(state.done.includes(s.id)?"✓ Done":"Open")+'</span></div>').join("")+'</div></section>'+
'<section class="gram-report"><h3>IXL SmartScores</h3><div class="gram-list">'+Object.keys(D.skills).map(k=>'<div><strong>'+E(D.skills[k].name)+'</strong><span>'+E(state.ixl[k]?.answered||"0")+' questions · '+E(state.ixl[k]?.score||"—")+' SmartScore</span></div>').join("")+'</div></section>'+
'<section class="gram-report"><h3>Keep your progress safe</h3><p>Answers and the detailed writing-checker history are saved only in this browser. They do not automatically sync between devices. Use Download backup or Restore backup.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="gram-button gram-mini" data-action="export">↓ Download full backup</button><button class="gram-outline gram-mini" data-action="import">↑ Restore backup</button><input id="import-file" type="file" hidden accept=".json,application/json"></div></section>';
}
function shell(body){
return '<div class="gram-page"><header class="gram-top"><a class="brand" href="./">🌿 Suchi-ed • Aarav</a><div style="display:flex;align-items:center;gap:9px">'+(window.SuchiChecker.teacherLink?.()||"")+'<span class="date">28 DEC 2026</span></div></header>'+body+'<div class="gram-footer">🦊 Every careful revision makes your writing stronger. · Suchistyle · Grade 5 English</div></div>'+(toast?'<div class="gram-toast" role="status">'+E(toast)+'</div>':"");
}
function render(top=true){
const oldY=window.scrollY;
const b=page==="home"?home():page==="set"?setPage():page==="words"?wordsPage():page==="spelling"?spellingPage():page==="writing"?writingsPage():reportPage();
root.innerHTML=shell(b);
if(top)window.scrollTo({top:0,behavior:"instant"});else window.scrollTo({top:oldY,behavior:"instant"});
}
function openSet(id){if(!setById[id])return;activeSet=id;page="set";render();}
function finishSet(id){
const s=setById[id];if(!s)return;
const n=setCorrect(s),needsWrite=!!s.writing?.length,checked=!needsWrite||s.writing.every(w=>window.SuchiChecker.attempts("dec28:"+w.id)>0);
if(n<s.questions.length)return notify("Answer the remaining "+(s.questions.length-n)+" question(s) correctly before completing this set.");
if(!checked)return notify("Check your written explanation at least once before marking this set complete.");
if(!state.done.includes(id)){state.done.push(id);store();}
render(false);notify("Great work! Set complete. 🎉");
}
function submitSpell(){
const item=wordByIndex();if(!item)return;
const typed=document.getElementById("spelling-entry")?.value.trim().toLowerCase()||"";
if(typed===item.word.toLowerCase()){
 state.words[item.word]={...(state.words[item.word]||{}),mastered:true,completedAt:new Date().toISOString()};
 store();spellStage="mastered";spellError="";spellText="";render(false);notify("Correct! Word mastered. 🌟");
}else{spellError=typed?"Not quite. Listen to the letters or look at the word again.":"Type your spelling before checking.";spellText=typed;render(false);}
}
function openWord(i){wordIndex=Math.max(0,Math.min(19,i));spellStage="look";spellError="";spellText="";page="spelling";render();}
function nextWord(){
if(wordIndex>=19){page="words";render();notify("Word practice complete. You can review any word!");}
else openWord(wordIndex+1);
}
function exportBackup(){
const bundle={version:4,dec28:state,checker:readJSON(window.SuchiChecker.saveKey),portal:readJSON(PORTAL_KEY),legacy:readJSON(BASE_KEY),exportedAt:new Date().toISOString()};
const blob=new Blob([JSON.stringify(bundle,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob);
const a=document.createElement("a");a.href=url;a.download="aarav-ela-28dec-full-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);notify("All lesson and writing records downloaded. ✓");
}
async function importBackup(file){
if(!file)return;
try{
const obj=JSON.parse(await file.text());if(!obj.dec28||typeof obj.dec28.answers!=="object"||!obj.dec28.words)throw Error("not valid");
state={...initial(),...obj.dec28};store();
if(obj.checker&&typeof obj.checker.responses==="object"){localStorage.setItem(window.SuchiChecker.saveKey,JSON.stringify(obj.checker));window.SuchiChecker.reload();}
if(obj.portal&&typeof obj.portal==="object")localStorage.setItem(PORTAL_KEY,JSON.stringify(obj.portal));
if(obj.legacy&&typeof obj.legacy==="object")localStorage.setItem(BASE_KEY,JSON.stringify(obj.legacy));
page="progress";render();notify("Progress and writing attempts restored successfully.");
}catch{notify("This file does not contain a valid December 28 progress backup.");}
}
document.addEventListener("click",function(e){
const el=e.target.closest("button");if(!el||!root.contains(el))return;
const action=el.dataset.action;
if(el.dataset.tab){tab=el.dataset.tab;state.tab=tab;store();page="home";render(false);return;}
if(el.dataset.q){const q=questionById[el.dataset.q];if(!q||correct(q))return;state.answers[q.id]=Number(el.dataset.ans);state.attempts[q.id]=(state.attempts[q.id]||0)+1;store();render(false);if(correct(q))notify("Correct! Keep going. 🌟");return;}
if(el.dataset.hint){hintOpen[el.dataset.hint]=!hintOpen[el.dataset.hint];render(false);return;}
if(el.dataset.set&&action==="open-set"){openSet(el.dataset.set);return;}
if(el.dataset.set&&action==="complete-set"){finishSet(el.dataset.set);return;}
if(action==="home"){goto("home");return;}
if(action==="words"){goto("words");return;}
if(action==="open-set"){openSet("simple");return;}
if(action==="homework-writing"){goto("writing");return;}
if(action==="progress"){goto("progress");return;}
if(action==="spell"){openWord(Number(el.dataset.index||0));return;}
if(action==="speak"){speak(D.words[Number(el.dataset.index)].word);return;}
if(action==="hear-word"){speak(wordByIndex()?.word||"");return;}
if(action==="hear-letters"){letters(wordByIndex()?.word||"");return;}
if(action==="cover"){spellStage="cover";spellText="";spellError="";render();return;}
if(action==="look-again"){spellStage="look";render();return;}
if(action==="check-spell"){submitSpell();return;}
if(action==="next-word"){nextWord();return;}
if(action==="export"){exportBackup();return;}
if(action==="import"){document.getElementById("import-file")?.click();return;}
});
document.addEventListener("input",function(e){
const t=e.target;if(!root.contains(t))return;
if(t.dataset.ixl&&t.dataset.field){
const id=t.dataset.ixl;state.ixl[id]={...(state.ixl[id]||{}),[t.dataset.field]:t.value};store();
}
if(t.id==="spelling-entry")spellText=t.value;
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target?.id==="spelling-entry"){e.preventDefault();submitSpell()}});
document.addEventListener("change",async e=>{if(e.target?.id==="import-file")await importBackup(e.target.files?.[0]);});
render();
})();