
(function(){
"use strict";
const DATA=window.NK_DASHBOARD_DATA;if(!DATA||!DATA.chapters){document.querySelector("main").textContent="Could not load the learning dashboard.";return}
const chapters=DATA.chapters;
const state={tabs:{rounding:"classwork",measurement:"classwork",timemoney:"classwork"},menu:false};
const byId=Object.fromEntries(chapters.map(c=>[c.id,c]));
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function read(c){try{const x=JSON.parse(localStorage.getItem(c.key)||"null");if(x&&typeof x==="object"&&x.answers)return x}catch(e){}return {answers:{},ixl:{}}}
function solved(a,id){return !!a[id]?.correct}
function done(a,ids){return ids.filter(id=>solved(a,id)).length}
function attempted(a,ids){return ids.filter(id=>!!a[id]).length}
function allIDs(c){return c.levels.flatMap(l=>l.practiceIds.concat(l.quizIds)).concat(c.homework.flatMap(g=>g.ids))}
function stageUrl(c,index,tab){const l=c.levels[index];const params=c.id==="rounding"?"level="+encodeURIComponent(l.id):"level="+index;return c.href+"?"+params+"&tab="+tab}
function hwUrl(c,i){return c.href+"?group="+i}
function prog(n,total){return '<div class="micro"><div style="width:'+Math.round(total?n/total*100:0)+'%"></div></div>'}
function totals(){
 let answers=0,possible=0,complete=0,started=0,last="";
 for(const c of chapters){
  const a=read(c).answers,ids=allIDs(c);answers+=done(a,ids);possible+=ids.length;
  for(const l of c.levels){const lid=l.practiceIds.concat(l.quizIds);if(done(a,lid)===lid.length)complete++;if(attempted(a,lid))started++}
  for(const x of Object.values(a)){if(x&&typeof x.at==="string"&&x.at>last)last=x.at}
 }
 return {answers,possible,complete,started,last};
}
function nextStage(c){
 const a=read(c).answers;
 let idx=c.levels.findIndex(l=>done(a,l.practiceIds.concat(l.quizIds))<l.practiceIds.length+l.quizIds.length);
 if(idx<0)idx=0;
 const l=c.levels[idx],tab=done(a,l.practiceIds)<l.practiceIds.length?"practice":"quiz";
 return {url:stageUrl(c,idx,tab),name:l.title,index:idx};
}
function classwork(c,a){
 return '<div class="chapterlist" role="region" aria-label="'+esc(c.title)+' classwork levels">'+c.levels.map((l,i)=>{
 const p=done(a,l.practiceIds),q=done(a,l.quizIds),n=p+q,max=l.practiceIds.length+l.quizIds.length;
 const status=n===max?"✅ Mastered":attempted(a,l.practiceIds.concat(l.quizIds))?"🟡 Started":"⏳ To do";
 return '<article class="lrow"><div class="lrowicon" aria-hidden="true">'+l.icon+'</div><div class="lrowmain"><b>Level '+(i+1)+' · '+esc(l.title)+'</b><small>Classwork '+p+'/'+l.practiceIds.length+' · Quiz '+q+'/'+l.quizIds.length+' · '+status+'</small>'+prog(n,max)+'</div>'+
 '<div class="lrowactions"><a href="'+stageUrl(c,i,"practice")+'" aria-label="Open classwork '+esc(l.title)+'">Classwork ↗</a><a href="'+stageUrl(c,i,"quiz")+'" aria-label="Open quiz '+esc(l.title)+'">Quiz ↗</a></div></article>';
 }).join("")+'</div>';
}
function homework(c,a){
 return '<div class="hwdate">'+(c.id==="rounding"?"📅 Homework dated 15 December 2026":c.id==="measurement"?"📚 Chapter 2 · Measurement Homework":"📅 Chapter 3 · Homework dated 29 December 2026")+'</div>'+
 '<div class="chapterlist" role="region" aria-label="'+esc(c.title)+' homework missions">'+c.homework.map((h,i)=>{
 const n=done(a,h.ids),mx=h.ids.length;
 return '<article class="lrow hwrow"><div class="lrowicon" aria-hidden="true">'+h.icon+'</div><div class="lrowmain"><b>'+esc(h.title)+'</b><small>'+n+'/'+mx+' correct · '+(n===mx?"✅ Done":attempted(a,h.ids)?"🟡 In progress":"⏳ Not started")+'</small>'+prog(n,mx)+'</div><div class="lrowactions"><a href="'+hwUrl(c,i)+'" aria-label="Open homework '+esc(h.title)+'">Homework ↗</a></div></article>';
 }).join("")+'</div>';
}
function card(c){
 const a=read(c).answers,ids=allIDs(c),n=done(a,ids),t=ids.length;
 const tab=state.tabs[c.id];
 return '<section class="chapter '+(c.id==="rounding"?"round":c.id==="measurement"?"measure":"clock")+'" id="chapter-'+c.number+'">'+
 '<div class="chapterhead"><div><span class="chapterlabel">✦ CHAPTER '+String(c.number).padStart(2,"0")+'</span><h3>'+esc(c.title)+'</h3><p>'+esc(c.short)+'</p></div><div class="chaptericon" aria-hidden="true">'+c.icon+'</div></div>'+
 '<div class="chapterstats"><span class="total">⭐ '+n+' / '+t+' saved</span><div class="progress"><div style="width:'+Math.round(n/t*100)+'%"></div></div></div>'+
 '<div class="chaptertabs" role="tablist" aria-label="'+esc(c.title)+' activity type">'+
 '<button type="button" role="tab" aria-selected="'+(tab==="classwork")+'" class="'+(tab==="classwork"?"active":"")+'" data-ch="'+c.id+'" data-tab="classwork">📖 Classwork · '+c.levels.length+' levels</button>'+
 '<button type="button" role="tab" aria-selected="'+(tab==="homework")+'" class="'+(tab==="homework"?"active":"")+'" data-ch="'+c.id+'" data-tab="homework">🏠 Homework · '+c.homework.length+' sets</button></div>'+
 '<div class="chapterbody">'+(tab==="classwork"?classwork(c,a):homework(c,a))+'</div>'+
 '<div class="chapterfooter"><span>Progress saved on this browser</span><a href="'+c.href+'">Open full chapter ↗</a></div>'+
 '</section>';
}
function render(){
 const stats=totals(),current=nextStage(chapters[2]);
 const last=stats.last?new Date(stats.last).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"No work saved here yet";
 document.getElementById("content").innerHTML=
 '<div class="container"><div class="intro">'+
 '<section class="welcome"><span class="eyebrow">🌈 VISHU’S PERSONAL LEARNING SPACE</span><h1>Hello, <em>Vishu!</em> 👋<br>Ready for another maths adventure?</h1>'+
 '<p>Your colourful learning kingdom has three complete chapters. Study in little steps, practise with pictures, finish homework, and collect stars for your hard work.</p>'+
 '<div class="actions"><a class="primary" href="'+current.url+'">✨ Continue Chapter 3 <span aria-hidden="true">→</span></a><a class="outline" href="#chapter-1">🌈 Review Chapter 1</a></div></section>'+
 '<aside class="profile" aria-label="Student profile"><div class="profilehead"><div class="avatar" aria-hidden="true">🐉</div><div><h2>Vishu</h2><small>MY STUDENT PROFILE</small><span class="profilebadge">Grade 2 · Maths Explorer</span></div></div>'+
 '<div class="profilefields"><div class="field"><small>CLASS</small><b>Grade 2</b></div><div class="field"><small>SUBJECT</small><b>Mathematics</b></div>'+
 '<div class="field"><small>LEARNING PLAN</small><b>Georgia Grade 2</b></div><div class="field current"><small>CURRENT CHAPTER</small><b>Time & Money Town</b></div></div></aside></div>'+
 '<div class="strip"><div class="stat"><b>📚 3</b><span>LEARNING CHAPTERS</span></div><div class="stat"><b>🏆 32</b><span>LEVELS & ADVENTURES</span></div>'+
 '<div class="stat"><b>⭐ '+stats.answers+'</b><span>CORRECT CLUES ON THIS DEVICE</span></div><div class="stat"><b>📅 '+esc(last)+'</b><span>LAST SAVED ANSWER HERE</span></div></div>'+
 '<div class="sectionhead" id="chapters"><div><h2>My Maths Chapters</h2><p>Pick a chapter, then choose Classwork or Homework. Every level is available below.</p></div><span class="tag">SUCHISTYLE ✨</span></div>'+
 '<div class="chapters">'+chapters.map(card).join("")+'</div>'+
 '<div class="lower"><div class="bottomcard one"><div class="symbol">🎯</div><h3>What should I learn next?</h3><p>Start with <strong>'+esc(current.name)+'</strong> in Chapter 3, then watch the short video, complete the classwork, practise on IXL and try the quiz.</p><a href="'+current.url+'">Continue learning →</a></div>'+
 '<div class="bottomcard two"><div class="symbol">🔐</div><h3>For the teacher</h3><p>Your owner dashboard keeps imported progress reports encrypted on your device. To see work done on another phone, ask the parent to share a progress report from that phone.</p><a href="owner.html">Open owner progress dashboard →</a></div></div>'+
 '<div class="footer"><span>🐉 Vishu’s Number Kingdom · Suchistyle Learning</span><span>Only a student nickname appears publicly. Work stays in each browser until a report is shared.</span></div></div>';
 document.querySelector(".navitems").classList.toggle("show",state.menu);
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-tab]");if(b&&b.dataset.ch&&byId[b.dataset.ch]){
  state.tabs[b.dataset.ch]=b.dataset.tab==="homework"?"homework":"classwork";render();return;
 }
 const toggle=e.target.closest("[data-menu]");if(toggle){state.menu=!state.menu;document.querySelector(".navitems").classList.toggle("show",state.menu);}
});
render();
})();
