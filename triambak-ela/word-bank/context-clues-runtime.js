(()=>{"use strict";
const DATA=CONTEXT_CLUES_READING;
const KEY="triambak-ela-ch3-context-v1";
const prompts=[
{id:"w1",title:"Explain two context clues",prompt:"Choose TWO vocabulary words from the story. For each word, explain its meaning in your own words and describe the nearby sentence clues that helped you work it out.",asking:"Name two bold vocabulary words, explain each meaning, and describe the clues in the sentences that helped you decide. Point to real details from the story.",hint:"The word 'reluctant' means ... I know because Nina ... Another word is 'significant' ... The sentence tells me ...",sample:"Reluctant means unwilling. I know this because Nina stays by the doorway while Ravi eagerly reaches for the controls. Their different actions are a contrast clue. Significant means important, and the author calls the glitter trail an 'important clue,' which restates its meaning."},
{id:"w2",title:"Use evidence to solve the BookBot mystery",prompt:"Explain how Nina and Ravi figured out where BookBot went and solved the problem. Use TWO details from the passage and at least ONE of your Chapter 3 vocabulary words.",asking:"Explain the mystery and its solution. Give two pieces of text evidence and use a relevant word such as infer, evidence, resourceful, significant or contribute.",hint:"First, they discovered ... This evidence showed ... Next, Nina repaired ... She was resourceful because ...",sample:"Nina and Ravi followed the blue glitter and noticed wheel marks and torn tape near the art room. From this evidence, Ravi could infer that BookBot had bumped into a trolley. Nina was resourceful because she made a wheel guide from a ruler, rubber bands and a bookmark. Together they returned the robot to the parade."}
];
const empty=()=>({answers:{},attempts:{},writing:{},writingDone:{},writingAttempts:{},feedback:{}});
let state=empty(),hints={};
const el=id=>document.getElementById(id);
const escapeHTML=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function sanitize(input){
 const next=empty();if(!input||typeof input!=="object")return next;
 for(let i=0;i<DATA.questions.length;i++){
  const val=input.answers?.[i];if(Number.isInteger(val)&&val>=0&&val<4)next.answers[i]=val;
  const attempt=input.attempts?.[i];if(Number.isInteger(attempt)&&attempt>=0&&attempt<10000)next.attempts[i]=attempt;
 }
 for(const id of ["w1","w2"]){
  if(typeof input.writing?.[id]==="string")next.writing[id]=input.writing[id].slice(0,7000);
  next.writingDone[id]=input.writingDone?.[id]===true;
  const attempt=input.writingAttempts?.[id];
  if(Number.isInteger(attempt)&&attempt>=0&&attempt<500)next.writingAttempts[id]=attempt;
  const feedback=input.feedback?.[id];
  if(feedback&&typeof feedback==="object"&&Array.isArray(feedback.checks))next.feedback[id]={
   accepted:feedback.accepted===true,
   checks:feedback.checks.slice(0,6).map(c=>({ok:!!c.ok,label:String(c.label||"").slice(0,150),tip:String(c.tip||"").slice(0,220)}))
  };
 }
 return next;
}
try{const saved=localStorage.getItem(KEY);if(saved)state=sanitize(JSON.parse(saved));}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}}
function scores(){
 return {mcq:DATA.questions.filter((q,i)=>state.answers[i]===q.a).length,
 writing:prompts.filter(w=>state.writingDone[w.id]).length};
}
function toast(message){const target=el("toast");if(!target)return;target.textContent=message;target.classList.add("show");setTimeout(()=>target.classList.remove("show"),2600);}
function readPassage(){
 return DATA.paragraphs.map((paragraph,i)=>
  '<p class="context-paragraph"><span class="context-paragraph-number">'+(i+1)+'</span>'+
  escapeHTML(paragraph).replace(/\*\*([A-Za-z]+)\*\*/g,(_,word)=>'<strong class="context-keyword">'+word+'</strong>')+
  '</p>'
 ).join("");
}
function questionHTML(i){
 const q=DATA.questions[i],selected=state.answers[i],correct=selected===q.a,answered=selected!==undefined,attempts=state.attempts[i]||0;
 return '<article class="context-q" id="context-q-'+i+'"><div class="context-question-meta"><span>QUESTION '+(i+1)+' OF 15 · PARAGRAPH '+q.p+'</span><span>'+(correct?'⭐ EARNED':'🔎 CONTEXT CLUES')+'</span></div>'+
 '<h4>In this story, what does <span class="context-asked-word">'+escapeHTML(q.word)+'</span> mean?</h4>'+
 '<div class="context-choices">'+q.options.map((choice,j)=>
 '<button type="button" data-context-choice="'+j+'" data-context-index="'+i+'" '+(correct?'disabled':'')+' class="context-choice '+(selected===j?(correct?'correct':'incorrect'):'')+'"><b>'+String.fromCharCode(65+j)+'</b><span>'+escapeHTML(choice)+'</span></button>'
 ).join("")+'</div>'+
 (answered?'<div class="context-feedback '+(correct?'right':'wrong')+'"><strong>'+(correct?'✅ Excellent! You found the meaning.':'🔄 Not quite. Try again using the sentence clues.')+'</strong><p>'+
 (correct?'Clue type: '+escapeHTML(q.strategy)+'. '+escapeHTML(q.why):attempts>=2?'Clue: '+escapeHTML(q.clue):'Look at paragraph '+q.p+'. Can you find an example, synonym, contrast or cause?')+'</p></div>':'')+
 (!correct?'<button type="button" data-context-hint="'+i+'" class="context-hint-button">💡 '+(hints[i]?'Hide clue':'Show a hint')+'</button>':'')+
 (hints[i]&&!correct?'<div class="context-hint">'+escapeHTML(q.clue)+'</div>':'')+
 '</article>';
}
function words(text){const t=String(text||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();return {t,arr:t?t.split(" "):[]};}
function checkWritten(id,text){
 const w=words(text),n=w.arr.length,sentences=String(text).split(/[.!?]+/).filter(s=>s.trim().split(/\s+/).length>=4).length;
 const has=(...terms)=>terms.some(term=>w.arr.some(t=>t===term||(term.length>=4&&t.startsWith(term))));
 const item=(label,ok,tip)=>({label,ok:!!ok,tip});
 let checks=[];
 if(id==="w1"){
  const named=DATA.questions.map(q=>q.word).filter(target=>w.arr.includes(target));
  const clueTypes=[
   has("door","doorway","remote","hand","eager","unwilling"),
   has("glitter","trail","important","honking","ordinary"),
   has("wheel","trolley","tape","tracks","marks","cushion"),
   has("ruler","rubber","bookmark","guide"),
   has("librarian","kapoor","fall","slip"),
   has("map","guess","route","parade")
  ].filter(Boolean).length;
  checks=[
   item("Mentions TWO different bold vocabulary words",new Set(named).size>=2,"Pick two different bold words from the story, such as reluctant and significant."),
   item("Explains the meanings in the student's own words",has("mean","means","unwilling","important","clever","guess","result","similar","different","pause","proof","clue","explain","shows","understand"),"Write what each chosen word means, not only where it appears."),
   item("Gives context clues from TWO real story details",clueTypes>=2,"Use at least two distinct details: Nina stays at the door, the glitter is called important, or the team uses a ruler."),
   item("Provides connected sentences and reasoning",n>=30&&sentences>=2,"Use at least two developed sentences explaining how the clues show each meaning.")
  ];
 }else{
  const evidence=[
   has("glitter","trail","blue"),
   has("wheel","tracks","marks","curved"),
   has("tape","silver"),
   has("trolley","paint","cushion")
  ].filter(Boolean).length;
  checks=[
   item("Identifies the robot mystery and the children",has("bookbot","robot","machine")&&has("nina","ravi","students","friends"),"Explain that Nina and Ravi investigated BookBot's unexpected route."),
   item("Supports the explanation with TWO different clues",evidence>=2,"Give two different pieces of evidence, such as the glitter trail, wheel marks or torn tape."),
   item("Explains how they fixed or guided BookBot",has("repair","fix","guide","ruler","rubber","bookmark","wheel","straight","tape"),"Explain how Nina made a guide for the crooked wheel using available materials."),
   item("Uses a Chapter 3 vocabulary word meaningfully",has("evidence","infer","resourceful","contribute","significant","analyze","predict","consequence"),"Use a learned word such as evidence, infer, resourceful or contribute."),
   item("Explains events in connected complete sentences",n>=32&&sentences>=2,"Write two or more developed sentences linking the evidence to the solution.")
  ];
 }
 return {accepted:checks.every(c=>c.ok),checks};
}
function feedbackHTML(id){
 const f=state.feedback[id];if(!f)return "";
 const count=state.writingAttempts[id]||0,prompt=prompts.find(p=>p.id===id);
 return '<section class="context-writing-feedback '+(f.accepted?'pass':'revise')+'">'+
 '<h5>'+(f.accepted?'✅ Good reasoning! Practice checklist completed.':'🔍 Review these suggestions and revise your answer')+'</h5>'+
 '<p>Checks look for evidence and explanation, not only exact wording. A teacher can accept other correct responses.</p>'+
 '<ul>'+f.checks.map(c=>'<li><b>'+(c.ok?'✓ ':'○ ')+escapeHTML(c.label)+'</b>'+(c.ok?'':'<span>Try: '+escapeHTML(c.tip)+'</span>')+'</li>').join("")+'</ul>'+
 '<p class="context-spell-note">✍️ Spelling and punctuation are separate. Your browser may underline possible mistakes; minor spelling differences do not automatically lower this concept check.</p>'+
 (count>=2?'<details class="context-sample"><summary>📖 See a sample answer (after two checks)</summary><p>'+escapeHTML(prompt.sample)+'</p></details>':'')+'</section>';
}
function writingHTML(p){
 const draft=state.writing[p.id]||"",count=draft.trim()?draft.trim().split(/\s+/).length:0;
 return '<article class="context-writing-card" id="context-writing-'+p.id+'"><div class="context-question-meta"><span>WRITING CHALLENGE '+(p.id==='w1'?1:2)+'</span><span>'+(state.writingDone[p.id]?'⭐ COMPLETED':'✍️ OPEN ENDED')+'</span></div>'+
 '<h4>'+escapeHTML(p.title)+'</h4><p>'+escapeHTML(p.prompt)+'</p>'+
 '<div class="context-what-asking"><strong>💭 (What is the question asking?)</strong><p>'+escapeHTML(p.asking)+'</p></div>'+
 '<button type="button" class="context-hint-button" data-context-writing-hint="'+p.id+'">💡 '+(hints[p.id]?'Hide sentence starters':'Show sentence starters')+'</button>'+
 (hints[p.id]?'<div class="context-hint">'+escapeHTML(p.hint)+'</div>':'')+
 '<label for="context-answer-'+p.id+'">Your own answer (saves automatically)</label>'+
 '<textarea id="context-answer-'+p.id+'" data-context-writing="'+p.id+'" rows="6" maxlength="7000" spellcheck="true" placeholder="Write a complete answer with specific evidence...">'+escapeHTML(draft)+'</textarea>'+
 '<div class="context-writing-actions"><span id="context-words-'+p.id+'">'+count+' words</span><button type="button" data-context-check="'+p.id+'">🔍 Check My Answer</button></div>'+
 feedbackHTML(p.id)+'</article>';
}
function progressHTML(){
 const sc=scores(),points=sc.mcq+sc.writing;
 return '<div class="context-score-card"><span>🏆</span><div><strong>'+(points===17?'Context Clues Champion!':'Your Context Clues Progress')+'</strong><p>'+sc.mcq+'/15 vocabulary meanings · '+sc.writing+'/2 written explanations · '+points+'/17 stars</p></div><b>'+points+'/17</b></div>';
}
function renderProgress(){
 const s=scores();
 if(el('context-quiz-score'))el('context-quiz-score').textContent=s.mcq+'/15 correct';
 if(el('context-writing-score'))el('context-writing-score').textContent=s.writing+'/2 completed';
 if(el('context-finish'))el('context-finish').innerHTML=progressHTML()+
 '<div class="context-backup"><p>💾 Your context-clues answers save automatically. Download a separate challenge backup if switching browsers or devices.</p>'+
 '<div class="context-backup-buttons"><button type="button" id="context-download">⬇️ Download context-clues progress</button><label>⬆️ Restore context-clues progress<input type="file" id="context-import" accept=".json,application/json"></label></div></div>';
 if(el('context-report'))el('context-report').innerHTML='<div class="context-report"><h3>🔎 Bonus: Context Clues Challenge</h3><p>Your existing 30/30 spelling-and-meaning scores are unchanged. This is an extra challenge.</p>'+progressHTML()+'<a href="#context-clues">Return to the long passage ↑</a></div>';
}
function render(){
 const p=el('context-passage');if(!p)return;
 p.innerHTML=DATA.paragraphs.map((para,i)=>'<p class="context-paragraph"><span class="context-paragraph-index">'+(i+1)+'</span>'+
 escapeHTML(para).replace(/\*\*([A-Za-z]+)\*\*/g,(_,word)=>'<strong class="context-target-word">'+word+'</strong>')+'</p>').join("");
 el('context-questions').innerHTML=DATA.questions.map((q,i)=>questionHTML(i)).join("");
 el('context-writing').innerHTML=prompts.map(writingHTML).join("");
 renderProgress();
}
function download(){
 const data={format:"triambak-ch3-context-clues",version:1,savedAt:new Date().toISOString(),state};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="Triambak-ContextClues-Progress-"+new Date().toISOString().slice(0,10)+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Context-clues progress backup downloaded.');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.contextIndex!==undefined&&b.dataset.contextChoice!==undefined){
  const i=Number(b.dataset.contextIndex),choice=Number(b.dataset.contextChoice),q=DATA.questions[i];
  if(!q||!Number.isInteger(choice)||choice<0||choice>3||state.answers[i]===q.a)return;
  state.answers[i]=choice;state.attempts[i]=(state.attempts[i]||0)+1;
  save();const card=el('context-q-'+i);if(card)card.outerHTML=questionHTML(i);renderProgress();return;
 }
 if(b.dataset.contextHint!==undefined){
  const i=Number(b.dataset.contextHint);if(!DATA.questions[i])return;
  hints[i]=!hints[i];const card=el('context-q-'+i);if(card)card.outerHTML=questionHTML(i);return;
 }
 if(b.dataset.contextWritingHint){
  const id=b.dataset.contextWritingHint,p=prompts.find(x=>x.id===id);if(!p)return;
  hints[id]=!hints[id];const card=el('context-writing-'+id);if(card)card.outerHTML=writingHTML(p);return;
 }
 if(b.dataset.contextCheck){
  const id=b.dataset.contextCheck,p=prompts.find(x=>x.id===id);if(!p)return;
  const result=checkWritten(id,state.writing[id]||"");
  state.feedback[id]=result;state.writingAttempts[id]=(state.writingAttempts[id]||0)+1;
  state.writingDone[id]=result.accepted;save();
  const card=el('context-writing-'+id);if(card)card.outerHTML=writingHTML(p);
  renderProgress();toast(result.accepted?'🌟 Your answer meets the practice checklist!':'📝 Saved. Use the feedback to revise.');return;
 }
 if(b.id==='context-listen'){
  if('speechSynthesis' in window){
   window.speechSynthesis.cancel();
   DATA.paragraphs.forEach(p=>{const utterance=new SpeechSynthesisUtterance(p.replace(/\*\*/g,''));utterance.lang='en-US';utterance.rate=.88;window.speechSynthesis.speak(utterance);});
   toast('🔊 Reading the story aloud...');
  }else toast('Audio reading is unavailable in this browser.');return;
 }
 if(b.id==='context-stop'){if('speechSynthesis' in window)window.speechSynthesis.cancel();toast('Read aloud stopped.');return;}
 if(b.id==='context-download'){download();return;}
});
document.addEventListener('input',e=>{
 const input=e.target;if(!input.dataset.contextWriting)return;
 const id=input.dataset.contextWriting;if(!prompts.some(p=>p.id===id))return;
 state.writing[id]=input.value.slice(0,7000);
 state.writingDone[id]=false;delete state.feedback[id];
 save();const counter=el('context-words-'+id);if(counter)counter.textContent=state.writing[id].trim()?state.writing[id].trim().split(/\s+/).length+' words':'0 words';
 renderProgress();
});
document.addEventListener('change',async e=>{
 const input=e.target;if(input.id!=='context-import'||!input.files?.length)return;
 try{
  const file=input.files[0];if(file.size>100000)throw Error('Too large');
  const payload=JSON.parse(await file.text());
  if(payload.format!=='triambak-ch3-context-clues'||payload.version!==1||!payload.state)throw Error('Invalid');
  if(!window.confirm('Restore the Context Clues challenge backup? This replaces only the new challenge, not your existing Chapter 3 spelling or meaning tests.'))return;
  state=sanitize(payload.state);save();render();toast('✅ Context Clues progress restored.');
 }catch{toast('This does not look like a Context Clues progress backup.');}
 finally{input.value='';}
});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{state=sanitize(JSON.parse(e.newValue));render();}catch{}}});
render();save();
})();