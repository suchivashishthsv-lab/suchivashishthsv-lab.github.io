(function(){
"use strict";
const KEY="suchi-ed-writing-checker-v2";
const LEGACY="aarav-ela-adventure-v1";
const PORTAL="aarav-ela-portal-v1";
const escapeHTML=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const norm=v=>String(v||"").toLowerCase().replace(/[’]/g,"'").replace(/\s+/g," ").trim();
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")||{};}catch{return {};}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
const state=read(KEY);
state.version=2;
state.responses=state.responses&&typeof state.responses==="object"?state.responses:{};
const rubricOf=key=>window.SuchiRubrics?.[key]||null;
const misspell={
 "becuase":"because","becasue":"because","becouse":"because","beacuse":"because",
 "thier":"their","teh":"the","woud":"would","writting":"writing",
 "diffrent":"different","perswade":"persuade","persude":"persuade","persued":"persuade",
 "evidance":"evidence","evidense":"evidence","comunity":"community","neigbors":"neighbors",
 "neighboors":"neighbors","libray":"library","libary":"library","liberry":"library",
 "enviroment":"environment","enviornment":"environment","polinator":"pollinator",
 "recyling":"recycling","recyle":"recycle","recycyle":"recycle",
 "sudent":"student","studens":"students","compair":"compare","sience":"science",
 "warter":"water","becoz":"because","alot":"a lot","its'":"its",
 "doesnt":"doesn't","dont":"don't","wasnt":"wasn't","isnt":"isn't",
 "couldnt":"couldn't","cant":"can't","didnt":"didn't","theyre":"they're",
 "wouldnt":"wouldn't","shouldnt":"shouldn't","thats":"that's",
 "im":"I'm","i":"I","weve":"we've","theyve":"they've"
};
const grammarPatterns=[
 [/\b(the plants|the students|the volunteers|the neighbors|the families|the children|they|we|people|birds|bees)\s+(releases|works|was|has|does|is|helps|goes|says)\b/gi,
   m=>m[1]+" "+({releases:"release",works:"work",was:"were",has:"have",does:"do",is:"are",helps:"help",goes:"go",says:"say"})[m[2].toLowerCase()],"Plural subjects take a matching plural verb."],
 [/\b(he|she|it)\s+(have|were|go|say|do|explain|work)\b/gi,
   m=>m[1]+" "+({have:"has",were:"was",go:"goes",say:"says",do:"does",explain:"explains",work:"works"})[m[2].toLowerCase()],"Singular he, she and it need the correct verb form."],
 [/\b(there|their)\s+(is|are)\s+([A-Za-z]+\s+){0,2}([A-Za-z]+)\b/gi,null,null]
];
const miscues={
 "chapter2:wr1":[{pattern:/\b(author|writer|letter)\b.{0,35}\b(entertain|fiction|funny story)\b/i,why:"This letter requests a reading break. It is primarily persuasive, not a fictional story."}],
 "chapter2:hw1":[{pattern:/\b(newspaper|news article)\b.{0,35}\b(persuad|asks everyone|convinc)/i,why:"The newspaper reports the proposal and timetable concerns rather than asking readers to support one side."}],
 "portal:s2":[{pattern:/\b(maya)\b.{0,26}\b(inform|explain facts)\b/i,why:"Maya's poster asks people to join the cleanup; Rohan's fact sheet is the one focused on facts."}],
 "chapter1:gw2":[{pattern:/\b(wildlife|birds|bees|butterflies)\b.{0,35}\b(recipes|teamwork|friends)\b/i,why:"The passage says people shared recipes and friendships; wildlife benefited from food and habitat."}]
};
const newRecord=(key,opts,initial)=>({key,id:opts.id,source:opts.source||"portal",prompt:opts.question||"",guide:opts.guide||"",starter:opts.starter||"",draft:initial||"",revision:"",lastEdited:"draft",attempts:[],createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
const getLegacy=(source,id)=>{
 const old=source==="portal"?read(PORTAL):source==="dec28"?read("aarav-ela-dec28-v1"):read(LEGACY);
 if(source==="chapter2")return old.chapter2?.writing?.[id]||"";
 return old.writing?.[id]||"";
};
function syncLegacy(rec,value){
 const source=rec.source,id=rec.id;
 if(!source||!id)return;
 // December 28 writing uses this central history store as its single source of truth.
 // Do not overwrite the separately autosaved grammar quiz/word progress.
 if(source==="dec28")return;
 const storeKey=source==="portal"?PORTAL:LEGACY;
 const old=read(storeKey);
 if(source==="chapter2"){
  old.chapter2=old.chapter2||{};old.chapter2.writing=old.chapter2.writing||{};
  old.chapter2.writing[id]=value;
 }else{
  old.writing=old.writing||{};old.writing[id]=value;
  if(source==="portal"){old.revision=old.revision||{};old.writingChecks=old.writingChecks||{};old.writingChecks[id]=Math.max(old.writingChecks[id]||0,rec.attempts.length);if(rec.lastEdited==="revision")old.revision[id]=value;}
 }
 save(storeKey,old);
}
function recordFor(opts){
 const key=(opts.source||"portal")+":"+opts.id;
 let rec=state.responses[key];
 if(!rec){const initial=opts.initial||getLegacy(opts.source||"portal",opts.id);rec=newRecord(key,opts,initial);state.responses[key]=rec;}
 if(typeof rec.draft!=="string")rec.draft="";
 if(!Array.isArray(rec.attempts))rec.attempts=[];
 if(typeof rec.revision!=="string")rec.revision="";
 rec.prompt=opts.question||rec.prompt||"";
 rec.guide=opts.guide||rec.guide||"";
 rec.starter=opts.starter||rec.starter||"";
 rec.sample=opts.sample||rubricOf(key)?.sample||rec.sample||"";
 if(!rec.createdAt)rec.createdAt=new Date().toISOString();
 save(KEY,state);
 return rec;
}
function makeCriteria(opts,key){
 const set=rubricOf(key);
 if(set?.criteria?.length)return set.criteria;
 const groups=opts.checks||opts.mustHave||[];
 return groups.map((group,i)=>({label:"Important idea "+(i+1),pattern:group.map(v=>String(v).replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&")).join("|"),add:"Explain the related point from the question, using your own words and a specific detail."}));
}
function regexOf(pattern){
 try{return new RegExp(String(pattern),"i");}catch{return /(?!)\b/;}
}
function sentenceCount(txt){return(txt.match(/[.!?](?:\s|$)/g)||[]).length|| (txt.trim()?1:0);}
function tokenCount(txt){return txt.trim()?txt.trim().split(/\s+/).length:0;}
function gradeHelp(opts){return opts.guide||"Answer the entire question in complete sentences. Explain your reason and give a relevant example or a detail from the passage when asked.";}
function scanGrammar(text){
 const issues=[],marks=[];
 const push=(start,end,incorrect,correct,reason)=>{
   if(issues.some(x=>x.start===start&&x.end===end))return;
   issues.push({start,end,incorrect,correct,reason});
   if(start<end)marks.push({start,end,type:"red",replacement:correct});
 };
 const re=/\b[A-Za-z]+(?:'[A-Za-z]+)?\b/g;let m;
 while((m=re.exec(text))){const old=m[0],newForm=misspell[old.toLowerCase()];
   if(newForm&&!(old==="I")&&old.toLowerCase()!==newForm.toLowerCase())push(m.index,m.index+old.length,old,newForm,"Check the word's standard spelling.");
   if(old==="i")push(m.index,m.index+1,"i","I","The pronoun I is always capitalized.");
 }
 for(const [rg,replace,why] of grammarPatterns.slice(0,2)){
  rg.lastIndex=0;let m2;while((m2=rg.exec(text))){
   let correct=replace(m2);if(m2.index===0&&/^[a-z]/.test(text)&&correct)correct=correct[0].toUpperCase()+correct.slice(1);if(correct&&correct.toLowerCase()!==m2[0].toLowerCase())push(m2.index,m2.index+m2[0].length,m2[0],correct,why);
  }
 }
 const start=/\b[a-z]/.exec(text);
 if(start&&text.slice(0,start.index).trim()===""&&!issues.some(x=>x.start===start.index))push(start.index,start.index+1,start[0],start[0].toUpperCase(),"Start the sentence with a capital letter.");
 const mids=/[.!?]\s+([a-z])/g;
 while((m=mids.exec(text))){
  const idx=m.index+m[0].length-1;
  if(!issues.some(x=>x.start<=idx&&x.end>idx))push(idx,idx+1,text[idx],text[idx].toUpperCase(),"Begin a new sentence with a capital letter.");
 }
 const trail=text.trim();
 if(trail&&!/[.!?](?:["')\]]+)?$/.test(trail)){
  issues.push({start:text.length,end:text.length,incorrect:"Missing final punctuation",correct:".",reason:"Finish a complete statement with suitable punctuation."});
  marks.push({start:text.length,end:text.length,type:"punct",replacement:"."});
 }
 return {issues,marks};
}
function getRepeats(text){
 const parts=[],re=/[^.!?]+[.!?]?/g;let match;
 while((match=re.exec(text))){const v=norm(match[0]).replace(/[.!?]$/,"").trim();if(v.length>=23)parts.push({v,at:match.index,len:match[0].length});}
 const duplicates=[];
 for(let i=1;i<parts.length;i++)if(parts.some((p,j)=>j<i&&p.v===parts[i].v))duplicates.push({phrase:text.slice(parts[i].at,parts[i].at+parts[i].len).trim(),start:parts[i].at,end:parts[i].at+parts[i].len,why:"This repeats an earlier sentence. Keep it once, then add new evidence."});
 return duplicates.slice(0,3);
}
function questionCopy(text,question){
 const t=norm(text).replace(/[^a-z ]/g,"").split(/\s+/).filter(Boolean);
 const p=norm(question).replace(/[^a-z ]/g,"").split(/\s+/).filter(Boolean);
 if(t.length<6||p.length<6||!t.length)return false;
 const freq=new Set(p);return t.filter(x=>freq.has(x)).length/t.length>.84&&Math.abs(t.length-p.length)<=Math.max(4,p.length*.35);
}
function evaluate(key,text,opts,prev){
 const rubric=rubricOf(key)||{};
 const minWords=rubric.minimum||opts.minimum|| (/(paragraph|three|3–4|3-4|explain|compare|evidence|reason|summary|two)/i.test(opts.question)?20:9);
 const criteria=makeCriteria(opts,key);
 const concept=criteria.map(rule=>{
  const m=regexOf(rule.pattern).exec(text);
  return {label:rule.label,found:!!m,range:m?{start:m.index,end:m.index+m[0].length,phrase:m[0]}:null,add:rule.add||("Explain "+rule.label+" with a specific supporting detail.")};
 });
 const grammar=scanGrammar(text);
 const repeated=getRepeats(text);
 const copied=questionCopy(text,opts.question||"");
 const misconception=[];
 for(const rule of miscues[key]||[]){
  const m=rule.pattern.exec(text);
  if(m&&!/(not|isn't|doesn't|wasn't|rather than)\s{0,8}$/.test(text.slice(Math.max(0,m.index-18),m.index).toLowerCase())){
   misconception.push({start:m.index,end:m.index+m[0].length,phrase:m[0],why:rule.why});
  }
 }
 const missing=concept.filter(x=>!x.found);
 const words=tokenCount(text);
 const needsSentence=!!text.trim()&&((text.trim().split(/\s+/).length<5)||!/[.!?]["')\]]?$/.test(text.trim()));
 const isShort=words<minWords;
 const marks=[...grammar.marks,...repeated.map(r=>({start:r.start,end:r.end,type:"purple"})),...misconception.map(r=>({start:r.start,end:r.end,type:"red"})),...concept.filter(c=>c.found&&c.range&&c.range.end-c.range.start>2).map(c=>({...c.range,type:"green",label:c.label}))];
 if(copied&&text.trim())marks.push({start:0,end:text.length,type:"purple"});
 const prior=prev?.analysis;
 const newly=(prior?.concept||[]).filter(x=>!x.found).map(x=>x.label);
 const gains=concept.filter(x=>x.found&&newly.includes(x.label)).map(x=>x.label);
 const priorMistakes=new Set((prior?.grammar?.issues||[]).map(x=>x.incorrect.toLowerCase()));
 const fixed=(prior?.grammar?.issues||[]).filter(x=>!grammar.issues.some(y=>y.incorrect.toLowerCase()===x.incorrect.toLowerCase())).map(x=>x.incorrect+" → "+x.correct);
 const improvements={concepts:gains,grammar:fixed};
 const conceptsFound=concept.filter(x=>x.found).length;
 const serious=!!misconception.length||copied;
 let encouraging;
 if(prev&&(gains.length||fixed.length))encouraging="Great revision! Your new answer improves on an earlier attempt.";
 else if(serious)encouraging="You're thinking about the question. Let's make your answer more accurate and focused.";
 else if(conceptsFound===criteria.length&&!grammar.issues.length&&!isShort)encouraging="Strong work! Your answer covers the main ideas in clear sentences.";
 else if(conceptsFound===criteria.length)encouraging="You included the important ideas. Now let's polish the writing.";
 else if(conceptsFound>0)encouraging="You have a good starting idea. Let's strengthen it with specific support.";
 else encouraging="You've started the task. Follow these clues to make your explanation clearer.";
 const grammarAdvice=grammar.issues.map(x=>({incorrect:x.incorrect,correct:x.correct,reason:x.reason}));
 const remove=repeated.map(x=>({phrase:x.phrase,why:x.why}));
 if(copied)remove.unshift({phrase:text.trim(),why:"This repeats most of the question rather than giving an independent answer."});
 for(const m of misconception)remove.push({phrase:m.phrase,why:m.why});
 const add=missing.map(x=>({label:x.label,detail:x.add}));
 if(isShort)add.push({label:"Develop your explanation",detail:"Add a full explanation. This response currently has "+words+" words; aim for about "+minWords+" or more when the task needs reasoning."});
 const fixes=[...(misconception.length?["Reread the relevant passage. Correct the specific interpretation shown in red."]:[]),...missing.slice(0,2).map(x=>x.add),...(grammar.issues.length?["Correct the highlighted spelling, capital letters, verb forms or punctuation."]:[]),...(!missing.length&&!grammar.issues.length?["Reread your answer. Check that your evidence truly supports the conclusion and that each sentence adds something useful."]:[])];
 return {text,concept,missing,grammar,remove,add,fixes,marks,misconception,encouraging,improvements,copied,needsSentence,isShort,minWords,words,conceptsFound,totalCriteria:criteria.length};
}
function markupAnswer(text,analysis){
 const raw=String(text||"");
 const marks=[...analysis.marks].filter(x=>x.start>=0&&x.end<=raw.length);
 const weight={red:4,purple:3,green:1,punct:4};
 marks.sort((a,b)=>(weight[b.type]||0)-(weight[a.type]||0)||a.start-b.start);
 let chosen=[];
 for(const m of marks){
  if(m.start===m.end&&m.type==="punct"){chosen.push(m);continue;}
  if(chosen.some(x=>x.start<m.end&&m.start<x.end))continue;
  chosen.push(m);
 }
 chosen.sort((a,b)=>a.start-b.start);
 let at=0,out="";
 for(const m of chosen){
  if(m.start<at)continue;
  out+=escapeHTML(raw.slice(at,m.start));
  if(m.type==="punct"){out+='<span class="sc-orange">[Add a full stop or other ending punctuation.]</span> <span class="sc-blue">→ '+escapeHTML(m.replacement)+'</span>';at=m.start;continue;}
  const piece=raw.slice(m.start,m.end);
  if(m.type==="red")out+='<span class="sc-mark-red">'+escapeHTML(piece)+'</span>'+(m.replacement?'<span class="sc-blue"> → '+escapeHTML(m.replacement)+'</span>':"");
  else if(m.type==="purple")out+='<span class="sc-mark-purple"><s>'+escapeHTML(piece)+'</s></span>';
  else if(m.type==="green")out+='<span class="sc-mark-green">'+escapeHTML(piece)+'</span>';
  at=m.end;
 }
 out+=escapeHTML(raw.slice(at));
 if(analysis.missing?.length)out+='<div class="sc-inline-missing"><span class="sc-orange">🟠 Missing:</span> '+analysis.missing.slice(0,3).map(x=>escapeHTML(x.label)).join("; ")+'</div>';
 return out;
}
const list=(entries,fallback,map)=>entries?.length?'<ul>'+entries.map(x=>'<li>'+map(x)+'</li>').join("")+'</ul>':'<p>'+escapeHTML(fallback)+'</p>';
function feedback(rec){
 const history=rec.attempts||[];if(!history.length)return "";
 const attempt=history.at(-1),a=attempt.analysis;
 const prev=history.length>1?history.at(-2):null;
 const improvements=[...a.improvements.concepts.map(x=>"You added: "+x),...a.improvements.grammar.map(x=>"You corrected: "+x)];
 const grammarList=list(a.grammar.issues,"Your capitalization, spelling and punctuation checks look good.",e=>'<span class="sc-wrong">'+escapeHTML(e.incorrect)+'</span> → <span class="sc-right">'+escapeHTML(e.correct)+'</span>. '+escapeHTML(e.reason));
 const wrongList=list([...a.misconception.map(x=>x.why),...(a.copied?["This answer repeats the question instead of explaining it."]:[]),...(a.isShort?["Your response is short for this task. Give the reader more of your reasoning."]:[])],"No definite conceptual error detected by this rubric. Check that every claim fits the passage.",escapeHTML);
 const removeList=list(a.remove,"Nothing unnecessary was clearly detected. Keep your answer focused on the question.",x=>'<q>'+escapeHTML(x.phrase)+'</q>: '+escapeHTML(x.why));
 const addList=list(a.add,"Your answer includes the expected idea groups. Look for an additional example only if it strengthens your reasoning.",x=>'<strong>'+escapeHTML(x.label)+':</strong> '+escapeHTML(x.detail));
 const fixList=list(a.fixes,"Read once more and check that the answer sounds clear and complete.",(x)=>escapeHTML(x));
 const sample=rec.sample||"";
 return '<div class="sc-check-result" aria-live="polite"><div class="sc-result-head"><strong>🌟 '+escapeHTML(a.encouraging)+'</strong><small>Attempt '+history.length+' · '+new Date(attempt.submittedAt).toLocaleString()+'</small></div>'+
 (a.needsSentence?'<div class="sc-sentence-alert">⚠️ Complete Sentence Alert: Write a full thought with a clear ending punctuation mark.</div>':"")+
 '<div class="sc-student-text"><strong>Your submitted answer with feedback</strong><div class="sc-annotated">'+markupAnswer(attempt.text,a)+'</div><div class="sc-legend">🔴 Fix · 🔵 Suggested replacement · 🟣 Remove · 🟠 Add · 🟢 Strong idea</div></div>'+
 '<div class="sc-feedback-grid"><section class="sc-feedback-box sc-box-red"><h4>🔴 What Went Wrong?</h4>'+wrongList+'</section>'+
 '<section class="sc-feedback-box sc-box-blue"><h4>🔵 Grammar and Spelling Improvement</h4>'+grammarList+'</section>'+
 '<section class="sc-feedback-box sc-box-purple"><h4>🟣 What to Remove</h4>'+removeList+'</section>'+
 '<section class="sc-feedback-box sc-box-orange"><h4>🟠 What to Add</h4>'+addList+'</section>'+
 '<section class="sc-feedback-box sc-box-green"><h4>🟢 How to Fix It</h4>'+fixList+(improvements.length?'<p><strong>Improved since last time:</strong> '+improvements.map(escapeHTML).join("; ")+'</p>':"")+'</section></div>'+
 (sample?'<div class="sc-sample"><h4>📖 Detailed Sample Answer</h4><p>'+escapeHTML(sample)+'</p><strong>⚠️ Note: Do not write the exact sample answer. Understand the ideas and rewrite the answer in your own words.</strong></div>':"")+
 '<label class="sc-label" for="sc-revision-'+escapeHTML(rec.key)+'">✏️ Revise your answer in your own words</label>'+
 '<textarea class="sc-answer sc-revision" id="sc-revision-'+escapeHTML(rec.key)+'" data-sc-field="revision" rows="5" placeholder="Use the feedback to write an improved answer.">'+escapeHTML(rec.revision)+'</textarea>'+
 '<p class="sc-note">Changes save automatically. Choose Check Again after revising. Repeated clicks without edits do not add attempts. This offline checker uses question-specific clues rather than online AI; explain unusual wording clearly if a suggestion misses your meaning.</p></div>';
}
function render(opts){
 if(!opts?.id||!opts?.question)return "";
 const rec=recordFor(opts);
 const id=escapeHTML(rec.key);
 const history=rec.attempts||[];
 const guidance=(rec.guide||gradeHelp(opts)).replace(/^\s*\(?what is the question asking\?\)?\s*/i,"").trim();
 return '<section class="sc-shell" data-sc-key="'+id+'" data-sc-source="'+escapeHTML(rec.source)+'">'+
 '<div class="sc-question"><span class="sc-question-type">✍️ WRITING RESPONSE</span><h3>'+escapeHTML(rec.prompt)+'</h3></div>'+
 '<div class="sc-guide"><strong>(What is the question asking?)</strong><p>'+escapeHTML(guidance)+'</p>'+(rec.starter?'<small>Sentence starter: '+escapeHTML(rec.starter)+'</small>':"")+'</div>'+
 '<label class="sc-label" for="sc-draft-'+id+'">✍️ Student Response</label>'+
 '<textarea id="sc-draft-'+id+'" class="sc-answer" rows="6" data-sc-field="draft" placeholder="Write in complete sentences. Give relevant details and evidence when needed.">'+escapeHTML(rec.draft)+'</textarea>'+
 '<div class="sc-actions"><span>💾 Saved on this device · '+history.length+' submitted attempt'+(history.length===1?"":"s")+'</span>'+
 '<button class="sc-check-button" data-sc-check="'+id+'">'+(history.length?"Check Again":"Check My Answer")+' ✨</button></div>'+
 '<div class="sc-status" role="status"></div>'+
 (history.length?feedback(rec):"")+'</section>';
}
function warn(root,msg){
 const el=root.querySelector(".sc-status");if(el){el.textContent=msg;el.style.display="block";}
}
function onInput(e){
 const target=e.target?.closest?.("[data-sc-field]");if(!target)return;
 const root=target.closest(".sc-shell");if(!root)return;
 const rec=state.responses[root.dataset.scKey];if(!rec)return;
 const field=target.dataset.scField;
 rec[field]=target.value;rec.lastEdited=field;rec.updatedAt=new Date().toISOString();
 save(KEY,state);syncLegacy(rec,target.value);
 const status=root.querySelector(".sc-status");if(status){status.textContent="Saved ✓";status.style.display="block";}
}
function onClick(e){
 const btn=e.target?.closest?.("[data-sc-check]");
 if(!btn)return;const root=btn.closest(".sc-shell");if(!root)return;
 const key=root.dataset.scKey,rec=state.responses[key];if(!rec)return;
 e.preventDefault();e.stopPropagation();
 const draft=root.querySelector('[data-sc-field="draft"]')?.value??rec.draft;
 const revision=root.querySelector('[data-sc-field="revision"]')?.value??rec.revision;
 rec.draft=draft;rec.revision=revision;
 const preferred=rec.lastEdited==="revision"?revision:draft;
 const text=(preferred.trim()?preferred:(revision.trim()?revision:draft)).trim();
 if(!text){warn(root,"Write your answer first, then choose Check My Answer.");return;}
 const last=rec.attempts.at(-1);
 if(last&&norm(last.text)===norm(text)){warn(root,"This answer is unchanged. Edit your response before checking again; no new attempt was recorded.");return;}
 const opts={source:rec.source,id:rec.id,question:rec.prompt,guide:rec.guide,starter:rec.starter,minimum:rec.minimum,checks:rec.checks,mustHave:rec.mustHave};
 const analysis=evaluate(key,text,opts,last);
 rec.attempts.push({text,submittedAt:new Date().toISOString(),analysis});
 rec.updatedAt=new Date().toISOString();
 rec.lastEdited="revision";
 save(KEY,state);
 syncLegacy(rec,text);
 const fresh=render({...opts,sample:rec.sample});
 root.outerHTML=fresh;
 const current=document.querySelectorAll(".sc-shell");
 const updated=[...current].find(el=>el.dataset.scKey===key);
 if(updated){updated.querySelector(".sc-check-result")?.scrollIntoView({behavior:"smooth",block:"nearest"});}
}
function attempts(key){return state.responses[key]?.attempts?.length||0;}
function records(){return JSON.parse(JSON.stringify(state.responses));}
function showTeacherLink(){return localStorage.getItem("suchi-ed-teacher-passphrase-v1")?'<a class="sc-teacher-link" href="./teacher.html" title="Local teacher report">🔒 Teacher</a>':"";}
function reload(){const updated=read(KEY);state.responses=updated?.responses&&typeof updated.responses==="object"?updated.responses:{};}
document.addEventListener("input",onInput);
document.addEventListener("click",onClick,true);
window.SuchiChecker={render,analyze:evaluate,records,attempts,markupAnswer,teacherLink:showTeacherLink,saveKey:KEY,rubricOf,reload};
})();