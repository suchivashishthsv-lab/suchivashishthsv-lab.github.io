
(function(){
"use strict";
var DATA=window.MEASUREMENT_DATA,VIEW=window.MEASURE_VISUAL;
if(!DATA||!VIEW){document.getElementById("page").textContent="The Measurement Kingdom could not load. Please refresh.";return}
var KEY="vishuMeasurementKingdom20261217V1",levels=DATA.levels,homework=DATA.homework;
var all=levels.flatMap(function(l){return l.practice.concat(l.quiz)}).concat(homework.flatMap(function(g){return g.qs}));
var byId=Object.fromEntries(all.map(function(q){return [q.id,q]}));
var store={answers:{},ixl:{},createdAt:new Date().toISOString()},persist=true;
try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object"&&saved.answers)store=Object.assign(store,saved)}catch(e){persist=false}
var scene={page:"home",level:0,tab:"learn",index:0,group:0,answer:"",notice:null,hint:false,menu:false};
var esc=function(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var norm=function(x){return String(x==null?"":x).trim().toLowerCase().replace(/,/g,"").replace(/\s+/g," ")};
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));persist=true}catch(e){persist=false}}
function done(q){return !!store.answers[q.id]?.correct}
function count(arr){return arr.filter(done).length}
function attempted(arr){return arr.filter(function(q){return !!store.answers[q.id]}).length}
function stars(){return count(all)}
function bar(n,t){return '<div class="line"><div style="width:'+Math.round(100*n/t)+'%"></div></div>'}
function levelCount(l){return count(l.practice)+count(l.quiz)}
function levelTotal(l){return l.practice.length+l.quiz.length}
function currentSet(){return scene.page==="homework"?homework[scene.group].qs:(scene.tab==="quiz"?levels[scene.level].quiz:levels[scene.level].practice)}
function currentQ(){return currentSet()[scene.index]}
function nav(page){scene.page=page;scene.menu=false;scene.notice=null;scene.answer="";scene.hint=false;render();window.scrollTo({top:0,behavior:"smooth"})}
function openLevel(i,tab){
 scene.level=Math.max(0,Math.min(7,i));scene.page="lesson";scene.tab=tab||"learn";
 var qs=scene.tab==="quiz"?levels[scene.level].quiz:levels[scene.level].practice;
 var next=qs.findIndex(function(q){return !done(q)});
 scene.index=next<0?0:next;scene.notice=null;scene.answer="";scene.hint=false;scene.menu=false;
 render();window.scrollTo({top:0,behavior:"smooth"})
}
function group(i){scene.group=Math.max(0,Math.min(3,i));scene.page="homework";scene.index=0;scene.notice=null;scene.answer="";scene.hint=false;render()}
function move(i){scene.index=Math.max(0,Math.min(currentSet().length-1,i));scene.answer="";scene.notice=null;scene.hint=false;render()}
function next(){
 var qs=currentSet();if(scene.index+1<qs.length)return move(scene.index+1);
 if(scene.page==="homework")return scene.group<3?group(scene.group+1):nav("progress");
 if(scene.tab!=="quiz")return openLevel(scene.level,"quiz");
 if(scene.level<7)return openLevel(scene.level+1,"learn");
 nav("progress");
}
function speak(t){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();var a=new SpeechSynthesisUtterance(t);a.rate=.84;a.pitch=1.08;a.lang="en-US";window.speechSynthesis.speak(a)}
function check(){
 var q=currentQ(),value=String(scene.answer||"").trim();if(!q||!value)return;
 var right=norm(value)===norm(q.answer),old=store.answers[q.id]||{attempts:0,correct:false};
 store.answers[q.id]={answer:value,correct:!!old.correct||right,attempts:(old.attempts||0)+1,at:new Date().toISOString()};
 save();
 scene.notice={right: right,text:right?q.explain:(old.attempts>=2?"The correct answer is "+q.answer+". "+q.explain:"Try again. "+q.hint)};
 render();
 if(right){var toast=document.createElement("div");toast.className="toast";toast.textContent="🌟 Great job! Star earned!";document.body.appendChild(toast);setTimeout(function(){toast.remove()},1300)}
}
function hero(){
 var n=levels.findIndex(function(l){return levelCount(l)<levelTotal(l)});if(n===-1)n=0;
 var totalC=levels.reduce(function(a,l){return a+levelCount(l)},0),allC=levels.reduce(function(a,l){return a+levelTotal(l)},0);
 return '<div class="wrap">'+
 '<section class="hero"><div><span class="eyebrow">📏 CHAPTER 02 · SUCHISTYLE MATHS</span><h1>Welcome to the <em>Magical Measurement Kingdom!</em></h1>'+
 '<p>Hi, Vishu! Help Dragon Pip measure toys, rulers, ribbons and castle doors. Earn stars as you explore eight colourful lessons.</p>'+
 '<div class="buttons"><button class="btn primary" data-a="level" data-i="'+n+'">▶ '+(totalC?"Continue adventure":"Start Level 1")+' →</button><button class="btn blue" data-a="nav" data-page="homework">🏠 Open homework</button></div>'+
 '<span class="tiny">No drawing or emoji typing. Just tap, think and learn. 🌈</span></div>'+
 '<div class="heroart">'+VIEW.hero()+'<span class="sparkle">✦</span><span class="sparkle two">✧</span></div></section>'+
 '<div class="quick"><div><strong>📏 8</strong><span>LEVELS</span></div><div><strong>🧩 '+allC+'</strong><span>CLASSWORK & QUIZ</span></div><div><strong>⭐ '+totalC+'</strong><span>STARS EARNED</span></div><div><strong>🏠 '+count(homework.flatMap(function(g){return g.qs}))+'/24</strong><span>HOMEWORK SOLVED</span></div></div>'+
 '<div class="sectiontitle"><div><h2>Choose a measurement mission</h2><p>Explore each level, or revisit an earlier one.</p></div><span class="pill green">GRADE 2 MATHS</span></div>'+
 '<div class="levelgrid">'+levels.map(function(l,i){var t=levelTotal(l),c=levelCount(l);return '<button class="level" data-tone="'+["mint","blue","yellow","pink"][i%4]+'" data-a="level" data-i="'+i+'"><span class="level-tag">LEVEL '+(i+1)+'</span><span class="level-icon">'+l.icon+'</span><h3>'+esc(l.title)+'</h3><p>'+esc(l.subtitle)+'</p><div class="level-bottom"><span>'+c+'/'+t+' stars</span><b>Explore →</b></div>'+bar(c,t)+'</button>'}).join("")+'</div>'+
 '<section class="homework-top"><div><span class="eyebrow">🏠 CHAPTER 2 HOMEWORK</span><h2>The Royal Homework Quest</h2><p class="sub">24 different questions in four missions, each with pictures and answer checking.</p><button class="btn primary" data-a="nav" data-page="homework">Start homework →</button></div><span class="figure">🧸📐</span></section></div>';
}
function resources(l){
 return '<div class="resources"><a class="resource" href="'+esc(l.video)+'" target="_blank" rel="noopener noreferrer"><span class="icon">🎬</span><span><b>Watch the lesson</b>'+esc(l.videoNote)+'</span></a>'+
 l.ixl.map(function(x){return '<a class="resource" href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer"><span class="icon">🎮</span><span><b>'+esc(x[0])+'</b>IXL practice ↗</span></a>'}).join("")+'</div>';
}
function introduction(l){
 return '<div class="whitecard"><span class="eyebrow">LEARN WITH DRAGON PIP</span><h2 style="margin-top:15px">'+esc(l.intro)+'</h2><p class="sub">'+esc(l.example)+'</p>'+
 VIEW.render(l.practice[0])+
 '<div class="lesson-note">💡 '+esc(l.tip)+'</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:19px"><button class="btn primary" data-a="tab" data-tab="practice">Start classwork →</button><button class="btn blue" data-a="tab" data-tab="quiz">Try level quiz</button></div></div>';
}
function questionsCard(q,qs,label){
 var old=store.answers[q.id];
 return '<section class="whitecard"><div class="prompthead"><span>'+esc(label)+' · QUESTION '+(scene.index+1)+' OF '+qs.length+'</span><span class="stars">⭐ +1</span></div>'+
 '<div class="dots">'+qs.map(function(v,i){return '<button class="'+(i===scene.index?"sel":done(v)?"correct":"")+'" data-a="move" data-i="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+'</button>'}).join("")+'</div>'+
 '<div style="display:flex;justify-content:space-between;align-items:start;gap:9px"><h3 class="prompt">'+esc(q.prompt)+'</h3><button class="btn blue small" data-a="speak" data-text="'+esc(q.prompt)+'" aria-label="Listen to question">🔊</button></div>'+
 VIEW.render(q)+
 '<span class="eyebrow" style="display:block;margin-bottom:11px">TAP YOUR ANSWER</span>'+
 '<div class="choicegrid">'+q.choices.map(function(v){return '<button class="choice '+(scene.answer===v?"sel":"")+'" data-a="pick" data-v="'+esc(v)+'">'+esc(v)+'</button>'}).join("")+'</div>'+
 '<div style="margin-top:15px"><label class="eyebrow" for="typedAnswer">OR TYPE YOUR ANSWER</label><input class="typed" id="typedAnswer" type="text" autocomplete="off" spellcheck="false" placeholder="Type here or tap above" value="'+esc(scene.answer)+'"></div>'+
 '<div class="answer-actions"><button class="hint" data-a="hint">💡 '+(scene.hint?"Hide hint":"Show hint")+'</button><button class="btn primary" data-a="check" '+(!scene.answer.trim()?"disabled":"")+'>Check my answer →</button></div>'+
 (scene.hint?'<div class="feedback try">💡 '+esc(q.hint)+'</div>':"")+
 (scene.notice?'<div class="feedback '+(scene.notice.right?"good":"try")+'" role="status"><strong>'+(scene.notice.right?"🌟 Brilliant! Star earned.":"🌷 Good try, detective!")+'</strong><div>'+esc(scene.notice.text)+'</div></div>':"")+
 (old?.correct&&!scene.notice?'<div class="feedback good">✅ You solved this clue before! You can practise again.</div>':"")+
 '<div class="navarrows"><button data-a="move" data-i="'+(scene.index-1)+'" '+(scene.index===0?"disabled":"")+'>← Previous</button><button class="go" data-a="next">'+(scene.index===qs.length-1?"Finish this set":"Next clue")+' →</button></div></section>';
}
function lesson(){
 var l=levels[scene.level],qs=scene.tab==="quiz"?l.quiz:l.practice;
 return '<div class="wrap"><button class="crumb" data-a="nav" data-page="home">← Back to Chapter 2</button>'+
 '<section class="lessonhero"><div><span class="eyebrow">CHAPTER 02 · LEVEL '+(scene.level+1)+' OF 8</span><h1>'+esc(l.title)+'</h1><p>'+esc(l.subtitle)+'</p></div><div class="bigcount">⭐ '+levelCount(l)+'/15<small>STARS</small></div><span class="bigemoji">'+l.icon+'</span></section>'+
 '<div class="lessoncols"><aside class="sidepanel"><h3>ALL EIGHT LEVELS</h3>'+
 levels.map(function(x,i){return '<button class="sidelesson '+(scene.level===i?"sel":"")+'" data-a="level" data-i="'+i+'"><span class="num">'+(i+1)+'</span><b>'+esc(x.title)+'</b>'+(count(x.quiz)===x.quiz.length?" ✔":"")+'</button>'}).join("")+
 '</aside><div class="stage"><div class="dragon-note"><span class="face">🐉</span><div><b>Dragon Pip says:</b><p>'+esc(l.example)+'</p></div><button class="btn blue small" data-a="speak" data-text="'+esc(l.example)+'">🔊</button></div>'+
 resources(l)+
 '<div class="tabs"><button class="'+(scene.tab==="learn"?"sel":"")+'" data-a="tab" data-tab="learn">📖 Learn</button><button class="'+(scene.tab==="practice"?"sel":"")+'" data-a="tab" data-tab="practice">🧩 Classwork ('+count(l.practice)+'/10)</button><button class="'+(scene.tab==="quiz"?"sel":"")+'" data-a="tab" data-tab="quiz">🏆 Quiz ('+count(l.quiz)+'/5)</button></div>'+
 (scene.tab==="learn"?introduction(l):questionsCard(qs[scene.index],qs,scene.tab==="quiz"?"QUIZ":"CLASSWORK"))+
 '<div class="lesson-note">💡 '+esc(l.tip)+'<br>Try the IXL skill and record your SmartScore in <strong>Progress</strong>.</div></div></div></div>';
}
function home(){
 var g=homework[scene.group],qs=g.qs,allH=homework.flatMap(function(x){return x.qs}),ref=levels[[2,1,3,6][scene.group]];
 return '<div class="wrap"><button class="crumb" data-a="nav" data-page="home">← Back to Chapter 2</button>'+
 '<section class="homework-top"><div><span class="eyebrow">🏠 CHAPTER 02 · MEASUREMENT HOMEWORK</span><h1>The Royal Homework Quest</h1><p class="sub">Four playful homework missions. Type numbers or tap an answer. No drawing is required.</p><span class="pill gold">⭐ '+count(allH)+'/24 solved</span></div><span class="figure">🏰📏</span></section>'+
 '<div class="homegrid">'+homework.map(function(x,i){return '<button class="'+(scene.group===i?"sel":"")+'" data-a="group" data-i="'+i+'"><b>'+x.icon+' '+esc(x.title)+'</b><small>'+count(x.qs)+'/6 correct</small>'+bar(count(x.qs),x.qs.length)+'</button>'}).join("")+'</div>'+
 '<div class="dragon-note"><span class="face">🐉</span><div><b>Homework clue:</b><p>'+esc(g.subtitle)+'. Take your time and check the ruler.</p></div></div>'+
 resources(ref)+questionsCard(qs[scene.index],qs,"HOMEWORK · "+g.title)+'</div>';
}
function stats(icon,value,label){return '<div class="stat"><b>'+icon+' '+value+'</b><span>'+label+'</span></div>'}
function progress(){
 var whole=levels.flatMap(function(l){return l.practice.concat(l.quiz)}),hw=homework.flatMap(function(g){return g.qs}),wrong=all.filter(function(q){return store.answers[q.id]&&!store.answers[q.id].correct});
 return '<div class="wrap"><span class="eyebrow">📊 MY LEARNING JOURNAL</span><h1>Look how much <em>you\'ve measured!</em></h1><p class="sub">Your measurement stars are saved in this browser. Chapter 1 rounding progress remains separate.</p>'+
 '<div class="stats">'+stats("⭐",stars()+"/"+all.length,"STARS COLLECTED")+stats("📏",levels.filter(function(l){return levelCount(l)===levelTotal(l)}).length+"/8","LEVELS MASTERED")+stats("🏆",count(whole)+"/"+whole.length,"CLASSWORK & QUIZZES")+stats("🏠",count(hw)+"/24","HOMEWORK")+'</div>'+
 '<section class="journal"><h2>Chapter 2 · All eight levels</h2>'+
 levels.map(function(l,i){var n=levelCount(l),t=levelTotal(l),has=attempted(l.practice.concat(l.quiz))>0;return '<div class="journalrow"><span class="icon">'+l.icon+'</span><span class="body"><b>'+(i+1)+'. '+esc(l.title)+'</b><small>'+count(l.practice)+'/10 classwork · '+count(l.quiz)+'/5 quiz</small>'+bar(n,t)+'</span><span class="tag">'+(n===t?"✅ Complete":has?"🟡 Started":"⏳ To do")+'</span></div>'}).join("")+'</section>'+
 '<section class="journal"><h2>🏠 Homework</h2>'+
 homework.map(function(g){return '<div class="journalrow"><span class="icon">'+g.icon+'</span><span class="body"><b>'+esc(g.title)+'</b><small>'+count(g.qs)+'/6 correct</small>'+bar(count(g.qs),6)+'</span><span class="tag">'+(count(g.qs)===6?"✅ Complete":"⏳ Pending")+'</span></div>'}).join("")+'</section>'+
 '<section class="journal"><h2>🧠 Need another try?</h2>'+(wrong.length?'<ul>'+wrong.slice(0,12).map(function(q){return '<li style="padding:6px 0;color:#7789a0;font-size:12px">'+esc(q.prompt)+'</li>'}).join("")+'</ul>':'<p class="sub">No attempted questions are currently marked incorrect. Unattempted work may remain.</p>')+'</section>'+
 '<section class="journal"><h2>📤 Share progress or move devices</h2><p class="sub">Share a summary with your teacher, or export your work and import it on another device. No typed answers are included in teacher summary links.</p>'+
 '<div class="report-actions"><button data-a="share">📋 Copy teacher report</button><button data-a="export">⬇ Export work</button><label class="btn blue small" style="cursor:pointer" for="measureImport">⬆ Import work<input id="measureImport" style="display:none" type="file" accept=".json,application/json"></label><button data-a="print">🖨 Print</button></div>'+
 '<div class="lesson-note">Progress saves on this device; it does not automatically sync to your teacher. Share a new report link whenever you finish more work.</div>'+
 '<h3 style="font-size:17px;margin:23px 0 10px">IXL SmartScores (optional)</h3><div class="homegrid">'+levels.map(function(l){return '<div><b>'+esc(l.title)+'</b><small>Enter your SmartScore</small><input class="typed" style="height:43px;font-size:14px;margin-top:8px" data-score="'+l.id+'" type="number" min="0" max="100" value="'+esc(store.ixl[l.id]??"")+'" placeholder="0–100"></div>'}).join("")+'</div><button class="btn primary" data-a="saveixl">Save my IXL scores</button></section></div>';
}
function render(){
 document.getElementById("page").innerHTML=scene.page==="home"?hero():scene.page==="lesson"?lesson():scene.page==="homework"?home():progress();
 var jar=document.getElementById("jar");if(jar)jar.textContent="⭐ "+stars();
 document.querySelectorAll(".mainnav [data-nav]").forEach(function(x){x.classList.toggle("sel",x.dataset.nav===scene.page)});
 document.querySelector(".mainnav").classList.toggle("show",scene.menu);
}
function report(){
 var summarize=function(ids){return [ids.filter(function(id){return store.answers[id]?.correct}).length,ids.filter(function(id){return !!store.answers[id]}).length]};
 var last=Object.values(store.answers).map(function(v){return v?.at}).filter(Boolean).sort().slice(-1)[0]||null;
 return {v:2,at:new Date().toISOString(),last:last,
 lv:levels.map(function(l){var score=store.ixl[l.id];return summarize(l.practice.map(function(q){return q.id})).concat(summarize(l.quiz.map(function(q){return q.id})),[Number.isInteger(score)?score:-1])}),
 hw:homework.map(function(h){return summarize(h.qs.map(function(q){return q.id}))}),
 errs:all.filter(function(q){return store.answers[q.id]&&!store.answers[q.id].correct}).map(function(q){return q.id}).slice(0,24)};
}
function teacherLink(){
 var b=new TextEncoder().encode(JSON.stringify(report())),str="";
 for(var i=0;i<b.length;i++)str+=String.fromCharCode(b[i]);
 var hash=btoa(str).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 return new URL("measurement-teacher.html#m="+hash,location.href).href;
}
async function share(){
 var url=teacherLink();
 try{await navigator.clipboard.writeText(url);alert("✅ Teacher report link copied. Share it privately on WhatsApp.")}catch(e){
 if(navigator.share){try{await navigator.share({url:url,title:"Vishu's Measurement progress report"});return}catch(e){}}
 window.prompt("Copy this progress report link:",url);
 }
}
function exportData(){
 var blob=new Blob([JSON.stringify({kind:"VishuMeasurementProgress",version:1,store:store},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="vishu-measurement-progress.json";a.click();setTimeout(function(){URL.revokeObjectURL(url)},500);
}
async function importData(file){
 if(!file)return;
 try{var x=JSON.parse(await file.text());if(x.kind!=="VishuMeasurementProgress"||x.version!==1||!x.store||typeof x.store.answers!=="object")throw Error("Unknown format");
 for(var entry of Object.entries(x.store.answers)){
 var id=entry[0],v=entry[1],q=byId[id];
 if(!q||!v||typeof v!=="object")continue;
 var old=store.answers[id];if(!old||!old.correct)store.answers[id]={answer:String(v.answer||"").slice(0,90),correct:!!v.correct&&norm(v.answer)===norm(q.answer),attempts:Math.min(999,Number(v.attempts)||0),at:String(v.at||"")};
 }
 for(var key of Object.keys(x.store.ixl||{})){var n=Number(x.store.ixl[key]);if(levels.some(function(l){return l.id===key})&&Number.isInteger(n)&&n>=0&&n<=100)store.ixl[key]=n}
 save();nav("progress");alert("✅ Your progress was imported.");
 }catch(e){alert("Please choose a valid Vishu Measurement progress file.")}
}
document.addEventListener("click",function(evt){
 var b=evt.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;
 switch(a){
 case "nav":nav(b.dataset.page);break;
 case "level":openLevel(Number(b.dataset.i));break;
 case "tab":scene.tab=b.dataset.tab;scene.index=0;scene.notice=null;scene.answer="";scene.hint=false;render();break;
 case "move":move(Number(b.dataset.i));break;
 case "next":next();break;
 case "group":group(Number(b.dataset.i));break;
 case "pick":scene.answer=b.dataset.v;scene.notice=null;render();break;
 case "check":check();break;
 case "hint":scene.hint=!scene.hint;render();break;
 case "speak":speak(b.dataset.text||currentQ()?.prompt||"");break;
 case "menu":scene.menu=!scene.menu;render();break;
 case "share":void share();break;
 case "export":exportData();break;
 case "print":window.print();break;
 case "saveixl":document.querySelectorAll("[data-score]").forEach(function(x){var t=x.value.trim(),n=Number(t);if(t&&Number.isInteger(n)&&n>=0&&n<=100)store.ixl[x.dataset.score]=n});save();alert("✅ SmartScores saved!");render();break;
 }
});
document.addEventListener("input",function(e){if(e.target.id!=="typedAnswer")return;scene.answer=e.target.value;scene.notice=null;var c=document.querySelector('[data-a="check"]');if(c)c.disabled=!scene.answer.trim()});
document.addEventListener("keydown",function(e){if(e.target.id==="typedAnswer"&&e.key==="Enter"){e.preventDefault();check()}});
document.addEventListener("change",function(e){if(e.target.id==="measureImport")void importData(e.target.files[0])});

/* Direct chapter-card navigation. Keep the existing browser progress key unchanged. */
try{
 var args=new URLSearchParams(location.search);
 var ix=args.get("level"),groupIx=args.get("group");
 if(ix!==null&&/^[0-7]$/.test(ix)){
   scene.page="lesson";scene.level=Number(ix);scene.tab=args.get("tab")==="quiz"?"quiz":"practice";
   var qset=scene.tab==="quiz"?levels[scene.level].quiz:levels[scene.level].practice;
   var first=qset.findIndex(function(q){return !done(q)});
   scene.index=first<0?0:first;
 } else if(groupIx!==null&&/^[0-3]$/.test(groupIx)){
   scene.page="homework";scene.group=Number(groupIx);
 } else if(args.get("page")==="progress")scene.page="progress";
}catch(error){console.warn("Could not open chapter deep link",error)}
render();
})();
