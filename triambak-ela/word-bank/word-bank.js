const WORDS=[{"word":"predict","parts":["pre","dict"],"meaning":"to make a smart guess about what may happen next, using clues","remember":"Pre means before. Say a prediction BEFORE something happens.","example":"I predict the Dormouse will fall asleep again.","distractors":["to retell only the most important information","to find differences between two ideas","to provide facts that prove a point"],"set":0},{"word":"evidence","parts":["ev","i","dence"],"meaning":"facts, details, or examples that support an idea","remember":"Evidence is the proof! Point to the exact clue in a passage.","example":"Alice’s decision to leave is evidence that she feels annoyed.","distractors":["a personal opinion without any proof","an important event that happens next","a brief retelling of a story"],"set":0},{"word":"infer","parts":["in","fer"],"meaning":"to figure out something not stated directly by using clues","remember":"INFER = text clues + what you know. Read between the lines.","example":"I infer that Alice is frustrated from the way she responds.","distractors":["to repeat every sentence exactly","to imagine a random event without clues","to list two things that are alike"],"set":0},{"word":"summarize","parts":["sum","mar","ize"],"meaning":"to tell the most important points briefly in your own words","remember":"Think SUM up. Keep the BIG ideas and leave tiny details out.","example":"Summarize the tea party in five clear sentences.","distractors":["to describe every tiny event in order","to predict what happens before reading","to explain only a character’s clothing"],"set":0},{"word":"analyze","parts":["an","a","lyze"],"meaning":"to examine something closely to understand its parts and meaning","remember":"Analyze means ZOOM IN and look carefully at HOW the parts work.","example":"Analyze how the Hatter’s strange dialogue creates humor.","distractors":["to make a quick guess without thinking","to copy a paragraph word for word","to name only the setting of a story"],"set":0},{"word":"compare","parts":["com","pare"],"meaning":"to find similarities between two or more things","remember":"COMPARE: What do these things share? Think SAME.","example":"Compare Alice and the Hatter’s reactions to the riddle.","distractors":["to find only differences between things","to retell a story in fewer words","to refuse to do a difficult task"],"set":1},{"word":"contrast","parts":["con","trast"],"meaning":"to identify differences between two or more things","remember":"CONTRAST = DIFFERENT. Use unlike, however, or whereas.","example":"Contrast the polite Alice with the rude tea-party guests.","distractors":["to point out what two things share","to predict what will happen next","to explain a word using its prefix"],"set":1},{"word":"perspective","parts":["per","spec","tive"],"meaning":"a particular way of seeing, understanding, or thinking about something","remember":"Perspective is a person's VIEW. Two people can see one event differently.","example":"From Alice’s perspective, the tea party is confusing.","distractors":["the final result of a decision","a short and simple explanation of a book","a strong feeling of being unwilling"],"set":1},{"word":"consequence","parts":["con","se","quence"],"meaning":"a result that follows an action or decision","remember":"CHOICE → CONSEQUENCE. What happened because of the choice?","example":"A consequence of the Hatter’s rudeness is that Alice leaves.","distractors":["a clue that supports an opinion","an ordinary event repeated every day","a method of comparing two characters"],"set":1},{"word":"significant","parts":["sig","nif","i","cant"],"meaning":"important enough to matter or be noticed","remember":"SIGNificant: a sign that something REALLY matters.","example":"Alice leaving the party is a significant event in the chapter.","distractors":["not very important to the main idea","unwilling to speak in public","able to solve problems quickly"],"set":1},{"word":"reluctant","parts":["re","luc","tant"],"meaning":"unwilling or not eager to do something","remember":"Reluctant = NOT READY or NOT WILLING. This word has three chunks.","example":"The reluctant guest hesitated before answering the Hatter.","distractors":["excited to begin something immediately","able to explain an idea with evidence","very unusual and impressive"],"set":2},{"word":"extraordinary","parts":["extra","ordinary"],"meaning":"very unusual, special, or remarkable","remember":"EXTRA + ORDINARY = beyond ordinary. Two big spelling parts!","example":"The Hatter’s extraordinary behavior surprises Alice.","distractors":["completely normal and expected","angry about unfair treatment","a result caused by a decision"],"set":2},{"word":"hesitate","parts":["hes","i","tate"],"meaning":"to pause because you feel unsure or uncertain","remember":"HES-I-TATE: pause, think, then act. Don’t forget the final -ate.","example":"Alice may hesitate before accepting a strange invitation.","distractors":["to speak loudly in anger","to solve a problem using creativity","to state the main idea briefly"],"set":2},{"word":"contribute","parts":["con","trib","ute"],"meaning":"to give time, effort, ideas, or resources to help a shared goal","remember":"CONTRIBUTE: everyone adds a useful PART to the team.","example":"Every student can contribute an idea to our reading discussion.","distractors":["to keep all resources for yourself","to disagree with a character rudely","to explain differences between stories"],"set":2},{"word":"resourceful","parts":["re","source","ful"],"meaning":"good at finding clever, practical ways to solve problems","remember":"RESOURCE + FUL: full of useful ideas and solutions.","example":"A resourceful student uses clues to solve difficult reading questions.","distractors":["unwilling to try anything new","unable to make choices without help","very ordinary and not memorable"],"set":2}];
(()=>{"use strict";
const SETS=["Reading Detectives","Think Deeper","Word Masters"];
const KEY="triambak-ela-chapter-3-word-bank-v1";
const TOTAL=WORDS.length;
const blank=()=>({learned:Array(TOTAL).fill(false),cardIndex:0,studyMode:"look",recallDraft:"",recallStatus:"",spelling:{},meaning:{},spellingIndex:0,meaningIndex:0});
let state=blank(),storageOK=true;let toastTimer;
const byId=id=>document.getElementById(id);
const escapeHTML=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;":"&quot;","'":"&#39;"}[c]));
const plain=v=>String(v??"").toLowerCase().normalize("NFKC").replace(/[^a-z]/g,"");
function sanitize(raw){
 const result=blank();if(!raw||typeof raw!=="object")return result;
 if(Array.isArray(raw.learned))result.learned=Array.from({length:TOTAL},(_,i)=>raw.learned[i]===true);
 result.cardIndex=Number.isInteger(raw.cardIndex)?Math.max(0,Math.min(TOTAL-1,raw.cardIndex)):0;
 result.studyMode=["look","cover","reveal"].includes(raw.studyMode)?raw.studyMode:"look";
 result.recallDraft=typeof raw.recallDraft==="string"?raw.recallDraft.slice(0,75):"";
 result.recallStatus=["","correct","wrong"].includes(raw.recallStatus)?raw.recallStatus:"";
 for(const type of ["spelling","meaning"]){
  if(raw[type]&&typeof raw[type]==="object"){
   for(const [k,obj] of Object.entries(raw[type])){
    const i=Number(k);
    if(!Number.isInteger(i)||i<0||i>=TOTAL||!obj||typeof obj!=="object")continue;
    const attempts=Number.isInteger(obj.attempts)?Math.max(0,Math.min(2,obj.attempts)):0;
    const done=obj.done===true;
    result[type][i]={attempts,done,correct:done&&obj.correct===true,draft:typeof obj.draft==="string"?obj.draft.slice(0,80):"",chosen:Number.isInteger(obj.chosen)?obj.chosen:null};
   }
  }
 }
 result.spellingIndex=Number.isInteger(raw.spellingIndex)?Math.max(0,Math.min(TOTAL,raw.spellingIndex)):0;
 result.meaningIndex=Number.isInteger(raw.meaningIndex)?Math.max(0,Math.min(TOTAL,raw.meaningIndex)):0;
 return result;
}
try{const data=window.localStorage.getItem(KEY);if(data)state=sanitize(JSON.parse(data));}catch{storageOK=false;}
function save(){
 try{window.localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;}catch{storageOK=false;}
 const el=byId("save-status");if(el)el.textContent=storageOK?"✓ Saved on this device":"⚠ Saving blocked: download a backup";
}
function countLearned(){return state.learned.filter(Boolean).length;}
function ready(){return countLearned()===TOTAL;}
function scores(){
 const count=type=>WORDS.reduce((n,w,i)=>n+(state[type][i]?.done&&state[type][i]?.correct?1:0),0);
 return {learned:countLearned(),spelling:count("spelling"),meaning:count("meaning"),spellingDone:WORDS.filter((w,i)=>state.spelling[i]?.done).length,meaningDone:WORDS.filter((w,i)=>state.meaning[i]?.done).length};
}
function toast(message){
 const el=byId("toast");if(!el)return;
 el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function speak(value,letters){
 if(!("speechSynthesis" in window)){toast("Audio playback is not available in this browser.");return;}
 const synth=window.speechSynthesis;synth.cancel();
 const text=letters?Array.from(value.toUpperCase()).join(", "):value;
 const u=new SpeechSynthesisUtterance(text);u.rate=letters?.66:.80;u.lang="en-US";u.pitch=1;
 synth.speak(u);
}
function changeWord(index){
 if(!Number.isInteger(index)||index<0||index>=TOTAL)return;
 state.cardIndex=index;state.studyMode="look";state.recallDraft="";state.recallStatus="";
 save();renderStudy();
}
function setControls(){
 const activeSet=Math.floor(state.cardIndex/5);
 byId("set-selector").innerHTML=SETS.map((title,i)=>{
  const learned=state.learned.slice(i*5,i*5+5).filter(Boolean).length;
  return "<button class='set-button "+(i===activeSet?"active":"")+"' type='button' data-set='"+i+"'>Set "+(i+1)+": "+escapeHTML(title)+"<small>"+learned+"/5 words learned</small></button>";
 }).join("");
}
function renderStudy(){
 setControls();
 const i=state.cardIndex,w=WORDS[i],set=Math.floor(i/5),num=i%5+1,seen=state.studyMode!=="look",revealed=state.studyMode==="reveal";
 byId("study-counter").textContent="Word "+num+" of 5 · Set "+(set+1)+" of 3";
 byId("study-bar").style.width=((num-1)/5*100)+"%";
 const head="<div class='study-status'><span>SET "+(set+1)+" · "+escapeHTML(SETS[set])+"</span>"+(state.learned[i]?"<span class='learned-pill'>✓ Learned</span>":"<span>LOOK + HEAR + SAY</span>")+"</div>";
 let core="";
 if(state.studyMode==="look"){
  core="<div class='study-ritual'>👀 LOOK + 🔊 HEAR + 🗣️ SAY</div>"+
  "<h3 class='study-word'>"+escapeHTML(w.word)+"</h3>"+
  "<div class='word-chunks'>"+w.parts.map(x=>"<span class='chunk'>"+escapeHTML(x)+"</span>").join("")+"</div>"+
  "<small class='chunk-caption'>Spelling chunks · Look at every letter</small>"+
  "<p class='study-definition'>"+escapeHTML(w.meaning)+"</p>"+
  "<div class='remember-box'>💡 <strong>Remember:</strong> "+escapeHTML(w.remember)+"</div>"+
  "<p class='study-example'>Example: "+escapeHTML(w.example)+"</p>"+
  "<div class='study-audio'><button data-audio='word' type='button'>🔊 Hear word</button><button data-audio='letters' type='button'>🔠 Hear letters</button></div>"+
  "<div class='say-prompt'><span>🗣️</span> Say the word aloud. Then say each letter while you look at it.</div>"+
  "<button class='study-action' type='button' data-study-action='cover'>I said it aloud — cover the word</button>";
 }else{
  core="<div class='study-ritual'>🧠 COVER + RECALL</div>"+
  "<h3 class='study-word "+(revealed?"":"concealed")+"'>"+(revealed?escapeHTML(w.word):"●".repeat(w.word.length))+"</h3>"+
  (revealed?"<div class='word-chunks'>"+w.parts.map(x=>"<span class='chunk'>"+escapeHTML(x)+"</span>").join("")+"</div>":"<p class='word-guidance'>The word and spelling chunks are hidden. Can you remember them?</p>")+
  "<p class='study-definition'>Meaning: "+escapeHTML(w.meaning)+"</p>"+
  "<div class='study-audio'><button type='button' data-audio='word'>🔊 Hear word again</button></div>"+
  (revealed?"<p class='recall-reveal'>"+escapeHTML(w.word)+"</p><div class='remember-box'>💡 "+escapeHTML(w.remember)+"</div>":
   "<div class='recall-area'><label for='recall-input'>Spell the hidden word from memory:</label><form id='recall-form'><input id='recall-input' type='text' autocomplete='off' autocapitalize='off' spellcheck='false' value='"+escapeHTML(state.recallDraft)+"' placeholder='Type the word here…' maxlength='75'><div class='recall-actions'><button type='submit'>Check my spelling</button><button data-study-action='reveal' type='button'>Reveal the word</button></div></form>"+
   (state.recallStatus?("<div class='recall-feedback "+(state.recallStatus==="wrong"?"error":"")+"'>"+(state.recallStatus==="correct"?"✅ Correct! You remembered the spelling. Click Reveal, then mark it learned.":"Not quite yet. Listen again, try another spelling or reveal the word.")+"</div>"):"")+"</div>")+
  (revealed?"<div class='say-prompt'><span>🌟</span> Compare the letters with your guess, say the word once more, then mark it learned.</div><button class='study-action' type='button' data-study-action='learn'>"+(state.learned[i]?"✓ Learned · Next word":"I can spell it — mark learned & next")+"</button>":"");
 }
 byId("study-card").innerHTML="<div class='study-card'>"+head+core+"</div>";
 byId("study-navigation").innerHTML="<button type='button' data-word-nav='prev' "+(i===0?"disabled":"")+">← Previous word</button>"+
 "<span class='small'>"+countLearned()+" of 15 learned</span>"+
 "<button type='button' data-word-nav='next' "+(i===TOTAL-1?"disabled":"")+">Next word →</button>";
 if(ready()){
   byId("study-navigation").insertAdjacentHTML("afterend",""); // non-destructive: tests below unlock separately
 }
}
function nextWord(){
 const i=state.cardIndex;
 if(i<TOTAL-1)changeWord(i+1);
 else {save();renderAll();byId("spelling").scrollIntoView({behavior:"smooth",block:"start"});toast("🌟 All 15 words learned! Your tests are unlocked.");}
}
function markLearned(){
 state.learned[state.cardIndex]=true;save();nextWord();renderTests();updateHeader();renderReport();
}
function unlockHTML(type){
 return "<div class='unlock-card'><h3>🔒 Learn all 15 words first</h3><p>The "+(type==="spelling"?"spelling":"meaning")+" test unlocks after the Look → Hear → Say → Cover practice. You have learned <strong class='unlock-progress'>"+countLearned()+"/15</strong>.</p><a href='#study' class='word-start'>Back to learning ↑</a></div>";
}
function optionsFor(i){
 const w=WORDS[i],options=w.distractors.slice();
 const position=(i*7+2)%4;
 options.splice(position,0,w.meaning);
 return {options,answer:position};
}
function firstNotDone(type){
 const n=state[type+"Index"];
 if(n<TOTAL&&!state[type][n]?.done)return n;
 for(let i=0;i<TOTAL;i++)if(!state[type][i]?.done)return i;
 return TOTAL;
}
function renderTests(){
 const spelling=byId("spelling-content"),meaning=byId("meaning-content");if(!spelling||!meaning)return;
 if(!ready()){spelling.innerHTML=unlockHTML("spelling");meaning.innerHTML=unlockHTML("meaning");return;}
 const si=firstNotDone("spelling"),mi=firstNotDone("meaning");
 state.spellingIndex=si;state.meaningIndex=mi;
 spelling.innerHTML=si>=TOTAL?summaryHTML("spelling"):spellingHTML(si);
 meaning.innerHTML=mi>=TOTAL?summaryHTML("meaning"):meaningHTML(mi);
}
function spellingHTML(i){
 const w=WORDS[i],r=state.spelling[i]||{attempts:0,draft:"",done:false};
 return "<div class='test-panel' id='spelling-panel'><div class='test-header'><span>⌨️ SPELLING ROUND · WORD "+(i+1)+" OF "+TOTAL+"</span><span>"+scores().spellingDone+"/"+TOTAL+" finished</span></div>"+
 "<h3>Listen, then spell it!</h3><p class='test-definition'>Meaning: "+escapeHTML(w.meaning)+"</p>"+
 "<p class='test-example'>Sentence: "+escapeHTML(w.example.replace(new RegExp(w.word,"gi"),"________"))+"</p>"+
 "<button class='test-audio' data-audio='spelling' type='button'>🔊 Hear the hidden word</button>"+
 "<form id='spelling-form' class='spell-field'><label for='spelling-input'>Type the spelling you heard:</label><input id='spelling-input' maxlength='80' autocomplete='off' autocapitalize='off' spellcheck='false' value='"+escapeHTML(r.draft||"")+"' placeholder='Type your answer…' required>"+
 "<div class='test-next'><button class='test-start' type='submit'>Check spelling</button></div></form>"+
 (r.attempts>0?"<div class='test-feedback fail'>Not quite. Try again! Hint: first letter <b>"+escapeHTML(w.word[0].toUpperCase())+"</b>, "+w.word.length+" letters. This is your final attempt before the answer is shown.</div>":"")+"</div>";
}
function meaningHTML(i){
 const w=WORDS[i],r=state.meaning[i]||{attempts:0};
 const answers=optionsFor(i);
 return "<div class='test-panel' id='meaning-panel'><div class='test-header'><span>🧠 MEANING ROUND · WORD "+(i+1)+" OF "+TOTAL+"</span><span>"+scores().meaningDone+"/"+TOTAL+" finished</span></div>"+
 "<h3>What does <span style='color:#237b62'>"+escapeHTML(w.word)+"</span> mean?</h3>"+
 answers.options.map((text,j)=>"<button class='test-choice' type='button' data-meaning-choice='"+j+"'><span>"+String.fromCharCode(65+j)+"</span><span>"+escapeHTML(text)+"</span></button>").join("")+
 (r.attempts>0?"<div class='test-feedback fail'>Think about the word’s context and try once more.</div>":"")+"</div>";
}
function resultHTML(type,i){
 const w=WORDS[i],r=state[type][i];
 return "<div class='test-panel'><div class='test-header'><span>"+(type==="spelling"?"⌨️ SPELLING":"🧠 MEANING")+" ROUND · WORD "+(i+1)+" OF "+TOTAL+"</span><span>"+(i+1)+"/15</span></div>"+
 "<h3>"+(r.correct?"🌟 You got it!":"🌱 Good effort! Keep practising.")+"</h3>"+
 "<div class='test-feedback "+(r.correct?"pass":"fail")+"'>"+(type==="spelling"?"Correct spelling: <strong>"+escapeHTML(w.word)+"</strong>":"Correct meaning: <strong>"+escapeHTML(w.meaning)+"</strong>")+
 "<br>"+(r.correct?"You earned one point.":"This word goes on your review list. You can retry it from the results page.")+"</div>"+
 "<div class='test-next'><button type='button' class='test-start' data-test-next='"+type+"'>"+(i===TOTAL-1?"See results":"Next word →")+"</button></div></div>";
}
function nextTest(type){
 const current=state[type+"Index"];
 if(current>=TOTAL)return;
 const next=WORDS.findIndex((w,i)=>i>current&&!state[type][i]?.done);
 state[type+"Index"]=next>=0?next:TOTAL;
 save();renderTests();renderReport();updateHeader();
 const dest=byId(type==="spelling"?"spelling":"meaning");
 if(dest)dest.scrollIntoView({behavior:"smooth",block:"start"});
}
function answerSpelling(){
 const i=state.spellingIndex;if(i>=TOTAL)return;
 const field=byId("spelling-input"),guess=field?.value||"",cleaned=plain(guess),w=WORDS[i];
 if(!cleaned){toast("Type the word before checking your spelling.");return;}
 const old=state.spelling[i]||{attempts:0,draft:""};
 const attempts=old.attempts+1,correct=cleaned===plain(w.word),done=correct||attempts>=2;
 state.spelling[i]={draft:guess.slice(0,80),attempts,correct,done};
 save();
 if(done){byId("spelling-content").innerHTML=resultHTML("spelling",i);renderReport();updateHeader();}
 else byId("spelling-content").innerHTML=spellingHTML(i);
}
function answerMeaning(choice){
 const i=state.meaningIndex;if(i>=TOTAL)return;
 const w=WORDS[i],answer=optionsFor(i).answer;
 const old=state.meaning[i]||{attempts:0};
 const attempts=old.attempts+1,correct=choice===answer,done=correct||attempts>=2;
 state.meaning[i]={attempts,correct,done,chosen:choice};
 save();
 if(done){byId("meaning-content").innerHTML=resultHTML("meaning",i);renderReport();updateHeader();}
 else byId("meaning-content").innerHTML=meaningHTML(i);
}
function summaryHTML(type){
 const s=scores(),isSpell=type==="spelling",correct=isSpell?s.spelling:s.meaning;
 const wrong=WORDS.map((w,i)=>state[type][i]?.correct?null:{word:w.word,meaning:w.meaning}).filter(Boolean);
 return "<div class='test-panel'><div class='test-header'><span>"+(isSpell?"⌨️ SPELLING":"🧠 MEANING")+" TEST COMPLETE</span><span>15/15 attempted</span></div>"+
 "<h3>🏆 Your "+(isSpell?"spelling":"meaning")+" results</h3>"+
 "<div class='test-summary'><div class='test-metric'><strong>"+correct+"/15</strong><small>Correct on first or second try</small></div><div class='test-metric'><strong>"+(15-correct)+"</strong><small>Words to review</small></div></div>"+
 (wrong.length?"<div class='test-mistakes'><h4>🗝️ Review these words</h4>"+wrong.map(x=>"<p><b>"+escapeHTML(x.word)+"</b> · "+escapeHTML(x.meaning)+"</p>").join("")+"</div>":"<p class='test-feedback pass'>🌟 Amazing! All 15 words correct.</p>")+
 "<div class='test-next'><button type='button' class='test-retry' data-retry='"+type+"'>"+(wrong.length?"Retry missed words":"Try the test again")+"</button><a class='study-secondary' href='#report' style='text-decoration:none'>See report ↓</a></div></div>";
}
function retryTest(type){
 const wrong=WORDS.map((w,i)=>i).filter(i=>!state[type][i]?.correct);
 const indexes=wrong.length?wrong:WORDS.map((w,i)=>i);
 indexes.forEach(i=>delete state[type][i]);
 state[type+"Index"]=indexes[0];
 save();renderTests();renderReport();updateHeader();
 byId(type==="spelling"?"spelling":"meaning").scrollIntoView({behavior:"smooth",block:"start"});
}
function updateHeader(){
 const s=scores();
 byId("header-score").textContent="⭐ "+(s.spelling+s.meaning)+"/30";
 byId("sidebar-learned").textContent=s.learned+"/15";
 byId("sidebar-progress").style.width=Math.round(s.learned/15*100)+"%";
}
function renderReport(){
 const s=scores(),completed=s.spellingDone===TOTAL&&s.meaningDone===TOTAL;
 const percent=Math.round((s.spelling+s.meaning)/30*100);
 byId("report-content").innerHTML="<div class='report-hero'><span>🏆</span><div><strong>Chapter 3: Word Bank</strong><p>15 Grade 5 words · 3 sets of 5 · "+(completed?"Tests complete":"Learning in progress")+"</p></div><span class='report-percent'>"+percent+"%</span></div>"+
 "<div class='report-rows'><div><span>👀 Learned & practised</span><b>"+s.learned+"/15</b></div><div><span>⌨️ Spelling</span><b>"+s.spelling+"/15 · "+s.spellingDone+" completed</b></div><div><span>🧠 Meaning</span><b>"+s.meaning+"/15 · "+s.meaningDone+" completed</b></div><div><span>⭐ Total test score</span><b>"+(s.spelling+s.meaning)+"/30</b></div></div>"+
 "<p class='word-guidance'>"+(s.learned<15?"Continue the Look → Hear → Say cards until all 15 words are learned.":!completed?"Your tests are unlocked. Finish spelling and meaning to see your full score.":"Review missed words, practise their chunks, and try again for a better score.")+"</p>"+
 "<div class='report-actions'><button type='button' data-jump='study'>Review word cards</button><button type='button' data-jump='spelling'>Go to spelling</button><button type='button' data-jump='meaning'>Go to meanings</button></div>";
}
function renderAll(){renderStudy();renderTests();renderReport();updateHeader();save();}
function downloadBackup(){
 const payload={format:"triambak-ela-chapter-3",version:1,savedAt:new Date().toISOString(),state};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download="Triambak-Chapter3-WordBank-Progress-"+new Date().toISOString().slice(0,10)+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2200);toast("Private Chapter 3 backup downloaded.");
}
document.addEventListener("click",event=>{
 const button=event.target.closest("button");if(!button)return;
 if(button.dataset.set!==undefined){changeWord(Number(button.dataset.set)*5);return;}
 if(button.dataset.wordNav==="prev"){changeWord(state.cardIndex-1);return;}
 if(button.dataset.wordNav==="next"){changeWord(state.cardIndex+1);return;}
 if(button.dataset.audio==="word"){speak(WORDS[state.cardIndex].word,false);return;}
 if(button.dataset.audio==="letters"){speak(WORDS[state.cardIndex].word,true);return;}
 if(button.dataset.audio==="spelling"){speak(WORDS[state.spellingIndex].word,false);return;}
 if(button.dataset.studyAction==="cover"){state.studyMode="cover";state.recallDraft="";state.recallStatus="";save();renderStudy();return;}
 if(button.dataset.studyAction==="reveal"){state.studyMode="reveal";save();renderStudy();return;}
 if(button.dataset.studyAction==="learn"){markLearned();return;}
 if(button.dataset.meaningChoice!==undefined){answerMeaning(Number(button.dataset.meaningChoice));return;}
 if(button.dataset.testNext){nextTest(button.dataset.testNext);return;}
 if(button.dataset.retry){retryTest(button.dataset.retry);return;}
 if(button.dataset.jump){const dest=byId(button.dataset.jump);if(dest)dest.scrollIntoView({behavior:"smooth",block:"start"});return;}
 if(button.id==="download-progress"){downloadBackup();return;}
 if(button.id==="print-report"){window.print();return;}
});
document.addEventListener("submit",event=>{
 if(event.target.id==="recall-form"){
  event.preventDefault();const val=byId("recall-input")?.value||"";state.recallDraft=val;
  if(!plain(val)){toast("Try spelling the hidden word first.");return;}
  state.recallStatus=plain(val)===plain(WORDS[state.cardIndex].word)?"correct":"wrong";
  save();renderStudy();return;
 }
 if(event.target.id==="spelling-form"){event.preventDefault();answerSpelling();return;}
});
document.addEventListener("input",event=>{
 const el=event.target;
 if(el.id==="recall-input"){state.recallDraft=el.value.slice(0,75);save();}
 if(el.id==="spelling-input"&&state.spellingIndex<TOTAL){
  const index=state.spellingIndex;const old=state.spelling[index]||{attempts:0,correct:false,done:false};
  state.spelling[index]={...old,draft:el.value.slice(0,80)};save();
 }
});
document.addEventListener("change",async event=>{
 const el=event.target;if(el.id!=="restore-progress"||!el.files?.length)return;
 try{
  const file=el.files[0];if(file.size>150000)throw Error("Backup too large");
  const json=JSON.parse(await file.text());
  if(json.format!=="triambak-ela-chapter-3"||json.version!==1||!json.state)throw Error("Wrong file");
  if(!window.confirm("Restore this Chapter 3 backup? It will replace Chapter 3 progress in this browser, but will not change Chapters 1 or 2."))return;
  state=sanitize(json.state);renderAll();toast("✓ Chapter 3 progress restored!");
 }catch{toast("That file isn't a valid Chapter 3 backup.")}
 finally{el.value="";}
});
window.addEventListener("storage",event=>{if(event.key===KEY&&event.newValue){try{state=sanitize(JSON.parse(event.newValue));renderAll();}catch{}}});
renderAll();
})();