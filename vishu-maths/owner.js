
(function(){
"use strict";
const DATA=window.NK_DASHBOARD_DATA;
const VAULTKEY="nkVishuOwnerEncryptedVaultV1";
const LEGACY={rounding:"vishuMathTeacherReportV1",measurement:"vishuMeasurementTeacherSnapshotV1"};
const byId=Object.fromEntries(DATA.chapters.map(c=>[c.id,c]));
const viewTabs={rounding:"classwork",measurement:"classwork",timemoney:"classwork"};
let secretKey=null,saltBytes=null,vault=null,idleTimer=null;
const $=id=>document.getElementById(id);
const enc=new TextEncoder(),dec=new TextDecoder();
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function bytesToB64(bytes){let s="";for(const b of bytes)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function b64ToBytes(s){if(!/^[a-zA-Z0-9_-]+$/.test(s)||s.length>30000)throw Error("Invalid encoding");const raw=atob(s.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(raw,c=>c.charCodeAt(0))}
function sread(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}}
function valid(c,obj){
 if(!obj||typeof obj!=="object"||obj.v!==(c.id==="rounding"?1:2)||!Array.isArray(obj.lv)||!Array.isArray(obj.hw))return false;
 if(obj.lv.length!==c.levels.length||obj.hw.length!==c.homework.length)return false;
 for(let i=0;i<c.levels.length;i++){
  const l=c.levels[i],r=obj.lv[i];if(!Array.isArray(r)||r.length!==5||r.some(v=>!Number.isInteger(v))||r[0]<0||r[1]<0||r[2]<0||r[3]<0||r[4]<-1||r[4]>100||r[0]>r[1]||r[1]>l.practiceIds.length||r[2]>r[3]||r[3]>l.quizIds.length)return false;
 }
 for(let i=0;i<c.homework.length;i++){
  const r=obj.hw[i],h=c.homework[i];if(!Array.isArray(r)||r.length!==2||r.some(v=>!Number.isInteger(v))||r[0]<0||r[1]<0||r[0]>r[1]||r[1]>h.ids.length)return false;
 }
 if(obj.errs&&(!Array.isArray(obj.errs)||obj.errs.length>40||obj.errs.some(x=>typeof x!=="string"||x.length>120)))return false;
 return true;
}
function clean(c,x){
 if(!valid(c,x))throw Error("The progress report does not match this chapter.");
 return {
  v:x.v,
  at:typeof x.at==="string"?x.at.slice(0,42):new Date().toISOString(),
  last:typeof x.last==="string"?x.last.slice(0,42):null,
  lv:x.lv.map(r=>r.slice(0,5)),
  hw:x.hw.map(r=>r.slice(0,2)),
  errs:(x.errs||[]).filter(id=>Object.hasOwn(DATA.prompts,id)).slice(0,35)
 };
}
async function derive(password,salt){
 if(!crypto?.subtle)throw Error("Secure encryption is unavailable in this browser.");
 const material=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveKey"]);
 return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:200000,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function persist(){
 if(!secretKey||!saltBytes||!vault)throw Error("Unlock the owner dashboard first.");
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const ciphertext=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},secretKey,enc.encode(JSON.stringify(vault))));
 localStorage.setItem(VAULTKEY,JSON.stringify({v:1,salt:bytesToB64(saltBytes),iv:bytesToB64(iv),data:bytesToB64(ciphertext)}));
}
async function migration(){
 let changed=false,migrated=0;
 for(const c of DATA.chapters){
  const existing=LEGACY[c.id]?sread(LEGACY[c.id]):null;
  if(!vault.reports[c.id]&&valid(c,existing)){vault.reports[c.id]=clean(c,existing);changed=true;migrated++;}
 }
 if(changed){
  await persist();
  for(const c of DATA.chapters){if(LEGACY[c.id]&&valid(c,sread(LEGACY[c.id])))localStorage.removeItem(LEGACY[c.id]);}
 }
 return migrated;
}
function locked(message=""){
 $('locked').classList.remove('hidden');$('dashboard').classList.add('hidden');
 $('loginTitle').textContent=sread(VAULTKEY)?"Unlock your private dashboard":"Create your private owner password";
 $('loginIntro').textContent=sread(VAULTKEY)?"Enter your owner password to read saved progress reports.":"Choose a private password with at least 12 characters. Your reports will be encrypted in this browser.";
 $('confirmRow').classList.toggle('hidden',!!sread(VAULTKEY));
 $('reset').classList.toggle('hidden',!sread(VAULTKEY));
 $('loginBtn').textContent=sread(VAULTKEY)?"🔓 Unlock progress":"🔐 Create secure dashboard";
 $('loginError').textContent=message;
}
function lockNow(){
 clearTimeout(idleTimer);
 secretKey=null;saltBytes=null;vault=null;
 $('pass').value="";$('pass2').value="";locked();
}
function arm(){if(!secretKey)return;clearTimeout(idleTimer);idleTimer=setTimeout(lockNow,20*60*1000)}
async function openVault(){
 const pass=$('pass').value;
 $('loginError').textContent="";
 if(!pass){$('loginError').textContent="Please enter your owner password.";return}
 $('loginBtn').disabled=true;
 try{
  const saved=sread(VAULTKEY);
  if(saved){
   if(saved.v!==1||!saved.salt||!saved.iv||!saved.data)throw Error("The encrypted data format isn't recognised.");
   const salt=b64ToBytes(saved.salt);
   const key=await derive(pass,salt);
   const plaintext=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64ToBytes(saved.iv)},key,b64ToBytes(saved.data));
   const state=JSON.parse(dec.decode(plaintext));
   if(!state||state.v!==1||typeof state.reports!=="object")throw Error("The saved owner dashboard has an invalid format.");
   secretKey=key;saltBytes=salt;vault=state;
  }else{
   if(pass.length<12)throw Error("Choose at least 12 characters for your owner password.");
   if(pass!==$('pass2').value)throw Error("The two password entries are different.");
   saltBytes=crypto.getRandomValues(new Uint8Array(16));
   secretKey=await derive(pass,saltBytes);
   vault={v:1,reports:{rounding:null,measurement:null,timemoney:null},createdAt:new Date().toISOString()};
   await persist();
  }
  $('pass').value="";$('pass2').value="";
  const migrated=await migration();
  $('locked').classList.add('hidden');$('dashboard').classList.remove('hidden');
  $('vaultMessage').textContent=migrated?"✅ "+migrated+" previously saved report(s) moved into the encrypted owner view.":"🔐 Owner reports are encrypted on this device. Student answers stay in their own browsers.";
  draw();arm();
  if(location.hash.startsWith("#t=")){
    try{await importReport(location.href);history.replaceState(null,"",location.pathname);}catch(err){$('importStatus').textContent="⚠️ "+String(err.message||err);}
  }
 }catch(e){
  secretKey=null;saltBytes=null;vault=null;
  $('loginError').textContent=e?.name==="OperationError"?"That password is incorrect. Please try again.":String(e.message||"Couldn't unlock the dashboard.");
 }finally{$('loginBtn').disabled=false}
}
function chapterStats(c,r){
 const p=c.levels.reduce((a,l,i)=>a+r.lv[i][0],0);
 const q=c.levels.reduce((a,l,i)=>a+r.lv[i][2],0);
 const h=c.homework.reduce((a,l,i)=>a+r.hw[i][0],0);
 const pa=c.levels.reduce((a,l,i)=>a+r.lv[i][1],0);
 const qa=c.levels.reduce((a,l,i)=>a+r.lv[i][3],0);
 const ha=c.homework.reduce((a,l,i)=>a+r.hw[i][1],0);
 const ptotal=c.levels.reduce((a,l)=>a+l.practiceIds.length,0);
 const qtotal=c.levels.reduce((a,l)=>a+l.quizIds.length,0);
 const htotal=c.homework.reduce((a,l)=>a+l.ids.length,0);
 return {p,q,h,pa,qa,ha,ptotal,qtotal,htotal,correct:p+q+h,total:ptotal+qtotal+htotal,mastered:c.levels.filter((l,i)=>r.lv[i][0]===l.practiceIds.length&&r.lv[i][2]===l.quizIds.length).length};
}
function status(n,total,attempt){return n===total?"done":attempt>0?"started":"todo"}
function chip(n,total,attempt){
 const s=status(n,total,attempt);
 return '<span class="chip '+s+'">'+(s==="done"?"✅ Completed":s==="started"?"🟡 In progress":"⏳ To do")+'</span>';
}
function bar(n,total){return '<div class="ctrack"><div style="width:'+(total?Math.round(100*n/total):0)+'%"></div></div>'}
function emptyReport(c){return '<div class="emptyreport"><span class="icon">'+c.icon+'</span><strong>No '+esc(c.title)+' report shared yet.</strong><br>Paste a parent report below or read progress from this same browser.<br><small>No unreported activity is labelled as incomplete.</small></div>'}
function renderChapter(c){
 const r=vault.reports[c.id];
 if(!r)return '<section class="panel" id="report-'+c.id+'"><div class="panelhead"><h2>'+c.icon+' Chapter '+c.number+' · '+esc(c.title)+'</h2></div>'+emptyReport(c)+'</section>';
 const st=chapterStats(c,r),tab=viewTabs[c.id];
 const when=r.at?new Date(r.at).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"unknown";
 const content=tab==="classwork"?c.levels.map((l,i)=>{
  const row=r.lv[i],n=row[0]+row[2],total=l.practiceIds.length+l.quizIds.length,attempt=row[1]+row[3];
  return '<div class="crow '+(n===total?"complete":"")+'"><span class="cnum">'+(i+1)+'</span><div class="cinfo"><b>'+esc(l.title)+'</b><small>Classwork '+row[0]+'/'+l.practiceIds.length+' correct · Quiz '+row[2]+'/'+l.quizIds.length+' correct'+(row[4]>=0?' · IXL '+row[4]:'')+'</small>'+bar(n,total)+'</div>'+chip(n,total,attempt)+'</div>';
 }).join(""):c.homework.map((h,i)=>{
  const row=r.hw[i];
  return '<div class="crow hwitem '+(row[0]===h.ids.length?"complete":"")+'"><span class="cnum">'+h.icon+'</span><div class="cinfo"><b>'+esc(h.title)+'</b><small>'+row[0]+'/'+h.ids.length+' correct · '+(row[1]-row[0])+' attempted and still incorrect</small>'+bar(row[0],h.ids.length)+'</div>'+chip(row[0],h.ids.length,row[1])+'</div>';
 }).join("");
 return '<section class="panel" id="report-'+c.id+'"><div class="panelhead"><div><h2>'+c.icon+' Chapter '+c.number+' · '+esc(c.title)+'</h2><p class="sub" style="margin:0">Last received: '+esc(when)+' · '+st.mastered+'/'+c.levels.length+' levels mastered</p></div><span>'+st.correct+'/'+st.total+' correct</span></div>'+
 '<div class="tabline" role="tablist"><button data-owner-tab="classwork" data-owner-ch="'+c.id+'" class="'+(tab==="classwork"?"active":"")+'">📖 Classwork & quizzes</button><button data-owner-tab="homework" data-owner-ch="'+c.id+'" class="'+(tab==="homework"?"active":"")+'">🏠 Homework</button></div>'+
 content+'</section>';
}
function recommendation(c,r){
 if(!r)return {title:c.title+" · report needed",note:"Ask the parent to share the current progress report from the device Vishu used."};
 for(let i=0;i<c.levels.length;i++){
  const l=c.levels[i],row=r.lv[i];
  if(row[0]<l.practiceIds.length)return {title:c.title+" · "+l.title,note:(l.practiceIds.length-row[0])+" classwork questions still need correct answers. Watch the lesson video and practise on IXL."};
  if(row[2]<l.quizIds.length)return {title:c.title+" · "+l.title,note:"Classwork is complete. Finish the "+(l.quizIds.length-row[2])+" remaining quiz questions."};
 }
 for(let i=0;i<c.homework.length;i++){
  const h=c.homework[i],row=r.hw[i];
  if(row[0]<h.ids.length)return {title:c.title+" · Homework",note:"Complete "+h.title+" ("+(h.ids.length-row[0])+" questions still need correct answers)."};
 }
 return {title:c.title+" is fully complete!",note:"All available classwork, quizzes and homework have been answered correctly."};
}
function draw(){
 if(!vault)return;
 const reports=DATA.chapters.filter(c=>valid(c,vault.reports[c.id]));
 const overall=reports.reduce((a,c)=>{
  const st=chapterStats(c,vault.reports[c.id]);a.correct+=st.correct;a.total+=st.total;a.mastered+=st.mastered;a.homework+=st.h;a.homeworkTotal+=st.htotal;return a;
 },{correct:0,total:0,mastered:0,homework:0,homeworkTotal:0});
 $('stats').innerHTML=[
  ['📁',reports.length+'/'+DATA.chapters.length,'CHAPTER REPORTS RECEIVED'],
  ['⭐',overall.correct+(overall.total?'/'+overall.total:''),'CORRECT ANSWERS REPORTED'],
  ['🏆',overall.mastered,'LEVELS MASTERED'],
  ['🏠',overall.homework+(overall.homeworkTotal?'/'+overall.homeworkTotal:''),'HOMEWORK ANSWERS CORRECT']
 ].map(x=>'<div class="stat"><div class="icon">'+x[0]+'</div><b>'+x[1]+'</b><span>'+x[2]+'</span></div>').join("");
 $('chapters').innerHTML=DATA.chapters.map(renderChapter).join("");
 $('chart').innerHTML=reports.length?reports.map(c=>{
  const s=chapterStats(c,vault.reports[c.id]);
  return '<div class="chartbox"><b>'+c.icon+' '+esc(c.title)+'</b><small>'+s.correct+'/'+s.total+' correct</small><div class="chartbar"><div style="width:'+Math.round(s.correct/s.total*100)+'%"></div></div></div>'
 }).join(""):'<p class="sub">No chapter reports imported yet. Progress from another device cannot be determined.</p>';
 const focus=reports.length?recommendation(reports[reports.length-1],vault.reports[reports[reports.length-1].id]):{title:"Waiting for verified student work",note:"Import a student progress report to see what Vishu has completed and what comes next."};
 $('next').innerHTML='<span class="eyebrow">NEXT RECOMMENDED LEARNING STEP</span><h3>'+esc(focus.title)+'</h3><p>'+esc(focus.note)+'</p>';
 let todo=[],mistakes=[];
 for(const c of DATA.chapters){
  const r=vault.reports[c.id];
  if(!r){todo.push(c.title+": obtain a progress report");continue}
  c.levels.forEach((l,i)=>{
   const row=r.lv[i];if(row[1]>0&&row[0]<l.practiceIds.length)todo.push("Chapter "+c.number+" · "+l.title+": "+(l.practiceIds.length-row[0])+" classwork questions");
   if(row[0]===l.practiceIds.length&&row[2]<l.quizIds.length)todo.push("Chapter "+c.number+" · "+l.title+": "+(l.quizIds.length-row[2])+" quiz questions");
  });
  c.homework.forEach((h,i)=>{
   const row=r.hw[i];if(row[0]<h.ids.length)todo.push("Chapter "+c.number+" · "+h.title+": "+(h.ids.length-row[0])+" homework questions");
  });
  (r.errs||[]).forEach(id=>{if(DATA.prompts[id])mistakes.push({chapter:c.number,prompt:DATA.prompts[id]})});
 }
 $('todo').innerHTML=todo.length?'<ol class="todo">'+todo.slice(0,18).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol>':'<p class="sub">No pending work appears in the reported activities.</p>';
 $('mistakes').innerHTML=mistakes.length?'<ul class="errors">'+mistakes.slice(0,18).map(x=>'<li><strong>Ch '+x.chapter+':</strong> '+esc(x.prompt)+'</li>').join("")+'</ul>':'<p class="sub">No unresolved wrong attempts were included in the latest reports. Unattempted questions may remain.</p>';
 const summary=reports.length?reports.map(c=>c.title).join(" and ")+" imported.":"No student progress reports imported yet.";
 $('vaultMessage').textContent="🔐 "+summary+" Encrypted on this browser; the report is a snapshot, not a live feed.";
}
function extractSnapshot(link){
 let v=String(link||"").trim();if(!v||v.length>16000)throw Error("Please paste a complete progress report link.");
 let h=v.includes("#")?v.slice(v.lastIndexOf("#")+1):v;
 h=h.replace(/^(r|m|t)=/,"");
 if(!/^[A-Za-z0-9_-]{10,12000}$/.test(h))throw Error("This doesn't look like a valid progress report link.");
 const bytes=b64ToBytes(h);
 const d=JSON.parse(dec.decode(bytes));
 const c=DATA.chapters.find(c=>valid(c,d));
 if(!c)throw Error("The report must come from Vishu’s Chapter 1 or Chapter 2.");
 return {chapter:c,report:clean(c,d)};
}
async function importReport(link){
 if(!vault)throw Error("Unlock your owner dashboard first.");
 const {chapter,report}=extractSnapshot(link);
 const old=vault.reports[chapter.id];
 if(old&&old.at&&report.at&&report.at<old.at&&!confirm("This report is older than your last saved report. Replace it?"))return;
 vault.reports[chapter.id]=report;await persist();draw();
 const msg="✅ "+chapter.title+" progress imported and encrypted.";
 $('importStatus').textContent=msg;$('reportLink').value="";
}
function summarizeLocal(c){
 const raw=sread(c.key);if(!raw||!raw.answers||typeof raw.answers!=="object")return null;
 const a=raw.answers,stat=ids=>[ids.filter(id=>a[id]?.correct).length,ids.filter(id=>!!a[id]).length];
 const rows=c.levels.map(l=>[...stat(l.practiceIds),...stat(l.quizIds),Number.isInteger(raw.ixl?.[l.id])?raw.ixl[l.id]:-1]);
 const hw=c.homework.map(h=>stat(h.ids));
 const times=Object.values(a).map(v=>v?.at).filter(v=>typeof v==="string").sort();
 const errs=Object.keys(a).filter(id=>DATA.prompts[id]&&a[id]&&!a[id].correct).slice(0,35);
 return clean(c,{v:c.id==="rounding"?1:2,lv:rows,hw,errs,at:new Date().toISOString(),last:times.at(-1)||null});
}
async function importLocal(){
 let changed=0;
 for(const c of DATA.chapters){
  const snapshot=summarizeLocal(c);
  if(snapshot&&snapshot.lv.some(r=>r[1]+r[3]>0)||snapshot&&snapshot.hw.some(r=>r[1]>0)){vault.reports[c.id]=snapshot;changed++}
 }
 if(changed){await persist();draw();$('importStatus').textContent="✅ "+changed+" chapter report(s) securely saved from this device."}
 else $('importStatus').textContent="No saved student answers were found on this browser. Ask the parent for a progress-report link.";
}
function csv(){
 let rows=[["Chapter","Type","Level or Homework","Correct","Attempted","Total"]];
 for(const c of DATA.chapters){
  const r=vault.reports[c.id];if(!r)continue;
  c.levels.forEach((l,i)=>{const x=r.lv[i];rows.push([c.number,"Classwork",l.title,x[0],x[1],l.practiceIds.length]);rows.push([c.number,"Quiz",l.title,x[2],x[3],l.quizIds.length])});
  c.homework.forEach((h,i)=>{const x=r.hw[i];rows.push([c.number,"Homework",h.title,x[0],x[1],h.ids.length])});
 }
 const contents=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
 const url=URL.createObjectURL(new Blob([contents],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="vishu-owner-progress-summary.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
function exportVault(){
 const raw=localStorage.getItem(VAULTKEY);if(!raw)return;
 const url=URL.createObjectURL(new Blob([raw],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="vishu-encrypted-owner-dashboard.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
async function importVault(file){
 if(!file)return;
 try{
  const raw=await file.text();const v=JSON.parse(raw);
  if(!v||v.v!==1||!v.salt||!v.iv||!v.data||JSON.stringify(v).length>300000)throw Error("Invalid encrypted backup");
  if(!confirm("Replace the current browser’s encrypted owner dashboard with this backup? You will need the backup password to unlock it."))return;
  localStorage.setItem(VAULTKEY,JSON.stringify({v:1,salt:v.salt,iv:v.iv,data:v.data}));
  lockNow();
 }catch(e){alert("That file isn't a valid encrypted owner dashboard backup.")}
}
function reset(){
 if(!confirm("Reset the encrypted dashboard on this device? Existing imported teacher reports will be lost unless you have a backup or the parent's report links. Student chapter answers will NOT be deleted."))return;
 localStorage.removeItem(VAULTKEY);lockNow();
}
$('loginBtn').addEventListener("click",openVault);
$('pass').addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();openVault()}});
$('pass2').addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();openVault()}});
$('lockNow').addEventListener("click",lockNow);
$('reset').addEventListener("click",reset);
$('importBtn').addEventListener("click",async()=>{
 $('importStatus').textContent="";
 try{await importReport($('reportLink').value)}catch(e){$('importStatus').textContent="⚠️ "+String(e.message||e)}
});
$('reportLink').addEventListener("keydown",e=>{if(e.key==="Enter"){$('importBtn').click()}});
$('readDevice').addEventListener("click",()=>importLocal().catch(e=>$('importStatus').textContent="⚠️ "+e.message));
$('exportCSV').addEventListener("click",csv);
$('print').addEventListener("click",()=>window.print());
$('backup').addEventListener("click",exportVault);
$('backupInput').addEventListener("change",e=>importVault(e.target.files?.[0]));
document.addEventListener("click",e=>{const b=e.target.closest("[data-owner-ch]");if(!b)return;const c=byId[b.dataset.ownerCh];if(!c)return;viewTabs[c.id]=b.dataset.ownerTab==="homework"?"homework":"classwork";draw()});
document.addEventListener("pointerdown",arm,{passive:true});
document.addEventListener("keydown",arm);
if(!window.isSecureContext||!crypto?.subtle){$('loginError').textContent="This website needs a secure HTTPS browser to protect owner reports.";$('loginBtn').disabled=true}
locked();
})();
