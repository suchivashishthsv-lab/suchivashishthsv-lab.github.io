/* Keep the original per-chapter records and teacher report formats. */
'use strict';
const $=selector=>document.querySelector(selector);
const $$=selector=>Array.from(document.querySelectorAll(selector));
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(name,size=20,solid=false)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="${solid?'currentColor':'none'}" aria-hidden="true">${GLYPHS[name]||''}</svg>`;
const filenames=['Vishu_Rounding_Progress_15_Dec_2026.json','vishu-measurement-progress.json','vishu-time-money-progress.json'];
const chapters=NK_DASHBOARD_DATA.chapters.map((meta,k)=>{
 const data=[ROUNDING_DATA,MEASUREMENT_DATA,TIME_MONEY_DATA][k];
 const c={...meta,k,name:['Rounding','Measurement','Time & money'][k],date:['15 Dec 2026','17 Dec 2026','29 Dec 2026'][k],
     hwTitle:['Royal Rounding Homework','The Royal Homework Quest','Tick-Tock Treasure Homework'][k]};
 c.levels=data.levels.map((l,i)=>({...l,i,practice:l.questions||l.practice,all:[...(l.questions||l.practice),...l.quiz],
    links:k===0?[{title:l.ixltitle,url:l.ixl}]:k===1?l.ixl.map(([title,url])=>({title,url})):l.ixl}));
 c.homework=data.homework.map((g,i)=>({...g,i,home:true,ref:[[1,2,3,6],[2,1,3,6],[2,4,7,9]][k][i],all:g.qs}));
 c.all=c.levels.concat(c.homework).flatMap(l=>l.all);
 c.questions=new Map(c.all.map(q=>[q.id,q]));
 c.store=emptyBook();
 return c;
});
function emptyBook(){return {answers:{},ixl:{},notes:{},createdAt:new Date().toISOString()}}
let messageTimer;
function toast(t){
 const el=$('#notice');el.textContent=t;el.hidden=false;clearTimeout(messageTimer);
 messageTimer=setTimeout(()=>el.hidden=true,3200);
}
function storageWarning(){
 const el=$('#warning');
 el.hidden=chapters.every(c=>!c.unsaved&&!c.blocked);
 if(!el.hidden)el.textContent='This browser couldn’t save all your work. Export a backup from My progress before leaving.';
}
function readBook(c){
 if(c.unsaved)return;
 try{
   const saved=JSON.parse(localStorage.getItem(c.key)||'null');
   if(saved&&(!saved.answers||typeof saved.answers!=='object'||Array.isArray(saved.answers)))throw Error('Unrecognized record');
   c.store={...emptyBook(),...saved,ixl:saved?.ixl||{}};
   c.blocked=false;
 }catch{c.blocked=true}
}
function reloadBooks(){chapters.forEach(readBook);storageWarning()}
function saveBook(c){
 try{
   if(c.blocked)throw Error('Preserving unreadable data');
   localStorage.setItem(c.key,JSON.stringify(c.store)); c.unsaved=false;
 }catch{c.unsaved=true}
 storageWarning();return !c.unsaved;
}
const solved=(c,q)=>!!c.store.answers[q.id]?.correct;
const score=(c,qs)=>qs.reduce((n,q)=>n+Number(solved(c,q)),0);
const done=(c,l)=>score(c,l.all)===l.all.length;
const tried=(c,l)=>l.all.some(q=>c.store.answers[q.id]);
const completed=(c,levels)=>levels.filter(l=>done(c,l)).length;
const correctAnswer=q=>String(q.correct??q.answer);
function normal(c,s){
 let value=String(s??'').toLowerCase().replace(/,/g,'').trim().replace(/\s+/g,' ').replace(/−/g,'-');
 if(c.k===0&&['same','equal','equally','equally close','both'].includes(value))return 'equally close';
 if(c.k===2)return value.replace(/\s+/g,'').replace(/^(a|p)\.?m\.?$/,'$1m').replace(/cents?$|pennies$/,'¢');
 return value;
}
function matches(c,q,input){
 const correct=normal(c,correctAnswer(q)),v=normal(c,input);
 return correct===v || (c.k===2&&/^\d+¢$/.test(correct)&&v+'¢'===correct);
}
function recordAnswer(c,q,answer){
 readBook(c);
 const right=matches(c,q,answer),old=c.store.answers[q.id];
 const entry={answer,correct:!!old?.correct||right,attempts:(Number(old?.attempts)||0)+1,at:new Date().toISOString()};
 // Retain the earned star when practicing an already solved question.
 if(old?.correct&&!right){entry.answer=correctAnswer(q);entry.lastTry=answer}
 c.store.answers[q.id]=entry;saveBook(c);
 return {right,entry,fresh:right&&!old?.correct};
}
function reportLink(c){
 const stats=qs=>[score(c,qs),qs.filter(q=>c.store.answers[q.id]).length];
 const data={v:c.k===0?1:2,at:new Date().toISOString(),
  last:c.all.map(q=>c.store.answers[q.id]?.at).filter(Boolean).sort().at(-1)||null,
  lv:c.levels.map(l=>[...stats(l.practice),...stats(l.quiz),Number.isInteger(c.store.ixl[l.id])?c.store.ixl[l.id]:-1]),
  hw:c.homework.map(g=>stats(g.qs)),
  errs:c.all.filter(q=>c.store.answers[q.id]&&!solved(c,q)).map(q=>q.id).slice(0,c.k===1?24:30)};
 const encoded=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 return new URL(['teacher.html#r=','measurement-teacher.html#m=','owner.html#t='][c.k]+encoded,location.href).href;
}
function backup(c){
 const data=[{type:'VishuRoundingKingdom',version:2,progress:c.store,exportedAt:new Date().toISOString()},
   {kind:'VishuMeasurementProgress',version:1,store:c.store},{kind:'VishuTimeMoneyProgress',v:1,store:c.store}][c.k];
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 link.download=filenames[c.k];link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500);
}
async function restore(c,file){
 if(!file)return;
 try{
  const obj=JSON.parse(await file.text());readBook(c);
  if(c.k===0&&obj.type==='VishuNumberKingdomOffline'&&obj.answers){
    c.store.notes={...c.store.notes,previousVersionAnswers:obj.answers};
    if(saveBook(c))toast('Earlier offline answers saved separately.');return;
  }
  const book=[obj.type==='VishuRoundingKingdom'&&obj.progress,
   obj.kind==='VishuMeasurementProgress'&&obj.version===1&&obj.store,
   obj.kind==='VishuTimeMoneyProgress'&&obj.v===1&&obj.store][c.k];
  if(!book?.answers||typeof book.answers!=='object'||Array.isArray(book.answers))throw Error();
  for(const [id,answer] of Object.entries(book.answers)){
   const q=c.questions.get(id),old=c.store.answers[id];
   if(!q||old?.correct||!answer||typeof answer!=='object')continue;
   const value=String(answer.answer??'').slice(0,160),correct=!!answer.correct&&matches(c,q,value);
   if(!correct&&old?.at>=answer.at)continue;
   c.store.answers[id]={answer:value,correct,attempts:Math.max(1,Number(answer.attempts)||0,Number(old?.attempts)||0),at:String(answer.at||'').slice(0,40)};
  }
  for(const {id} of c.levels){
   const n=book.ixl?.[id];
   if(Number.isInteger(n)&&n>=0&&n<=100)c.store.ixl[id]=Math.max(c.store.ixl[id]??0,n);
  }
  if(book.notes?.previousVersionAnswers&&!c.store.notes?.previousVersionAnswers)c.store.notes={...c.store.notes,previousVersionAnswers:book.notes.previousVersionAnswers};
  const ok=saveBook(c);render(false);if(ok)toast('Chapter '+c.number+' restored. Your earlier stars are safe.');
 }catch{toast('Choose a Chapter '+c.number+' progress file saved from this site.')}
}
async function copySummary(c){
 const url=reportLink(c);
 try{await navigator.clipboard.writeText(url);toast('Report link copied. Share it privately with your teacher.')}
 catch{window.prompt('Copy this report link to share with your teacher.',url)}
}
function saveScores(form){
 const c=chapters[Number(form.dataset.scores)];readBook(c);
 let updated=0;
 for(const input of form.querySelectorAll('[data-score]')){
  const n=input.valueAsNumber;
  if(input.value!==''&&Number.isInteger(n)&&n>=0&&n<=100&&input.value!==input.defaultValue){
    c.store.ixl[input.dataset.score]=n;updated++;
  }
 }
 if(!updated)return toast('Enter a new SmartScore from 0 to 100.');
 if(saveBook(c))toast('SmartScore saved!');render(false);
}
function draftKey(c,q){return 'vishuGroveDraft:'+c.id+':'+q.id}
function draft(c,q,value){
 const key=draftKey(c,q);
 try{
   if(value===undefined)return localStorage.getItem(key)||'';
   if(!value)localStorage.removeItem(key);else localStorage.setItem(key,value);
 }catch{return ''}
}
function rate(value){
 try{if(value)localStorage.setItem('vishuReadingSpeed',String(value));return Number(localStorage.getItem('vishuReadingSpeed'))||.86}catch{return .86}
}
function stopReading(){
 window.speechSynthesis?.cancel();
 $$('.listen.playing').forEach(b=>{b.classList.remove('playing');b.innerHTML=icon('Volume2',18)});
}
function speak(b){
 const on=b.classList.contains('playing');stopReading();if(on)return;
 if(!window.speechSynthesis)return toast('Read-aloud is unavailable in this browser.');
 $('video')?.pause();
 const speech=new SpeechSynthesisUtterance(b.dataset.say);
 speech.lang='en-US';speech.rate=rate();
 speech.onend=speech.onerror=()=>{b.classList.remove('playing');b.innerHTML=icon('Volume2',18)};
 b.classList.add('playing');b.innerHTML=icon('Square',16,true);speechSynthesis.speak(speech);
}
reloadBooks();
