
(function(){
"use strict";
const D=window.TIME_MONEY_DATA,V=window.TIME_MONEY_VISUAL;
const KEY="vishuTimeMoneyKingdom20261229V1";
if(!D||!V){document.getElementById("page").textContent="The Time and Money adventure could not load. Please refresh.";return;}
const levels=D.levels,hw=D.homework,all=levels.flatMap(l=>l.practice.concat(l.quiz)).concat(hw.flatMap(g=>g.qs));
const byId=Object.fromEntries(all.map(q=>[q.id,q]));
const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normalized=s=>String(s??"").trim().toLowerCase().replace(/\s+/g,"").replace(/[.,]/g,"").replace(/cents?/g,"¢").replace(/pennies/g,"¢");
const fmt=(h,m)=>h+":"+String(m).padStart(2,"0");
const s={page:"home",level:0,tab:"learn",index:0,group:0,answer:"",hint:false,feedback:null,menu:false,flash:-1,clockHour:3,clockMin:0,clockGoal:0,clockNotice:"",coins:[],coinNotice:"",drag:null};
let store={answers:{},ixl:{},createdAt:new Date().toISOString()},storage=true;
try{const old=JSON.parse(localStorage.getItem(KEY)||"null");if(old&&typeof old==="object"&&old.answers)store={...store,...old}}catch(e){storage=false;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));storage=true}catch(e){storage=false}}
const solved=q=>!!store.answers[q.id]?.correct;
const count=qs=>qs.filter(solved).length;
const tried=qs=>qs.filter(q=>!!store.answers[q.id]).length;
const total=()=>count(all);
const progress=(n,t)=>'<div class="line" aria-label="'+Math.round(t?n/t*100:0)+'% completed"><div style="width:'+Math.round(t?n/t*100:0)+'%"></div></div>';
const allLevel=l=>l.practice.concat(l.quiz);
const curSet=()=>s.page==="homework"?hw[s.group].qs:(s.tab==="quiz"?levels[s.level].quiz:levels[s.level].practice);
const cur=()=>curSet()[s.index];
function resetAnswer(){s.answer="";s.hint=false;s.feedback=null;}
function nav(page){s.page=page;s.menu=false;resetAnswer();render();window.scrollTo({top:0,behavior:"smooth"})}
function openLevel(idx,tab="learn"){
 s.page="lesson";s.level=Math.min(9,Math.max(0,idx));s.tab=tab;
 const qs=tab==="quiz"?levels[s.level].quiz:levels[s.level].practice,k=qs.findIndex(q=>!solved(q));s.index=k<0?0:k;
 resetAnswer();s.menu=false;render();window.scrollTo({top:0,behavior:"smooth"})
}
function group(idx){s.page="homework";s.group=Math.max(0,Math.min(3,idx));s.index=0;resetAnswer();s.menu=false;render()}
function move(idx){s.index=Math.max(0,Math.min(curSet().length-1,idx));resetAnswer();render()}
function next(){const qs=curSet();if(s.index+1<qs.length){move(s.index+1);return}
 if(s.page==="homework"){if(s.group<3)group(s.group+1);else nav("progress");return}
 if(s.tab!=="quiz")openLevel(s.level,"quiz");else if(s.level<9)openLevel(s.level+1,"learn");else nav("progress");
}
function say(text){if(typeof window.speechSynthesis==="undefined")return;window.speechSynthesis.cancel();const voice=new SpeechSynthesisUtterance(text);voice.lang="en-US";voice.rate=.87;voice.pitch=1.08;window.speechSynthesis.speak(voice)}
function choices(q){
 const vals=[...q.choices];
 let sum=[...q.id].reduce((a,c)=>a+c.charCodeAt(0),0);
 const rotate=sum%vals.length;
 return vals.slice(rotate).concat(vals.slice(0,rotate));
}
function check(){
 const q=cur(),answer=s.answer.trim();if(!q||!answer)return;
 const right=normalized(answer)===normalized(q.answer),old=store.answers[q.id]||{attempts:0,correct:false};
 store.answers[q.id]={answer,correct:!!old.correct||right,attempts:(old.attempts||0)+1,at:new Date().toISOString()};
 save();s.feedback={correct:right,text:right?q.explain:(old.attempts>=2?"The answer is "+q.answer+". "+q.explain:"Try another answer. "+q.hint)};
 render();
 if(right){const toast=document.createElement("div");toast.className="toast";toast.textContent="⭐ Hooray! Another star!";document.body.append(toast);setTimeout(()=>toast.remove(),1300)}
}
function resources(l){
 return '<div class="resources"><a class="resource" href="'+escape(l.video)+'" target="_blank" rel="noopener noreferrer"><span class="icon">🎬</span><span><b>Watch the lesson</b>Short video for this skill ↗</span></a>'+
 l.ixl.map(x=>'<a class="resource" href="'+escape(x.url)+'" target="_blank" rel="noopener noreferrer"><span class="icon">🎮</span><span><b>'+escape(x.title)+'</b>Practise on IXL ↗</span></a>').join("")+'</div>';
}
function levelInfo(l){
 const n=count(allLevel(l)),t=allLevel(l).length;return '<div class="line-progress">⭐ '+n+'/'+t+' stars '+progress(n,t)+'</div>';
}
function home(){
 const done=levels.reduce((n,l)=>n+count(allLevel(l)),0);
 const idx=levels.findIndex(l=>count(allLevel(l))<allLevel(l).length),now=idx<0?0:idx;
 return '<div class="wrap"><section class="hero"><div><span class="eyebrow">⏰ CHAPTER 03 · SUCHISTYLE MATHS</span>'+
 '<h1>Welcome to <em>Tick-Tock & Treasure Town!</em></h1><p>Hello, Vishu! Meet the magical clock, travel through time, collect gold coins and solve royal toy-shop mysteries with Dragon Pip.</p>'+
 '<div class="buttons"><button class="btn primary" data-a="level" data-i="'+now+'">▶ '+(done?"Continue learning":"Start Level 1")+' →</button><button class="btn blue" data-a="nav" data-page="homework">🏠 Homework</button></div>'+
 '<div class="pills" style="margin-top:17px"><span class="pill">🕰️ Interactive clocks</span><span class="pill">🪙 Coin games</span><span class="pill gold">⭐ '+total()+' stars</span></div></div>'+
 '<div class="heroart">'+V.hero()+'<span class="sparkle">✦</span><span class="sparkle two">✧</span></div></section>'+
 '<section class="quick"><div><strong>⏰ 10</strong><span>LEARNING LEVELS</span></div><div><strong>🧩 150</strong><span>CLASSWORK & QUIZ</span></div><div><strong>⭐ '+done+'</strong><span>LEVEL STARS</span></div><div><strong>🏠 '+count(hw.flatMap(g=>g.qs))+'/24</strong><span>HOMEWORK SOLVED</span></div></section>'+
 '<div class="sectiontitle"><div><h2>Your clock & coin adventures</h2><p>Every level has an example, a video, IXL, 10 classwork questions and 5 quiz questions.</p></div><span class="pill green">GRADE 2</span></div>'+
 '<div class="levelgrid">'+levels.map((l,i)=>'<button class="level" data-a="level" data-i="'+i+'" data-tone="'+l.theme+'"><span class="level-tag">LEVEL '+(i+1)+'</span><span class="level-icon">'+l.icon+'</span><h3>'+escape(l.title)+'</h3><p>'+escape(l.subtitle)+'</p><div class="level-bottom"><span>'+count(allLevel(l))+'/15 stars</span><b>Open →</b></div>'+progress(count(allLevel(l)),15)+'</button>').join("")+'</div>'+
 '<section class="homework-top"><div><span class="eyebrow">🏠 29 DECEMBER 2026 HOMEWORK</span><h2>Tick-Tock Treasure Homework</h2><p class="sub">Four sets of six picture-filled questions, covering clocks, a.m./p.m., coins and shop problems.</p><button class="btn primary" data-a="nav" data-page="homework">Open my homework →</button></div><div class="figure">⏰🪙</div></section>'+
 '<div class="chapter-hook"><h3>📚 Your earlier adventures</h3><p class="sub">Chapters 1 and 2 remain unchanged, and your saved answers stay in the same browser.</p><a href="./">← Back to Vishu’s main Maths homepage</a></div></div>';
}
function playClock(){
 const h=s.clockHour,m=s.clockMin;
 const target=[[3,25],[7,0],[11,30],[5,45],[9,15],[2,50]][s.clockGoal%6];
 return '<div class="clock-workbench"><div class="topline"><h3>🎠 Move the clock hands!</h3><span class="pill gold">TIME PLAYGROUND</span></div><p>Drag the pink hour hand and blue minute hand, or use the +/- buttons. Try to match the target time.</p>'+
 '<div class="clock-goal">Set the clock to <strong>'+fmt(target[0],target[1])+'</strong></div>'+
 '<div id="playClockWrap">'+V.dial(h,m,{interactive:true,id:"playground"})+'</div>'+
 '<div class="clock-controls"><div class="clock-control"><b>SHORT HOUR HAND</b><div class="buttons"><button data-a="clock-hour" data-delta="-1" aria-label="Move hour hand back">−</button><output id="hourOutput">'+h+'</output><button data-a="clock-hour" data-delta="1" aria-label="Move hour hand forward">+</button></div></div>'+
 '<div class="clock-control"><b>LONG MINUTE HAND</b><div class="buttons"><button data-a="clock-min" data-delta="-5" aria-label="Move minute hand back five minutes">−</button><output id="minuteOutput">'+String(m).padStart(2,"0")+'</output><button data-a="clock-min" data-delta="5" aria-label="Move minute hand forward five minutes">+</button></div></div></div>'+
 '<div class="clock-caption">Your clock shows <strong id="clockReadout">'+fmt(h,m)+'</strong></div>'+
 '<div class="clock-buttons" style="margin-top:13px"><button class="btn primary" data-a="clock-check">Check my clock ✓</button><button class="btn blue" data-a="clock-target">New clock challenge ↻</button></div>'+
 (s.clockNotice?'<div class="feedback '+(s.clockNotice.startsWith("⭐")?"good":"try")+'" role="status">'+escape(s.clockNotice)+'</div>':"")+'</div>';
}
function coinPlay(){
 const coins=s.coins,totalCoins=coins.reduce((a,b)=>a+b,0);
 return '<div class="coin-workbench"><h3>🪙 Make a Dollar — Coin Game</h3><p>Tap coins to add them to your treasure tray. Can you make exactly 100¢?</p>'+
 '<div class="coin-selectors">'+[1,5,10,25].map(v=>'<button data-a="coin-add" data-value="'+v+'" aria-label="Add '+v+' cent coin">'+V.coin(v)+'<span>+ '+v+'¢</span></button>').join("")+'</div>'+
 '<div class="coin-collection">'+(coins.length?coins.map(v=>V.coin(v)).join(""):'Your coins will appear here.')+'</div>'+
 '<div class="coin-play-total">💰 '+totalCoins+'¢ / 100¢</div>'+
 '<div class="money-progress"><div style="width:'+Math.min(100,totalCoins)+'%"></div></div>'+
 '<div class="clock-buttons" style="margin-top:13px"><button class="btn primary" data-a="coin-check">Check my dollar ✓</button><button class="btn blue" data-a="coin-clear">Empty tray ↻</button></div>'+
 (s.coinNotice?'<div class="feedback '+(s.coinNotice.startsWith("⭐")?"good":"try")+'" role="status">'+escape(s.coinNotice)+'</div>':"")+'</div>';
}
function learn(l){
 return '<section class="whitecard"><span class="eyebrow">📖 LEARN WITH DRAGON PIP</span><h2 style="font-size:23px;margin:16px 0">'+escape(l.title)+'</h2>'+
 '<p class="sub">'+escape(l.example)+'</p>'+V.stage(l.practice[0])+
 (s.level<6?playClock():coinPlay())+
 '<div class="lesson-note">💡 '+escape(l.tip)+'</div><div class="clock-buttons" style="margin-top:16px"><button class="btn primary" data-a="tab" data-tab="practice">Start classwork →</button><button class="btn blue" data-a="tab" data-tab="quiz">Try the quiz</button></div></section>';
}
function questionCard(q,qs,label){
 return '<section class="whitecard"><div class="prompthead"><span>'+escape(label)+' · QUESTION '+(s.index+1)+' OF '+qs.length+'</span><span class="stars">⭐ +1</span></div>'+
 '<div class="dots">'+qs.map((v,i)=>'<button class="'+(i===s.index?"sel":solved(v)?"correct":"")+'" data-a="move" data-i="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+'</button>').join("")+'</div>'+
 '<div style="display:flex;justify-content:space-between;align-items:start;gap:10px"><h3 class="prompt">'+escape(q.prompt)+'</h3><button class="btn blue small" data-a="speak" data-text="'+escape(q.prompt)+'" aria-label="Read question aloud">🔊</button></div>'+
 V.stage(q)+
 '<div class="eyebrow" style="margin-bottom:11px">CHOOSE YOUR ANSWER</div><div class="answer-choices">'+choices(q).map(v=>'<button class="'+(s.answer===v?"selected":"")+'" data-a="pick" data-value="'+escape(v)+'" aria-label="'+escape(q.kind==="match"?"Clock showing "+v:v)+'">'+V.option(q,v)+'</button>').join("")+'</div>'+
 '<div style="margin-top:13px"><label class="eyebrow" for="typedAnswer">OR TYPE YOUR ANSWER</label><input id="typedAnswer" class="typed" type="text" autocomplete="off" spellcheck="false" placeholder="Type here, or tap a choice" value="'+escape(s.answer)+'"></div>'+
 '<div class="answer-actions"><button class="hint" data-a="hint">💡 '+(s.hint?"Hide hint":"Help me understand")+'</button><button class="btn primary" data-a="check" '+(s.answer.trim()?"":"disabled")+'>Check my answer →</button></div>'+
 (s.hint?'<div class="feedback try">💡 '+escape(q.hint)+'</div>':"")+
 (s.feedback?'<div class="feedback '+(s.feedback.correct?"good":"try")+'" role="status"><strong>'+(s.feedback.correct?"⭐ Fantastic work!":"🌸 Good effort, try again!")+'</strong><div>'+escape(s.feedback.text)+'</div></div>':"")+
 (store.answers[q.id]?.correct&&!s.feedback?'<div class="feedback good">✅ You already solved this clue. Practise again if you like!</div>':"")+
 '<div class="navarrows"><button data-a="move" data-i="'+(s.index-1)+'" '+(s.index===0?"disabled":"")+'>← Previous</button><button class="go" data-a="next">'+(s.index===qs.length-1?"Finish this set":"Next clue")+' →</button></div></section>';
}
function lesson(){
 const l=levels[s.level],qs=curSet();
 return '<div class="wrap"><button class="crumb" data-a="nav" data-page="home">← Back to Chapter 3</button>'+
 '<section class="lessonhero"><div><span class="eyebrow">CHAPTER 03 · LEVEL '+(s.level+1)+' OF 10</span><h1>'+escape(l.title)+'</h1><p>'+escape(l.subtitle)+'</p></div><div class="bigcount">⭐ '+count(allLevel(l))+'/15<small>STARS</small></div><span class="bigemoji">'+l.icon+'</span></section>'+
 '<div class="lessoncols"><aside class="sidepanel"><h3>ALL 10 LEVELS</h3>'+levels.map((v,i)=>'<button class="sidelesson '+(i===s.level?"sel":"")+'" data-a="level" data-i="'+i+'"><span class="num">'+(i+1)+'</span><b>'+escape(v.title)+'</b>'+(count(v.quiz)===5?" ✔":"")+'</button>').join("")+'</aside>'+
 '<div class="stage"><div class="dragon-note"><span class="face">🐉</span><div><b>Dragon Pip says:</b><p>'+escape(l.example)+'</p></div><button class="btn blue small" data-a="speak" data-text="'+escape(l.example)+'">🔊</button></div>'+
 resources(l)+'<div class="tabs"><button class="'+(s.tab==="learn"?"sel":"")+'" data-a="tab" data-tab="learn">📖 Learn</button><button class="'+(s.tab==="practice"?"sel":"")+'" data-a="tab" data-tab="practice">🧩 Classwork ('+count(l.practice)+'/10)</button><button class="'+(s.tab==="quiz"?"sel":"")+'" data-a="tab" data-tab="quiz">🏆 Quiz ('+count(l.quiz)+'/5)</button></div>'+
 (s.tab==="learn"?learn(l):questionCard(qs[s.index],qs,s.tab==="quiz"?"QUIZ":"CLASSWORK"))+
 '<div class="lesson-note">🌈 '+escape(l.tip)+' Your work is saved automatically in this browser.</div></div></div></div>';
}
function homework(){
 const g=hw[s.group],qs=g.qs,allH=hw.flatMap(x=>x.qs),ref=levels[[2,4,7,9][s.group]];
 return '<div class="wrap"><button class="crumb" data-a="nav" data-page="home">← Back to Chapter 3</button>'+
 '<section class="homework-top"><div><span class="eyebrow">🏠 29 DECEMBER 2026 · CHAPTER 03 HOMEWORK</span><h1>Tick-Tock Treasure Homework</h1><p class="sub">Four colourful missions to practise clocks, coin counting and money word problems.</p><span class="pill gold">⭐ '+count(allH)+'/24 correct</span></div><div class="figure">🏰⏰</div></section>'+
 '<div class="homegrid">'+hw.map((v,i)=>'<button class="'+(s.group===i?"sel":"")+'" data-a="group" data-i="'+i+'"><b>'+v.icon+' '+escape(v.title)+'</b><small>'+count(v.qs)+'/6 solved</small>'+progress(count(v.qs),6)+'</button>').join("")+'</div>'+
 '<div class="dragon-note"><span class="face">🐉</span><div><b>Homework tip:</b><p>'+escape(g.subtitle)+'. Watch the short video if you need help!</p></div></div>'+
 resources(ref)+questionCard(qs[s.index],qs,"HOMEWORK · "+g.title)+'</div>';
}
function words(){
 return '<div class="wrap"><span class="eyebrow">📖 TIME & MONEY WORD GARDEN</span><h1>Learn our <em>magic maths words!</em></h1><p class="sub">Tap a word to reveal its meaning and remember it for the next quiz.</p>'+
 '<div class="wordgrid">'+D.wordBank.map((v,i)=>'<button class="wordcard '+(s.flash===i?"open":"")+'" data-a="flash" data-i="'+i+'"><small>WORD '+(i+1)+'</small><b>'+escape(v[0])+'</b><p>'+(s.flash===i?escape(v[1]):"Tap to learn the meaning.")+'</p></button>').join("")+'</div></div>';
}
function progressPage(){
 const combined=levels.flatMap(l=>allLevel(l)),hqs=hw.flatMap(g=>g.qs);
 const wrong=all.filter(q=>store.answers[q.id]&&!store.answers[q.id].correct);
 return '<div class="wrap"><span class="eyebrow">📊 MY TIME & MONEY PROGRESS</span><h1>My little star journal ⭐</h1><p class="sub">Your saved answers are on this browser. Your teacher can view a report if you send a progress link.</p>'+
 '<div class="stats">'+[['⭐',total()+"/"+all.length,"STARS COLLECTED"],['🏆',levels.filter(l=>count(allLevel(l))===15).length+"/10","LEVELS MASTERED"],['🧩',count(combined)+"/150","CLASSWORK & QUIZZES"],['🏠',count(hqs)+"/24","HOMEWORK"]].map(v=>'<div class="stat"><b>'+v[0]+' '+v[1]+'</b><span>'+v[2]+'</span></div>').join("")+'</div>'+
 '<section class="journal"><h2>All ten learning levels</h2>'+levels.map((l,i)=>'<div class="journalrow"><span class="icon">'+l.icon+'</span><span class="body"><b>Level '+(i+1)+' · '+escape(l.title)+'</b><small>'+count(l.practice)+'/10 classwork · '+count(l.quiz)+'/5 quiz</small>'+progress(count(allLevel(l)),15)+'</span><span class="tag">'+(count(allLevel(l))===15?"✅ Done":tried(allLevel(l))?"🟡 Started":"⏳ To do")+'</span></div>').join("")+'</section>'+
 '<section class="journal"><h2>🏠 Homework progress · 29 December</h2>'+hw.map(g=>'<div class="journalrow"><span class="icon">'+g.icon+'</span><span class="body"><b>'+escape(g.title)+'</b><small>'+count(g.qs)+'/6 correct</small>'+progress(count(g.qs),6)+'</span><span class="tag">'+(count(g.qs)===6?"✅ Done":"⏳ Pending")+'</span></div>').join("")+'</section>'+
 '<section class="journal"><h2>🧠 Questions to practise again</h2>'+(wrong.length?'<ul>'+wrong.slice(0,12).map(q=>'<li style="font-size:12px;color:#6f809b;padding:6px 0">'+escape(q.prompt)+'</li>').join("")+'</ul>':'<p class="sub">No incorrect answers to retry at the moment. Keep exploring!</p>')+'</section>'+
 '<section class="journal"><h2>🎮 IXL SmartScore tracker</h2><p class="sub">After practising on IXL, type your score beside the level and save it.</p><div class="homegrid">'+levels.map(l=>'<div><b>'+escape(l.title)+'</b><input type="number" min="0" max="100" class="typed" style="height:44px;font-size:15px;margin-top:9px" data-score="'+l.id+'" value="'+escape(store.ixl[l.id]??"")+'" placeholder="0–100"></div>').join("")+'</div><button class="btn primary" data-a="saveixl">Save my SmartScores</button></section>'+
 '<section class="teacher-share"><h3>📨 Share progress with your teacher</h3><p>Copy a link to share your scores, completed levels, homework and revision needs. It does not include your typed answers. Anyone with the link can see the summary.</p>'+
 '<div class="report-actions"><button data-a="share">📋 Copy teacher report link</button><button data-a="export">⬇ Export my answers</button><label class="btn blue small" for="fileImport" style="cursor:pointer">⬆ Import my answers<input id="fileImport" style="display:none" type="file" accept=".json,application/json"></label><button data-a="print">🖨 Print report</button></div><p class="small-note">This report is a snapshot. Progress is not automatically synced to your teacher.</p></section></div>';
}
function render(){
 document.getElementById("page").innerHTML=s.page==="home"?home():s.page==="lesson"?lesson():s.page==="homework"?homework():s.page==="words"?words():progressPage();
 const jar=document.getElementById("jar");if(jar)jar.textContent="⭐ "+total();
 const links=document.querySelectorAll(".mainnav [data-nav]");links.forEach(x=>x.classList.toggle("sel",x.dataset.nav===s.page));
 document.querySelector(".mainnav")?.classList.toggle("show",s.menu);
}
function changeClock(delta,type){
 if(type==="hour")s.clockHour=((s.clockHour-1+delta+12)%12)+1;
 else s.clockMin=(s.clockMin+delta+60)%60;
 s.clockNotice="";render();
}
function target(){
 s.clockGoal++;s.clockNotice="";render();
}
function clockCheck(){
 const g=[[3,25],[7,0],[11,30],[5,45],[9,15],[2,50]][s.clockGoal%6];
 s.clockNotice=s.clockHour===g[0]&&s.clockMin===g[1]?"⭐ Correct! You set the clock exactly!":"Look carefully. The goal is "+fmt(g[0],g[1])+". Check both hands and try again.";
 render();
}
function changeCoin(value){
 const sum=s.coins.reduce((a,b)=>a+b,0);
 s.coinNotice="";
 if(sum+value>100){s.coinNotice="This would go past $1. Try emptying the tray or choosing a smaller coin.";render();return}
 s.coins.push(value);render();
}
function checkCoins(){
 const sum=s.coins.reduce((a,b)=>a+b,0);
 s.coinNotice=sum===100?"⭐ Perfect! Your coins make exactly one dollar!":"You have "+sum+"¢. Try making exactly 100¢.";
 render();
}
function reportSnapshot(){
 const stat=ids=>[ids.filter(id=>store.answers[id]?.correct).length,ids.filter(id=>!!store.answers[id]).length];
 const last=Object.values(store.answers).map(v=>v?.at).filter(Boolean).sort().at(-1)||null;
 return {v:2,at:new Date().toISOString(),last,lv:levels.map(l=>[...stat(l.practice.map(q=>q.id)),...stat(l.quiz.map(q=>q.id)),Number.isInteger(store.ixl[l.id])?store.ixl[l.id]:-1]),hw:hw.map(g=>stat(g.qs.map(q=>q.id))),errs:all.filter(q=>store.answers[q.id]&&!store.answers[q.id].correct).map(q=>q.id).slice(0,30)};
}
function teacherLink(){
 const bytes=new TextEncoder().encode(JSON.stringify(reportSnapshot()));let str="";for(const b of bytes)str+=String.fromCharCode(b);
 const hash=btoa(str).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 return new URL("owner.html#t="+hash,location.href).href;
}
async function share(){
 const url=teacherLink();
 try{await navigator.clipboard.writeText(url);alert("✅ Progress report link copied. Send it privately to your teacher.")}catch(e){if(navigator.share){try{await navigator.share({url,title:"Vishu's Time and Money progress"});return}catch(e){}}window.prompt("Copy this teacher progress report:",url);}
}
function exportData(){
 const blob=new Blob([JSON.stringify({kind:"VishuTimeMoneyProgress",v:1,store},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download="vishu-time-money-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),600);
}
async function importData(file){
 if(!file)return;
 try{
 const x=JSON.parse(await file.text());
 if(x.kind!=="VishuTimeMoneyProgress"||x.v!==1||!x.store||typeof x.store.answers!=="object")throw Error("Wrong file");
 for(const [id,a] of Object.entries(x.store.answers)){
  if(!byId[id]||!a||typeof a!=="object")continue;
  const prev=store.answers[id];if(prev?.correct)continue;
  const answer=String(a.answer||"").slice(0,90);
  store.answers[id]={answer,correct:!!a.correct&&normalized(answer)===normalized(byId[id].answer),attempts:Math.max(0,Math.min(999,Number(a.attempts)||0)),at:String(a.at||"")};
 }
 for(const [key,val] of Object.entries(x.store.ixl||{})){const v=Number(val);if(levels.some(l=>l.id===key)&&Number.isInteger(v)&&v>=0&&v<=100)store.ixl[key]=v}
 save();nav("progress");alert("✅ Your saved Time & Money work is restored.");
 }catch(e){alert("Please choose a valid Vishu Time & Money progress file.")}
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-a]");if(!b)return;
 const a=b.dataset.a;
 switch(a){
 case "nav":nav(b.dataset.page);break;
 case "level":openLevel(Number(b.dataset.i));break;
 case "tab":s.tab=b.dataset.tab;s.index=0;resetAnswer();render();break;
 case "move":move(Number(b.dataset.i));break;
 case "next":next();break;
 case "group":group(Number(b.dataset.i));break;
 case "pick":s.answer=b.dataset.value;s.feedback=null;render();break;
 case "check":check();break;
 case "hint":s.hint=!s.hint;render();break;
 case "speak":say(b.dataset.text||cur()?.prompt||"");break;
 case "menu":s.menu=!s.menu;render();break;
 case "flash":s.flash=s.flash===Number(b.dataset.i)?-1:Number(b.dataset.i);render();break;
 case "clock-hour":changeClock(Number(b.dataset.delta),"hour");break;
 case "clock-min":changeClock(Number(b.dataset.delta),"minute");break;
 case "clock-check":clockCheck();break;
 case "clock-target":target();break;
 case "coin-add":changeCoin(Number(b.dataset.value));break;
 case "coin-clear":s.coins=[];s.coinNotice="";render();break;
 case "coin-check":checkCoins();break;
 case "saveixl":document.querySelectorAll("[data-score]").forEach(x=>{const v=Number(x.value);if(x.value.trim()&&Number.isInteger(v)&&v>=0&&v<=100)store.ixl[x.dataset.score]=v});save();alert("✅ SmartScores saved.");render();break;
 case "share":void share();break;
 case "export":exportData();break;
 case "print":window.print();break;
 }
});
document.addEventListener("input",e=>{if(e.target.id==="typedAnswer"){s.answer=e.target.value;s.feedback=null;const checkButton=document.querySelector('[data-a="check"]');if(checkButton)checkButton.disabled=!s.answer.trim();}});
document.addEventListener("keydown",e=>{if(e.target.id==="typedAnswer"&&e.key==="Enter"){e.preventDefault();check();}});
document.addEventListener("change",e=>{if(e.target.id==="fileImport")void importData(e.target.files[0]);});
document.addEventListener("pointerdown",e=>{const hand=e.target.closest("[data-clock-drag]");if(!hand||!document.querySelector("#playClockWrap"))return;s.drag=hand.dataset.clockDrag;e.preventDefault();});
document.addEventListener("pointermove",e=>{
 if(!s.drag)return;
 const svg=document.querySelector("#playClockWrap svg");if(!svg)return;
 const r=svg.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let angle=Math.atan2(e.clientX-cx,cy-e.clientY);if(angle<0)angle+=Math.PI*2;
 const slot=(Math.round(angle/(Math.PI*2)*12))%12;
 if(s.drag==="hour")s.clockHour=slot===0?12:slot;
 else s.clockMin=slot*5;
 const circle=document.querySelector("#playClockWrap");
 if(circle)circle.innerHTML=V.dial(s.clockHour,s.clockMin,{interactive:true,id:"playground"});
 if(document.getElementById("clockReadout"))document.getElementById("clockReadout").textContent=fmt(s.clockHour,s.clockMin);
 if(document.getElementById("hourOutput"))document.getElementById("hourOutput").textContent=s.clockHour;
 if(document.getElementById("minuteOutput"))document.getElementById("minuteOutput").textContent=String(s.clockMin).padStart(2,"0");
 e.preventDefault();
});
document.addEventListener("pointerup",()=>{if(s.drag){s.drag=null;s.clockNotice="";}});
document.addEventListener("pointercancel",()=>{s.drag=null});
try{
 const args=new URLSearchParams(location.search);
 const ix=args.get("level"),groupIx=args.get("group");
 if(ix!==null&&/^(?:[0-9])$/.test(ix)){s.page="lesson";s.level=Number(ix);s.tab=args.get("tab")==="quiz"?"quiz":args.get("tab")==="practice"?"practice":"learn";const qs=s.tab==="quiz"?levels[s.level].quiz:levels[s.level].practice;let first=qs.findIndex(q=>!solved(q));s.index=first<0?0:first;}
 else if(groupIx!==null&&/^[0-3]$/.test(groupIx)){s.page="homework";s.group=Number(groupIx);}
 else if(["homework","progress","words"].includes(args.get("page")))s.page=args.get("page");
}catch(e){}
render();
})();
