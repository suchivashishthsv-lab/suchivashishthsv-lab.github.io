(function(){
"use strict";
const ROOT=document.getElementById("teacher-root");
const PIN_KEY="suchi-ed-teacher-passphrase-v1";
const SESSION_KEY="suchi-ed-teacher-session-until";
const CHECKER_KEY="suchi-ed-writing-checker-v2";
const PORTAL_KEY="aarav-ela-portal-v1";
const DEC28_KEY="aarav-ela-dec28-v1";
const LEGACY_KEY="aarav-ela-adventure-v1";
const TTL=20*60*1000;
const PBKDF2_ITERATIONS=180000;
const clean=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")||{};}catch{return {};}};
let unlocked=false;
let selectedSource="all",filterQuery="";
function gateTemplate(){
 const configured=!!localStorage.getItem(PIN_KEY);
 return '<section class="gate"><div class="gate-illustration">🔒</div><h1>Teacher Writing Dashboard</h1><p>Track Aarav’s writing, common mistakes and improvements on this browser.</p>'+
 '<form id="teacher-gate-form"><label for="secret">'+(configured?"Teacher passphrase":"Create a teacher passphrase")+'</label><input id="secret" type="password" autocomplete="'+(configured?"current-password":"new-password")+'" required minlength="8" placeholder="At least 8 characters">'+
 (!configured?'<label for="secret-confirm">Confirm passphrase</label><input id="secret-confirm" type="password" autocomplete="new-password" minlength="8" required placeholder="Enter it again">':"")+
 '<button type="submit">'+(configured?"Unlock dashboard":"Protect this dashboard")+'</button><div class="error" role="alert" id="teacher-error"></div></form>'+
 '<div class="notice"><strong>Privacy on a shared device</strong><p>This passphrase hides the report from casual viewing, but a static website cannot provide secure online owner-only access. Data is stored in this browser and is not synced from a student’s other device. Use a teacher-controlled browser for reviewing records.</p></div></section>';
}
const hex=buf=>Array.from(new Uint8Array(buf)).map(x=>x.toString(16).padStart(2,"0")).join("");
const randSalt=()=>{const x=new Uint8Array(16);crypto.getRandomValues(x);return hex(x.buffer)};
async function derive(secret,salt){
 const keyMaterial=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),"PBKDF2",false,["deriveBits"]);
 const bytes=new Uint8Array(salt.match(/.{2}/g).map(x=>parseInt(x,16)));
 const key=await crypto.subtle.deriveBits({name:"PBKDF2",salt:bytes,iterations:PBKDF2_ITERATIONS,hash:"SHA-256"},keyMaterial,256);
 return hex(key);
}
function errorText(s){const n=document.getElementById("teacher-error");if(n)n.textContent=s;}
async function submitGate(e){
 e.preventDefault();
 if(!crypto?.subtle){errorText("A secure HTTPS connection is required for this local passphrase gate.");return;}
 const input=document.getElementById("secret").value;
 if(input.length<8){errorText("Please use at least eight characters.");return;}
 const configured=read(PIN_KEY);
 if(!configured.salt){
  if(input!==document.getElementById("secret-confirm").value){errorText("The two passphrases do not match.");return;}
  const salt=randSalt(),hash=await derive(input,salt);
  localStorage.setItem(PIN_KEY,JSON.stringify({salt,hash,createdAt:new Date().toISOString()}));
 }else{
  const hash=await derive(input,configured.salt);
  if(hash!==configured.hash){errorText("That passphrase is not correct. Try again.");return;}
 }
 unlocked=true;sessionStorage.setItem(SESSION_KEY,String(Date.now()+TTL));renderReport();
}
function getAll(){
 const checked=read(CHECKER_KEY);
 const portal=read(PORTAL_KEY);
 const dec28=read(DEC28_KEY);
 const legacy=read(LEGACY_KEY);
 const raw=checked.responses||{};
 const answers=Object.values(raw).filter(r=>r&&typeof r==="object"&&r.id&&r.prompt).map(r=>({...r,attempts:Array.isArray(r.attempts)?r.attempts:[],source:r.source||"portal"}));
 const seen=new Set(answers.map(r=>r.source+":"+r.id));
 const addDrafts=(source,items)=>{
  for(const [id,val] of Object.entries(items||{})){
   if(typeof val!=="string"||!val.trim()||seen.has(source+":"+id))continue;
   answers.push({key:source+":"+id,id,source,prompt:"Previously saved answer (legacy activity "+id+")",draft:val,revision:"",attempts:[],updatedAt:"Previously saved"});
  }
 };
 addDrafts("portal",portal.writing);
 addDrafts("dec28",dec28.writing);
 addDrafts("chapter1",legacy.writing);
 addDrafts("chapter2",legacy.chapter2?.writing);
 answers.sort((a,b)=>String(b.updatedAt||"").localeCompare(String(a.updatedAt||"")));
 return {answers,portal,legacy,dec28};
}
function summarize(items){
 const result={total:items.length,checked:0,attempts:0,improved:0,grammar:{},concept:{},dates:[]};
 for(const r of items){
  const arr=r.attempts||[];
  if(arr.length)result.checked++;
  result.attempts+=arr.length;
  if(arr.length>1){
   const f=arr[0].analysis||{},l=arr.at(-1).analysis||{};
   if((l.grammar?.issues?.length||0)<(f.grammar?.issues?.length||0)||(l.missing?.length||0)<(f.missing?.length||0))result.improved++;
  }
  for(const att of arr){
   const a=att.analysis||{};
   for(const x of a.grammar?.issues||[])result.grammar[x.incorrect+" → "+x.correct]=(result.grammar[x.incorrect+" → "+x.correct]||0)+1;
   for(const x of a.missing||[])result.concept[x.label]=(result.concept[x.label]||0)+1;
   if(att.submittedAt)result.dates.push(att.submittedAt);
  }
 }
 return result;
}
const topItems=obj=>Object.entries(obj||{}).sort((a,b)=>b[1]-a[1]).slice(0,8);
function exportReport(){
 if(!unlocked)return;
 const all=getAll();
 const json={exported:new Date().toISOString(),student:all.legacy.name||"Aarav",writing:all.answers,dec28:all.dec28,wordDetective:{finishedAt:all.portal.finishedAt||{},writingChecks:all.portal.writingChecks||{}},chapter1:{completedLevels:all.legacy.done||[]},chapter2:{completedLevels:all.legacy.chapter2?.done||[]}};
 const b=new Blob([JSON.stringify(json,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(b),a=document.createElement("a");
 a.href=url;a.download="aarav-teacher-writing-report.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function attemptBlock(a,i){
 const q=a.analysis||{};
 return '<details class="attempt"><summary>Attempt '+(i+1)+' · '+clean(a.submittedAt?new Date(a.submittedAt).toLocaleString():"Saved")+
 ' · '+(q.conceptsFound??0)+'/'+(q.totalCriteria??"?")+' expected ideas spotted</summary>'+
 '<div><h4>Student\'s submitted answer</h4><p class="submitted">'+clean(a.text||"")+'</p>'+
 '<h4>Feedback recorded at submission</h4><p>'+clean(q.encouraging||"")+'</p>'+
 (q.grammar?.issues?.length?'<p><strong>Grammar:</strong> '+q.grammar.issues.map(x=>clean(x.incorrect+" → "+x.correct)).join("; ")+'</p>':"")+
 (q.missing?.length?'<p><strong>Missing ideas:</strong> '+q.missing.map(x=>clean(x.label)).join("; ")+'</p>':"")+
 (q.improvements?.concepts?.length||q.improvements?.grammar?.length?'<p><strong>Improvements:</strong> '+[...(q.improvements?.concepts||[]),...(q.improvements?.grammar||[])].map(clean).join("; ")+'</p>':"")+
 '</div></details>';
}
function reportRow(r){
 const arr=r.attempts||[],last=arr.at(-1),a=last?.analysis||{},label=r.source==="portal"?"Word Detective":r.source==="chapter1"?"Chapter 1":r.source==="dec28"?"28 Dec Grammar":"Chapter 2";
 return '<article class="response"><div class="response-head"><div><span class="source">'+clean(label)+'</span><h3>'+clean(r.prompt)+'</h3><p>'+arr.length+' checked attempt'+(arr.length===1?"":"s")+(arr.length?" · Latest "+new Date(last.submittedAt).toLocaleString():" · Saved draft only")+'</p></div><span class="state '+(arr.length?"checked":"draft")+'">'+(arr.length?"Checked":"Draft")+'</span></div>'+
 (arr.length?'<div class="scores"><span>🟢 Recognized ideas '+(a.conceptsFound??0)+'/'+(a.totalCriteria??"?")+'</span><span>🔴 Grammar items '+(a.grammar?.issues?.length||0)+'</span><span>🟠 Missing ideas '+(a.missing?.length||0)+'</span></div>':"")+
 '<details><summary>View answers and feedback</summary><div class="response-body">'+
 (arr.length?arr.map(attemptBlock).join(""):'<p class="submitted">'+clean(r.draft||"")+'</p><p class="small">This older response was saved before the new checker was used.</p>')+'</div></details></article>';
}
function statsCard(symbol,value,desc){return '<div class="stat"><span>'+symbol+'</span><strong>'+value+'</strong><small>'+desc+'</small></div>';}
function renderReport(){
 if(!unlocked){ROOT.innerHTML=gateTemplate();return;}
 const data=getAll(),all=data.answers,items=all.filter(r=>(selectedSource==="all"||r.source===selectedSource)&&(!filterQuery||[r.prompt,r.id,r.source,r.draft,...(r.attempts||[]).map(a=>a.text)].join(" ").toLowerCase().includes(filterQuery.toLowerCase())));
 const summary=summarize(all),currentSummary=summarize(items);
 ROOT.innerHTML='<section class="report-header"><div><span class="eyebrow">TEACHER WRITING DASHBOARD · '+clean(data.legacy.name||"Aarav")+'</span><h1>Writing development</h1><p>A view of this browser\'s saved responses, feedback histories and recurring patterns.</p></div><div class="actions"><button data-export="true">Download report ↓</button><button data-lock="true" class="light">Lock dashboard 🔒</button></div></section>'+
 '<section class="stats">'+statsCard("📝",summary.total,"Responses saved")+statsCard("✅",summary.checked,"Answers checked")+statsCard("🔄",summary.attempts,"Total attempts")+statsCard("🌱",summary.improved,"Responses improved")+'</section>'+
 '<div class="sections"><section class="insights"><h2>Common spelling and grammar corrections</h2>'+
 (topItems(summary.grammar).length?'<ul>'+topItems(summary.grammar).map(([name,n])=>'<li><strong>'+clean(name)+'</strong><span>'+n+' time'+(n!==1?"s":"")+'</span></li>').join("")+'</ul>':'<p>No recurring spelling errors recorded yet.</p>')+
 '</section><section class="insights"><h2>Concepts needing reinforcement</h2>'+
 (topItems(summary.concept).length?'<ul>'+topItems(summary.concept).map(([name,n])=>'<li><strong>'+clean(name)+'</strong><span>'+n+' time'+(n!==1?"s":"")+'</span></li>').join("")+'</ul>':'<p>Concept feedback will appear after written answers are checked.</p>')+'</section></div>'+
 '<section class="insights milestones"><h2>Completed learning activities</h2><p>Word Detective check completions: '+Object.values(data.portal.writingChecks||{}).filter(n=>n>0).length+
 ' · Chapter 1 missions: '+(data.legacy.done?.length||0)+'/5 · Chapter 2 missions: '+(data.legacy.chapter2?.done?.length||0)+'/5 · 28 Dec sets: '+(data.dec28.done?.length||0)+'/8</p>'+
 '<p>Revision growth: '+summary.improved+' responses show fewer flagged grammar or missing-concept items than on their first attempt.</p></section>'+
 '<div class="report-controls"><h2>Individual student responses</h2><label>Chapter <select id="source-filter"><option value="all" '+(selectedSource==="all"?"selected":"")+'>All chapters</option><option value="portal" '+(selectedSource==="portal"?"selected":"")+'>Word Detective</option><option value="chapter1" '+(selectedSource==="chapter1"?"selected":"")+'>Chapter 1</option><option value="chapter2" '+(selectedSource==="chapter2"?"selected":"")+'>Chapter 2</option><option value="dec28" '+(selectedSource==="dec28"?"selected":"")+'>28 Dec Grammar</option></select></label><label>Find a question <input id="query-filter" type="search" value="'+clean(filterQuery)+'" placeholder="Search question or answer"></label></div>'+
 '<div class="response-list">'+(items.length?items.map(reportRow).join(""):'<div class="insights"><p>No responses match this filter yet.</p></div>')+'</div>'+
 '<p class="footer-warning">This report is available only for writing saved in this browser. A passphrase discourages casual viewing; secure owner-only remote access requires a hosted login and a private database. No online AI assessment is used. Feedback comes from grade-appropriate question rubrics.</p>';
}
document.addEventListener("submit",e=>{
 if(e.target?.id!=="teacher-gate-form")return;submitGate(e);
});
document.addEventListener("click",e=>{
 const t=e.target?.closest("button");if(!t)return;
 if(t.hasAttribute("data-lock")){sessionStorage.removeItem(SESSION_KEY);unlocked=false;renderReport();}
 if(t.hasAttribute("data-export"))exportReport();
});
document.addEventListener("change",e=>{
 if(!unlocked)return;
 if(e.target?.id==="source-filter"){selectedSource=e.target.value;renderReport();}
});
document.addEventListener("input",e=>{
 if(!unlocked)return;
 if(e.target?.id==="query-filter"){
  filterQuery=e.target.value;
  // Update only results, without stealing the search field's focus.
  const data=getAll();
  const items=data.answers.filter(r=>(selectedSource==="all"||r.source===selectedSource)&&(!filterQuery||[r.prompt,r.id,r.source,r.draft,...(r.attempts||[]).map(a=>a.text)].join(" ").toLowerCase().includes(filterQuery.toLowerCase())));
  const list=document.querySelector(".response-list");if(list)list.innerHTML=items.length?items.map(reportRow).join(""):'<div class="insights">No responses match the search.</div>';
 }
});
try{
 const session=Number(sessionStorage.getItem(SESSION_KEY)||"0");
 if(session>Date.now()&&!!localStorage.getItem(PIN_KEY)){unlocked=true;}
}catch{}
renderReport();
})();