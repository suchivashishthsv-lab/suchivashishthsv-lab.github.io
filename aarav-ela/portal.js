(function(){
"use strict";
const DATA=window.AARAV_PORTAL_DATA;
const root=document.getElementById("portal");
if(!DATA||!root){if(root)root.textContent="Lesson data could not load. Please refresh.";return;}
const KEY="aarav-ela-portal-v1";
const LEGACY="aarav-ela-adventure-v1";
const base=()=>({answers:{},attempts:{},writing:{},revision:{},writingChecks:{},spellWords:{},customWords:[],customMastered:[],ixl:{},lastTab:"classwork",lastActivity:{},finishedAt:{},createdAt:new Date().toISOString()});
let state=base();
try{const prev=JSON.parse(localStorage.getItem(KEY)||"null");if(prev&&typeof prev==="object")state={...base(),...prev};}catch{}
let screen="home",tab=state.lastTab||"classwork",currentActivity=null,position=0,wordIndex=0,spellMode="today",spellStage="look",spellInput="",spellError="",showHints={},flipped={},notice="",noticeTimer,searchTerm="";
const sections=[...DATA.classwork,...DATA.homework];
const findActivity=id=>sections.find(x=>x.id===id);
const findQuestion=id=>sections.flatMap(x=>x.questions||[]).find(x=>x.id===id);
const findWriting=id=>sections.flatMap(x=>x.writing||[]).find(x=>x.id===id);
const esc=x=>String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const backupState=()=>{
 try{return JSON.parse(localStorage.getItem(LEGACY)||"{}")||{};}catch{return {};}
};
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
const getLegacy=()=>backupState();
const wordMastered=()=>DATA.words.filter(x=>state.spellWords[x.word]?.mastered).length;
const customMastered=()=>state.customMastered.filter(x=>state.customWords.includes(x)).length;
const tasks=a=>[...(a.questions||[]),...(a.writing||[])];
const questionComplete=q=>state.answers[q.id]===q.answer;
const writingComplete=w=>(state.writingChecks[w.id]||0)>0;
const taskComplete=x=>x.choices?questionComplete(x):writingComplete(x);
const activityDone=a=>tasks(a).filter(taskComplete).length;
const activityTotal=a=>tasks(a).length;
const allTaskCount=()=>sections.reduce((n,x)=>n+activityTotal(x),0)+5;
const completedTotal=()=>sections.reduce((n,x)=>n+activityDone(x),0)+wordMastered();
const notify=(msg)=>{notice=msg;const el=document.querySelector(".toast");if(el)el.textContent=msg;else rerender(false);clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{notice="";document.querySelector(".toast")?.remove()},3500)};
const speak=(text,slow=false)=>{
 if(!("speechSynthesis" in window)){notify("Audio pronunciation is not supported by this browser.");return;}
 window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=slow?.7:.87;u.pitch=1;window.speechSynthesis.speak(u);
};
const spellLetters=word=>{if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();[...word].forEach((letter,i)=>{const utter=new SpeechSynthesisUtterance(letter);utter.lang="en-US";utter.rate=.65;utter.pitch=1;window.speechSynthesis.speak(utter)})};
const svgFox=()=>'<svg viewBox="0 0 420 310" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="347" cy="66" r="32" fill="#ffdf82"/><circle cx="346" cy="66" r="42" fill="#ffe9ab" opacity=".45"/><path d="M58 245 C58 170 157 146 245 157 C339 169 399 210 408 250 L408 310 L58 310 Z" fill="#a8dcb3"/><path d="M54 270 C100 214 185 223 237 228 C310 231 357 224 414 270 L414 310 L54 310Z" fill="#7fc89e"/><path d="M161 273 l-4-25 5-3 5 28" stroke="#4aa578" stroke-width="2" fill="none"/><path d="M148 253 q-15-18 1-23 q13 1 12 17Z" fill="#e86a8a"/><path d="M157 249 q15-20 20-3 q-5 15-20 3Z" fill="#ef94b2"/><path d="M364 262 l3-18" stroke="#4aa578" stroke-width="2"/><circle cx="365" cy="242" r="8" fill="#fffdf2"/><circle cx="365" cy="242" r="3" fill="#f5c364"/><path d="M352 250 c-14-5-12-16 0-18" stroke="#67af86" fill="none" stroke-width="2"/><path d="M232 142 l-15-64 54 29 48-29-10 64Z" fill="#c97947"/><path d="M228 120 l-5-34 32 23Z M285 106 l25-22-8 36Z" fill="#f7b6a0"/><path d="M214 140 q2-55 49-56 q51 0 58 57 v43 q-9 52-57 53 q-44-1-54-47Z" fill="#e99a61"/><path d="M214 164 q9 8 25 20 l24-3 25 4 29-20-6 34 q-10 40-48 39 q-44-5-49-44Z" fill="#fff0d7"/><circle cx="245" cy="147" r="6.5" fill="#393b39"/><circle cx="282" cy="147" r="6.5" fill="#393b39"/><path d="M255 171 q9 6 17 0" fill="none" stroke="#663c31" stroke-width="3" stroke-linecap="round"/><path d="M258 164 q7-6 13 0 q-5 8-13 0" fill="#6b4336"/><path d="M222 204 q-22 16-14 42 q10 15 21-1" fill="#cd7e4d"/><path d="M306 204 q27 16 14 42 q-10 16-25-3" fill="#cd7e4d"/><path d="M210 195 q50-14 56 5 q45-20 63-2 l-2 72 q-29-13-62 3 q-24-18-57-4Z" fill="#e7f4ff" stroke="#7296b3" stroke-width="3"/><path d="M266 198 v74" stroke="#7296b3" stroke-width="3"/><path d="M222 213 q15-7 34 0 M222 224 q15-7 34 0 M277 212 q18-6 36 0 M277 223 q18-6 36 0" stroke="#aec4d0" stroke-width="2" fill="none"/><path d="M138 92 q-6-8-15 0 M350 138 q-5-8-13 0" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
const shell=(body)=>'<div class="site"><header class="site-head"><a href="./" class="logo"><span class="logo-mark">🌿</span> Suchi-ed <span style="font-size:11px;color:#809c89;font-weight:800">ELA</span></a><div class="header-right"><span class="grade-hint">GRADE 5 ENGLISH</span><button class="top-link" data-action="progress">📊 My progress</button></div></header>'+body+'<div class="footer-note">🦊 Finn’s tip: Read carefully, check your clues, and be proud of every improvement. Your progress saves on this device.</div></div>'+(notice?'<div role="status" class="toast" style="position:fixed;bottom:20px;right:20px;background:#236d54;color:white;border-radius:12px;padding:14px 18px;z-index:40;max-width:360px;box-shadow:0 9px 25px #244d3340;font-size:12px;font-weight:800">'+esc(notice)+'</div>':"");
const progressbar=(current,total)=>'<div class="progress-line" role="progressbar" aria-valuenow="'+current+'" aria-valuemax="'+total+'" aria-valuemin="0"><span style="width:'+(total?current/total*100:0)+'%"></span></div>';
const showHome=()=>{
 const old=getLegacy();const oldC1=Array.isArray(old.done)?old.done.length:0,oldC2=Array.isArray(old.chapter2?.done)?old.chapter2.done.length:0;
 const num=completedTotal(),total=allTaskCount();
 const cards=[
 {label:DATA.today+" · TODAY",title:"Word Detective",sub:"Word parts, reading clues and creative sentences",icon:"🔎",pct:total?num/total*100:0,detail:num+" of "+total+" activities",action:"lesson"},
 {label:"15 December",title:"Author’s Purpose & Point of View",sub:"Persuade, inform, entertain and compare narrators",icon:"🎭",pct:oldC2*20,detail:oldC2+" of 5 missions",href:"./chapter2.html"},
 {label:"15 December",title:"Main Idea & Supporting Details",sub:"Big ideas, evidence, summaries and word bank",icon:"📖",pct:oldC1*20,detail:oldC1+" of 5 missions",href:"./chapter1.html"}
 ];
 return '<section class="hero"><div class="hero-copy"><span class="small-caps">GRADE 5 ENGLISH · '+DATA.today.toUpperCase()+'</span><h1>Hi, '+esc(old.name||"Aarav")+'!<br>Ready to bloom?</h1><p>Let’s master tricky words, discover story clues and grow our writing one step at a time.</p><div class="hero-buttons"><button data-action="spelling" class="button-green">✍️ Practice today’s spellings</button><button data-action="lesson" class="button-white">Continue lesson</button></div></div><div class="hero-art">'+svgFox()+'<span class="hero-bubble">You can do it! ✨</span></div></section>'+
 '<section class="spelling-ribbon"><span class="ribbon-icon">🔤</span><div class="ribbon-copy"><strong>Spelling Lab</strong><p>Practice your own tricky words · '+customMastered()+'/'+state.customWords.length+' mastered</p></div><button class="button-green small" data-action="lab">Open spelling lab</button></section>'+
 '<div class="section-title"><h2>Choose a lesson</h2><p>Pick a date. Everything you need is inside!</p></div><div class="lesson-cards">'+cards.map((c,i)=>'<'+(c.href?"a":"button")+' class="lesson-card '+(i===0?"active":"")+'" '+(c.href?'href="'+c.href+'"':'data-action="'+c.action+'"')+'><span class="lesson-card-icon">'+c.icon+'</span><small>'+esc(c.label)+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.sub)+'</p><div class="tiny-progress"><span style="width:'+Math.min(100,c.pct)+'%"></span></div><div class="lesson-footer"><span>'+esc(c.detail)+'</span><b>Open</b></div></'+(c.href?"a":"button")+'>').join("")+'</div>'+
 '<div class="tip-strip"><span>🦊</span><div><strong>Finn’s tip:</strong> Take your time. If you get stuck, use the hint or listen to the story. Your answers save automatically.</div></div>';
};
const lessonCard=(a)=>{
 const n=activityDone(a),total=activityTotal(a);
 return '<button class="activity-card" data-open="'+esc(a.id)+'"><span class="activity-icon">'+a.icon+'</span><span class="activity-copy"><strong>'+esc(a.name)+'</strong><small>'+n+' of '+total+' activities</small></span><span class="activity-open">'+(n===total?"✓ Done":"Start")+'</span></button>';
};
const showLesson=()=>{
 const arr=tab==="classwork"?DATA.classwork:DATA.homework,done=arr.reduce((n,x)=>n+activityDone(x),0),all=arr.reduce((n,x)=>n+activityTotal(x),0);
 return '<button class="back-link" data-action="home">‹ All lessons</button><section class="lesson-hero"><span class="lesson-big-icon">🔎</span><div><small>'+DATA.today+'</small><h1>Word Detective</h1><p>Word parts, reading clues and creative sentences</p></div></section>'+
 '<div class="segmented" role="tablist" aria-label="Lesson work"><button role="tab" aria-selected="'+(tab==="classwork")+'" data-tab="classwork">📕 Classwork</button><button role="tab" aria-selected="'+(tab==="homework")+'" data-tab="homework">🏡 Homework</button></div>'+
 '<p class="lesson-instruction">Choose an activity. Start at the top and work your way down. <strong>'+done+' of '+all+'</strong> '+(tab==="classwork"?"classwork":"homework")+' tasks completed.</p>'+
 (tab==="classwork"?'<section class="assign-banner"><span class="assignment-icon">🔤</span><div class="assign-copy"><h3>Spelling of the day</h3><p>Tricky words to master · '+wordMastered()+'/5 mastered</p></div><button class="button-green small" data-action="spelling">Practice spellings</button></section>':'<section class="assign-banner"><span class="assignment-icon">📬</span><div class="assign-copy"><h3>Homework assignments</h3><p>Read, think, write and revise independently.</p></div><button class="button-white small" data-action="progress">View progress</button></section>')+
 '<div class="activities">'+arr.map(lessonCard).join("")+'</div>'+
 '<div class="word-link"><span>📚</span><p><strong>New words:</strong> Explore this lesson’s vocabulary and practice pronunciation.</p><button data-action="words">Open word bank</button></div>'+
 (tab==="homework"?'<div class="external-lesson"><span>💡 Need a refresher? Open the Classwork tab and complete the lesson activities first.</span><button class="button-white small" data-tab="classwork">Classwork</button></div>':"");
};
const allWords=()=>spellMode==="custom"?state.customWords.map(word=>({word,meaning:"A word from your personal Spelling Lab.",chunks:[word],remember:"Look closely. Hear the letters, then cover and spell from memory.",example:"Use this word in your own sentence."})):DATA.words;
const mastered=(word)=>spellMode==="custom"?state.customMastered.includes(word):!!state.spellWords[word]?.mastered;
const spellingMastered=(list)=>list.filter(w=>mastered(w.word)).length;
const selectWord=(index,mode)=>{
 spellMode=mode||"today";const list=allWords();wordIndex=Math.min(Math.max(0,index),list.length?list.length-1:0);spellStage=mastered(list[wordIndex]?.word)?"mastered":"look";spellInput="";spellError="";screen="spelling";rerender();
};
const showSpelling=()=>{
 const list=allWords();
 if(!list.length)return '<button class="back-link" data-action="lab">‹ Spelling Lab</button><section class="spelling-card"><h2>Add your first tricky word</h2><p>You can save a personal list in your Spelling Lab.</p><button class="button-green" data-action="lab">Open Spelling Lab</button></section>';
 const item=list[wordIndex],done=spellingMastered(list);
 const back=spellMode==="custom"?"lab":"lesson";
 const intro='<button class="back-link" data-action="'+back+'">‹ '+(spellMode==="custom"?"Spelling Lab":"Back to lesson")+'</button><div class="screen-top"><span>✍️ Learn your '+list.length+' '+(spellMode==="custom"?"tricky":"new")+' words</span><span>Word '+(wordIndex+1)+' of '+list.length+'</span></div>'+progressbar(done,list.length);
 const sound='<div class="spelling-tools"><button class="button-green small" data-action="hear-word">🔊 Hear word</button><button class="button-white small" data-action="hear-letters">🔠 Hear letters</button></div>';
 if(spellStage==="look")return intro+'<section class="spelling-card"><span class="method-pill">👀 LOOK + 🔊 HEAR + 🗣️ SAY</span><h1>'+esc(item.word)+'</h1><div class="chunk-row">'+item.chunks.map(c=>'<span>'+esc(c)+'</span>').join("")+'</div><p class="definition">'+esc(item.meaning)+'</p><div class="memory-note"><strong>Remember:</strong> '+esc(item.remember)+'</div><div class="example-note"><strong>Example:</strong> '+esc(item.example)+'</div>'+sound+'<div class="instruction-note"><span>🗣️</span><div>Say the word aloud. Then say each letter aloud while you look at it.</div></div><button class="button-green full-button" data-action="cover">I said it aloud — cover the word</button></section>';
 if(spellStage==="cover")return intro+'<section class="spelling-card"><span class="method-pill">🙈 COVER + ✏️ SPELL</span><div class="word-hidden">••••••••</div><p class="definition">Now spell the word from memory.</p><div class="memory-note"><strong>Clue:</strong> '+esc(item.meaning)+'</div>'+sound+'<label class="typing-label" for="spell-input">Your spelling</label><input class="spell-input" id="spell-input" data-spell-input type="text" autocomplete="off" spellcheck="false" maxlength="32" value="'+esc(spellInput)+'" placeholder="Type the word..."><p class="spell-status">'+(spellError?esc(spellError):"The word is covered. Use your memory!")+'</p><button class="button-green full-button" data-action="check-spelling">Check my spelling ✓</button><div class="step-actions"><button class="button-white small" data-action="show-word">👀 Look again</button><button class="button-white small" data-action="next-spell">Skip for now →</button></div></section>';
 return intro+'<section class="spelling-card"><span class="method-pill">✅ WORD MASTERED</span><div class="spell-ok">🌟</div><h1>'+esc(item.word)+'</h1><p class="definition">You remembered the spelling! Great work.</p><div class="spelling-summary">'+done+' of '+list.length+' words mastered.</div>'+sound+(done===list.length?'<div class="tip-strip"><span>🎉</span><div>All words mastered! You can revise or return to your lesson.</div></div>':"")+'<button class="button-green full-button" data-action="next-spell">'+(wordIndex===list.length-1?"Finish spelling practice":"Next word →")+'</button><button class="button-white full-button" data-action="'+back+'">Back to '+(back==="lab"?"spelling lab":"lesson")+'</button></section>';
};
const showWordBank=()=>{
 const m=wordMastered();
 return '<button class="back-link" data-action="lesson">‹ Word Detective</button><section class="lesson-hero"><span class="lesson-big-icon">📚</span><div><small>'+DATA.today+'</small><h1>Word Bank</h1><p>Five Grade 5 words to learn, hear, spell and use in sentences.</p></div></section><div class="screen-top"><span>'+m+' of 5 spelling words mastered</span><span>'+Math.round(m/5*100)+'%</span></div>'+progressbar(m,5)+
 '<div class="lesson-cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">'+DATA.words.map((w,i)=>'<article class="lesson-card" style="min-height:250px"><span class="lesson-card-icon">🌿</span><small>WORD '+(i+1)+'</small><h3 style="font-size:24px;color:#226b4d">'+esc(w.word)+'</h3><p style="flex:none">'+esc(w.meaning)+'</p>'+(flipped[w.word]?'<div class="memory-note" style="margin:3px 0"><strong>Spelling chunks:</strong> '+esc(w.chunks.join(' • '))+'<p style="margin:4px 0 0">'+esc(w.example)+'</p></div>':"")+'<div class="step-actions" style="margin-top:auto"><button class="button-white small" data-flip="'+esc(w.word)+'">'+(flipped[w.word]?"Hide":"See chunks")+'</button><button class="button-white small" data-word-sound="'+esc(w.word)+'">🔊 Hear</button><button class="button-green small" data-word-practice="'+i+'">'+(state.spellWords[w.word]?.mastered?"Review":"Practice")+'</button></div></article>').join("")+'</div>'+
 '<div class="word-link"><span>🖊️</span><p>Write one original sentence for each word in Sentence studio.</p><button data-open="sentence">Sentence studio</button></div>';
};
const showLab=()=>{
 const input='<div class="form-row"><label class="sr-only" for="custom-word" style="position:absolute;width:1px;height:1px;overflow:hidden">New spelling word</label><input id="custom-word" class="custom-word-input" type="text" placeholder="Type a tricky word..." maxlength="30" autocomplete="off"><button class="button-green small" data-action="add-custom">+ Add word</button></div>';
 return '<button class="back-link" data-action="home">‹ Home</button><section class="spelling-lab-head"><h1>🔤 Your Spelling Lab</h1><p>Save your own tricky words and practise with Look, Hear, Say, Cover and Spell. Words are saved on this device.</p></section><section class="question-panel"><h3>Add a word to practise</h3>'+input+'<p class="task-footer">Only alphabetic words, 2–25 letters. Up to 40 words.</p></section>'+
 '<div class="screen-top"><span>'+customMastered()+' of '+state.customWords.length+' mastered</span><span>Personal word list</span></div>'+progressbar(customMastered(),Math.max(1,state.customWords.length))+
 '<div class="spell-lab-list">'+(state.customWords.length?state.customWords.map((word,i)=>'<div class="added-word"><strong>🔤 '+esc(word)+'</strong><div class="step-actions"><button class="button-white small" data-custom-practice="'+i+'">'+(state.customMastered.includes(word)?"Review":"Practice")+'</button><button class="button-white small" data-remove-custom="'+i+'">Remove</button></div></div>').join(""):'<section class="question-panel"><p>No words yet. Add your first spelling challenge above.</p></section>')+'</div>';
};
const passageBox=(name)=>{
 const pass=name==="reading"?DATA.reading:DATA.homeworkStory;
 return '<section class="lesson-passage"><div class="screen-top"><strong>📖 '+esc(pass.title)+'</strong><button class="button-white small" data-action="read-passage">🔊 Read aloud</button></div><p style="font-size:12px;color:#668273">'+esc(pass.intro)+'</p>'+pass.paragraphs.map((p,i)=>'<p><span class="para-number">PARA '+(i+1)+'</span>'+esc(p)+'</p>').join("")+'</section>';
};
const resourceVideo=(key)=>{
 const v=DATA.videos[key];
 return !v?"":'<section class="resource-block resource-video"><div class="video-icon">▶️</div><div><h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+' · '+esc(v.creator)+'</p><a href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noreferrer">Watch short video on YouTube ↗</a></div></section>';
};
const resourceIXL=(key)=>{
 const info=DATA.ixl[key];
 if(!info)return "";
 const v=state.ixl[key]||{};
 return '<section class="resource-block resource-ixl"><h3>💻 IXL practice break</h3><p>'+esc(info.label)+'</p><a target="_blank" rel="noreferrer" href="'+esc(info.url)+'">Open direct Grade 5 IXL skill ↗</a><div class="ixl-meta"><label>Questions Answered<input type="number" min="0" inputmode="numeric" data-ixl="'+key+'" data-field="answered" value="'+esc(v.answered||"")+'" placeholder="e.g. 15"></label><label>SmartScore<input type="number" min="0" max="100" inputmode="numeric" data-ixl="'+key+'" data-field="score" value="'+esc(v.score||"")+'" placeholder="e.g. 80"></label></div></section>';
};
const openActivity=(id)=>{
 const a=findActivity(id);if(!a){notify("Activity not found.");return;}
 currentActivity=id;position=Math.min(state.lastActivity?.[id]||0,Math.max(0,tasks(a).length-1));screen="activity";rerender();
};
const questionBox=(q,i)=>{
 const val=state.answers[q.id],answered=Object.prototype.hasOwnProperty.call(state.answers,q.id),correct=answered&&val===q.answer;
 return '<section class="question-panel"><div class="qtag">QUESTION '+(i+1)+'</div><h3>'+esc(q.prompt)+'</h3><div class="choices">'+q.choices.map((c,j)=>'<button class="choice '+(answered&&val===j?(correct?"selected-right":"selected-wrong"):"")+'" data-choose="'+esc(q.id)+'" data-option="'+j+'" '+(correct?"disabled":"")+'><span class="letter">'+String.fromCharCode(65+j)+'</span><span>'+esc(c)+'</span>'+(answered&&val===j?(correct?"✓":"↻"):"")+'</button>').join("")+'</div>'+
 (answered?'<div class="feedback '+(correct?"":"warn")+'"><strong>'+(correct?"Well spotted! 🌟":"Not quite. Try a different clue.")+'</strong><p>'+esc(correct?q.why:"Read the question again and use the hint if you need it.")+'</p></div>':"")+
 '<button class="hint-toggle" data-hint="'+esc(q.id)+'">'+(showHints[q.id]?"💡 Hide hint":"💡 Need a hint?")+'</button>'+(showHints[q.id]?'<div class="hint-panel">'+esc(q.hint)+'</div>':"")+'</section>';
};
const annotateWriting=(t)=>{
 const trim=t.trim();
 if(!trim)return '<span class="mark-red">[No answer written yet]</span>';
 const first=trim.match(/^\S+/)?.[0]||"";
 let out=esc(trim);
 if(first&&first[0]===first[0].toLowerCase()&&/[a-z]/.test(first[0]))out='<span class="mark-red">'+esc(first)+'</span>'+esc(trim.slice(first.length));
 if(!/[.!?]["']?$/.test(trim))out+=' <span class="mark-red">[Add end punctuation.]</span>';
 return out;
};
const writingBox=(w,i)=>{
 const original=state.writing[w.id]||"",revision=state.revision[w.id]||"",count=state.writingChecks[w.id]||0;
 const checked=count>0;
 const text=(checked&&revision.trim()?revision:original).trim();
 const tokens=text?text.split(/\s+/).length:0;
 const missing=(w.checks||[]).map((group,j)=>({j,found:group.some(term=>text.toLowerCase().includes(term))})).filter(x=>!x.found);
 const errors=[];
 if(tokens<10)errors.push("Add more explanation. Aim for at least 10 words.");
 if(text&&/^[a-z]/.test(text))errors.push("Start with a capital letter.");
 if(text&&!/[.!?]["']?$/.test(text))errors.push("Finish with appropriate punctuation.");
 return '<section class="question-panel"><div class="qtag">WRITING QUESTION '+(i+1)+'</div><h3>'+esc(w.prompt)+'</h3><div class="writing-guide"><strong>（What is the question asking?）</strong><div>'+esc(w.ask)+'</div></div><label class="response-label" for="write-'+esc(w.id)+'">✍️ Student Response</label><textarea id="write-'+esc(w.id)+'" class="write-area" rows="6" data-write="'+esc(w.id)+'" placeholder="Write your response in complete sentences. No underscore lines.">'+esc(original)+'</textarea><div class="write-actions"><span>Saved automatically · '+(original.trim()?original.trim().split(/\s+/).length:0)+' words</span><button class="button-green small" data-check="'+esc(w.id)+'">'+(count?"Check again":"Check my answer")+'</button></div>'+
 (checked?'<div class="feedback"><strong>My writing feedback · Attempt '+count+'</strong><p>Look at your own answer below. Red shows punctuation or capitalization to fix; blue gives ideas to add; green acknowledges strong parts.</p></div><div class="correction-preview">'+annotateWriting(text)+'</div>'+
 (errors.length?'<div class="feedback warn"><strong>🔴 Fix these details</strong><p>'+errors.map(esc).join(" · ")+'</p></div>':'<div class="feedback"><strong>🟢 Good sentence basics</strong><p>You used complete-looking sentences with capitalization and end punctuation.</p></div>')+
 '<div class="feedback" style="background:#eaf4ff;color:#42637d"><strong>🔵 Strengthen the ideas</strong><p>'+(missing.length?"Add or clarify "+missing.length+" expected idea"+(missing.length===1?"":"s")+". "+esc(w.ask):"You mentioned the main ideas this checklist looks for. Now make sure your evidence actually proves the point.")+'</p></div>'+
 '<label class="response-label" for="revision-'+esc(w.id)+'">✍️ My Revision</label><textarea rows="5" id="revision-'+esc(w.id)+'" class="write-area" data-revision="'+esc(w.id)+'" placeholder="Rewrite your response in your own words.">'+esc(revision)+'</textarea><div class="write-actions"><span>Click Check my answer again to review the revision.</span></div>'+
 (count>=2?'<div class="sample-box"><strong>🟢 Sample response (after two attempts)</strong><p>'+esc(w.sample)+'</p><small>Do not copy the exact words. Use your own explanation.</small></div>':"")+
 '<p class="task-footer">Automated checks are suggestions, not a teacher grade. Different accurate explanations may also be correct.</p>':"")+'</section>';
};
const showActivity=()=>{
 const a=findActivity(currentActivity);if(!a)return showLesson();
 const all=tasks(a),cur=all[position],n=all.filter(taskComplete).length,last=position>=all.length-1;
 const isWriting=!!cur?.prompt&&!cur?.choices&&!!cur?.sample;
 const showPassage=!!a.passage&&position===0;
 const showVideo=!!a.video&&position===0;
 const showIxl=!!a.ixl&&position===Math.floor(all.length/2);
 return '<div class="crumb"><button data-action="lesson">‹ Back to '+(tab==="homework"?"Homework":"Classwork")+'</button> · '+esc(a.name)+'</div><section class="activity-head"><span>'+a.icon+'</span><div><small>'+esc(tab.toUpperCase())+' · '+(position+1)+' OF '+all.length+'</small><h1>'+esc(a.name)+'</h1><p>'+esc(a.intro)+'</p></div></section><div class="screen-top"><span>'+n+' of '+all.length+' tasks completed</span><span>Activity '+(position+1)+' of '+all.length+'</span></div>'+progressbar(n,all.length)+
 (showVideo?resourceVideo(a.video):"")+(showPassage?passageBox(a.passage):"")+
 (cur?(isWriting?writingBox(cur,position):questionBox(cur,position)):"<p>No activities yet.</p>")+
 (showIxl?resourceIXL(a.ixl):"")+
 '<div class="question-actions"><button class="button-white small" data-action="prev" '+(position===0?"disabled":"")+'>← Previous</button><button class="button-green small" data-action="next">'+(last?"Finish this activity":"Next activity →")+'</button></div>'+
 '<div class="task-footer">Progress saves on this browser. Hints are available and incorrect answers can be retried.</div>';
};
const showProgress=()=>{
 const old=getLegacy(),n=completedTotal(),total=allTaskCount();const c1=old.done?.length||0,c2=old.chapter2?.done?.length||0;
 return '<button class="back-link" data-action="home">‹ Home</button><div class="progress-summary"><div><span class="small-caps">AARAV\'S LEARNING REPORT</span><h1 style="margin:7px 0 3px">Keep growing! 🌿</h1><p>'+n+' of '+total+' Word Detective activities completed</p></div><span style="font-size:47px">🏅</span></div>'+progressbar(n,total)+
 '<div class="progress-metrics"><div class="metric"><strong>'+wordMastered()+'/5</strong><small>Words mastered</small></div><div class="metric"><strong>'+Math.max(0,n-wordMastered())+'</strong><small>Questions & writing</small></div><div class="metric"><strong>'+c1+'/5</strong><small>Chapter 1 missions</small></div><div class="metric"><strong>'+c2+'/5</strong><small>Chapter 2 missions</small></div></div>'+
 '<div class="section-title"><h2>Word Detective progress</h2></div><div class="report-list">'+sections.map(a=>'<div class="row"><strong>'+a.icon+' '+esc(a.name)+'</strong><span>'+activityDone(a)+' / '+activityTotal(a)+'</span></div>').join("")+'</div>'+
 '<section class="question-panel" style="margin-top:17px"><h3>Save or restore your work</h3><p style="font-size:12px;color:#6b8072">Your progress is stored in this browser only. Download a backup to keep your answers safe or move to another device. This includes Chapters 1 and 2.</p><div class="form-row"><button class="button-green small" data-action="export">↓ Download backup</button><button class="button-white small" data-action="import">↑ Restore backup</button><input id="backup-input" type="file" accept=".json,application/json" hidden></div></section>';
};
const rerender=(top=true)=>{
 const y=window.scrollY;root.innerHTML=shell(screen==="home"?showHome():screen==="lesson"?showLesson():screen==="spelling"?showSpelling():screen==="words"?showWordBank():screen==="lab"?showLab():screen==="activity"?showActivity():showProgress());
 if(top)window.scrollTo({top:0,behavior:"instant"});else window.scrollTo({top:y,behavior:"instant"});
};
const navigate=(to)=>{screen=to;rerender();};
const wordObj=()=>allWords()[wordIndex];
const markWord=()=>{
 const w=wordObj()?.word;if(!w)return;
 if(spellMode==="custom"){if(!state.customMastered.includes(w))state.customMastered.push(w)}
 else{state.spellWords[w]={...(state.spellWords[w]||{}),mastered:true,attempts:(state.spellWords[w]?.attempts||0)+1}}
 store();
};
const validateSpell=()=>{
 const word=wordObj()?.word;if(!word)return;
 const typed=document.getElementById("spell-input")?.value.trim().toLowerCase()||"";
 if(typed===word.toLowerCase()){markWord();spellStage="mastered";spellError="";spellInput="";rerender();notify("Excellent spelling! 🌟");}
 else{spellError=typed?"Try again. Listen to the letters and think about the spelling chunks.":"Type your spelling before checking.";spellInput="";rerender(false);}
};
const nextSpell=()=>{
 const list=allWords();
 if(wordIndex<list.length-1){selectWord(wordIndex+1,spellMode)}
 else{navigate(spellMode==="custom"?"lab":"lesson");notify("Spelling practice complete. Great effort! 🎉")}
};
const selectOption=(qid,index)=>{
 const q=findQuestion(qid);if(!q||questionComplete(q))return;
 state.answers[qid]=index;state.attempts[qid]=(state.attempts[qid]||0)+1;store();rerender(false);
 if(index===q.answer)notify("Great detective work! ✅");
};
const checkWriting=(id)=>{
 const task=findWriting(id);if(!task)return;
 const revision=state.revision[id]||"";
 const original=state.writing[id]||"";
 if(!(revision.trim()||original.trim())){notify("Write an answer first so I can check it.");return;}
 state.writingChecks[id]=(state.writingChecks[id]||0)+1;store();rerender(false);
 if(state.writingChecks[id]===2)notify("You can now compare your work with a sample answer. 💡");
};
const exportBackup=()=>{
 const payload={version:2,portal:state,legacy:getLegacy(),exported:new Date().toISOString()};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="aarav-suchi-ed-learning-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);notify("Progress backup downloaded ✅");
};
const importBackup=async(file)=>{
 if(!file)return;try{const obj=JSON.parse(await file.text());if(!obj.portal||typeof obj.portal.answers!=="object"||!Array.isArray(obj.portal.customWords))throw Error("Invalid backup");state={...base(),...obj.portal};store();if(obj.legacy&&typeof obj.legacy==="object")localStorage.setItem(LEGACY,JSON.stringify(obj.legacy));navigate("progress");notify("Learning progress restored! ✅")}catch(e){notify("This backup could not be read. Please choose a valid Suchi-ed backup.")}};
document.addEventListener("click",e=>{
 const target=e.target.closest("button,[data-open]");if(!target||!root.contains(target))return;
 if(target.dataset.open){openActivity(target.dataset.open);return;}
 if(target.dataset.tab){tab=target.dataset.tab;state.lastTab=tab;store();navigate("lesson");return;}
 if(target.dataset.flip){flipped[target.dataset.flip]=!flipped[target.dataset.flip];rerender(false);return;}
 if(target.dataset.wordPractice!==undefined){selectWord(Number(target.dataset.wordPractice),"today");return;}
 if(target.dataset.customPractice!==undefined){selectWord(Number(target.dataset.customPractice),"custom");return;}
 if(target.dataset.wordSound){speak(target.dataset.wordSound);return;}
 if(target.dataset.choose){selectOption(target.dataset.choose,Number(target.dataset.option));return;}
 if(target.dataset.hint){showHints[target.dataset.hint]=!showHints[target.dataset.hint];rerender(false);return;}
 if(target.dataset.check){checkWriting(target.dataset.check);return;}
 if(target.dataset.removeCustom!==undefined){const i=Number(target.dataset.removeCustom);const removed=state.customWords.splice(i,1)[0];state.customMastered=state.customMastered.filter(w=>w!==removed);store();rerender(false);return;}
 const action=target.dataset.action;if(!action)return;
 if(["home","lesson","words","lab","progress"].includes(action)){navigate(action);return;}
 if(action==="spelling"){selectWord(DATA.words.findIndex(w=>!state.spellWords[w.word]?.mastered)===-1?0:DATA.words.findIndex(w=>!state.spellWords[w.word]?.mastered),"today");return;}
 if(action==="hear-word"){speak(wordObj()?.word||"");return;}
 if(action==="hear-letters"){spellLetters(wordObj()?.word||"");return;}
 if(action==="cover"){spellStage="cover";spellInput="";spellError="";rerender();return;}
 if(action==="show-word"){spellStage="look";spellError="";rerender();return;}
 if(action==="check-spelling"){validateSpell();return;}
 if(action==="next-spell"){nextSpell();return;}
 if(action==="read-passage"){const p=currentActivity==="reading"?DATA.reading:DATA.homeworkStory;speak(p.title+". "+p.paragraphs.join(" "));return;}
 if(action==="prev"){position=Math.max(0,position-1);state.lastActivity[currentActivity]=position;store();rerender();return;}
 if(action==="next"){const a=findActivity(currentActivity);if(position<tasks(a).length-1){position++;state.lastActivity[currentActivity]=position;store();rerender();}else{navigate("lesson");notify("Good work. Continue with another activity! 🌿")}return;}
 if(action==="add-custom"){const input=document.getElementById("custom-word");const term=input?.value.trim().toLowerCase()||"";if(!/^[a-z]{2,25}$/.test(term)){notify("Enter a word using 2–25 letters (A–Z).");return;}if(state.customWords.includes(term)){notify("This word is already in your list.");return;}if(state.customWords.length>=40){notify("Your word list is full (40 words).");return;}state.customWords.push(term);store();rerender(false);notify("Word added to your spelling lab! 🌱");return;}
 if(action==="export"){exportBackup();return;}
 if(action==="import"){document.getElementById("backup-input")?.click();return;}
});
document.addEventListener("input",e=>{
 const t=e.target;if(!root.contains(t))return;
 if(t.dataset.write!==undefined){state.writing[t.dataset.write]=t.value;store();return;}
 if(t.dataset.revision!==undefined){state.revision[t.dataset.revision]=t.value;store();return;}
 if(t.dataset.ixl!==undefined){state.ixl[t.dataset.ixl]={...(state.ixl[t.dataset.ixl]||{}),[t.dataset.field]:t.value};store();return;}
 if(t.dataset.spellInput!==undefined){spellInput=t.value;return;}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target?.id==="spell-input"){e.preventDefault();validateSpell();}});
document.addEventListener("change",async e=>{if(e.target?.id==="backup-input")await importBackup(e.target.files?.[0]);});
rerender();
})();