(function(){
"use strict";
const D=window.AARAV_CH2_DATA;
const host=document.getElementById("chapter2-root");
if(!D||!host){if(host)host.textContent="Chapter content could not load. Please reload the page.";return;}
const STORAGE="aarav-ela-adventure-v1";
const fresh=()=>({answers:{},attempts:{},done:[],writing:{},known:[],ixl:{},homeworkDone:false,updatedAt:""});
const readBase=()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||"{}")||{};}catch{return {};}};
let rootData=readBase();
let progress={...fresh(),...(rootData.chapter2||{})};
progress.answers=progress.answers||{};progress.writing=progress.writing||{};progress.done=Array.isArray(progress.done)?progress.done:[];progress.known=Array.isArray(progress.known)?progress.known:[];progress.ixl=progress.ixl||{};progress.attempts=progress.attempts||{};
let view="home", level=0, quizStep=0, hintOpen={}, wordOpen={}, writingChecked={}, message="",messageTimeout;
const skillIds=Object.fromEntries(D.skills.map(x=>[x.id,x]));
const allQ=[...D.guide,...D.texts.persuade.questions,...D.texts.inform.questions,...D.texts.first.questions,...D.texts.third.questions,...D.compareQuestions,...D.finalQuiz,...D.homework.questions];
const vocabQ=[
{id:"v1",prompt:"Which word means 'the people a message is intended for'?",options:["narrator","audience","perspective","emphasize"],correct:1,explanation:"The audience is the group the text hopes to reach.",hint:"Think of the readers or listeners."},
{id:"v2",prompt:"A writer unfairly favors one side. What describes that writing?",options:["objective","entertaining","biased","informative"],correct:2,explanation:"Biased writing favors one side rather than treating the subject fairly.",hint:"One side gets unfair preference."},
{id:"v3",prompt:"What does 'emphasize' mean?",options:["Give special importance to an idea","Ignore a main character","Make a word shorter","Write in third person"],correct:0,explanation:"Writers emphasize information by giving it special attention.",hint:"Imagine the author underlining an important idea."}
];
const everyQuestion=[...allQ,...vocabQ];
const byId=Object.fromEntries(everyQuestion.map(q=>[q.id,q]));
const writing=[...D.texts.persuade.writing,...D.texts.inform.writing,...D.texts.first.writing,...D.texts.third.writing,...D.homework.writing,
{id:"vw",prompt:"Use THREE words from the new word bank in original sentences.",starter:"1. ... 2. ... 3. ...",guide:"Check the meanings and write one complete sentence per word."},
{id:"compare1",prompt:"Explain how Lena's and Omar's perspectives differ. Include one detail from EACH account.",starter:"Lena believed ... In contrast, Omar ... This shows ...",guide:"Lena misunderstood Omar's comment as criticism; Omar intended to express interest."},
{id:"compare2",prompt:"Rewrite two sentences about the mural from a THIRD-PERSON narrator's point of view. Keep the events the same.",starter:"Lena stood near the stage ...",guide:"Use a narrator outside the action with Lena/she and Omar/he."},
{id:"guidewrite",prompt:"Write THREE short examples: a sentence to persuade, a sentence to inform, and a sentence to entertain.",starter:"Persuade: ... Inform: ... Entertain: ...",guide:"Persuade asks for agreement or action; inform teaches facts; entertain creates an enjoyable image or event."},
{id:"finalwrite",prompt:"Explain the difference between an author's purpose and a narrator's point of view in your own words.",starter:"An author's purpose tells ... A narrator's point of view tells ...",guide:"Purpose is why someone writes; narrative point of view is who tells the story and what they can know."}];
const writingById=Object.fromEntries(writing.map(x=>[x.id,x]));
const E=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const Q=x=>'"'+E(x)+'"';
const questionCorrect=q=>Object.prototype.hasOwnProperty.call(progress.answers,q.id)&&progress.answers[q.id]===q.correct;
const rightCount=()=>everyQuestion.filter(questionCorrect).length;
const stars=()=>rightCount()*10+progress.done.length*35+progress.known.length*5+(progress.homeworkDone?80:0);
const pct=()=>Math.round(progress.done.length/D.lessons.length*100);
const firstUnfinished=()=>{const x=D.lessons.findIndex(t=>!progress.done.includes(t.id));return x<0?0:x;};
const username=()=>rootData.name||"Aarav";
function save(){
 let updated=readBase();
 updated.chapter2={...progress,updatedAt:new Date().toISOString()};
 try{localStorage.setItem(STORAGE,JSON.stringify(updated));rootData=updated;}catch{}
}
function speak(text){
 if(!("speechSynthesis" in window))return flash("Read-aloud is not available in this browser.");
 window.speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.91;window.speechSynthesis.speak(u);
}
function flash(text){
 message=text;
 const el=document.querySelector(".ch2-toast");if(el)el.textContent=text;else render(false);
 clearTimeout(messageTimeout);messageTimeout=setTimeout(()=>{message="";document.querySelector(".ch2-toast")?.remove();},3500);
}
function go(target){
 view=target;
 render();
}
function openLevel(i){
 if(i>0&&!progress.done.includes(D.lessons[i-1].id)){flash("Complete the previous level to unlock this mission. 🔒");return;}
 level=i;view="lesson";render();
}
function checkComplete(){
 const m=D.lessons[level];
 if(!progress.done.includes(m.id)){progress.done.push(m.id);save();render(false);flash("Level complete! Your next mission is unlocked 🎉");}
 else flash("You've completed this level already! ⭐");
}
function pick(qid,n){
 const q=byId[qid];
 if(!q||questionCorrect(q))return;
 progress.answers[qid]=n;
 progress.attempts[qid]=(progress.attempts[qid]||0)+1;
 save();render(false);
 if(n===q.correct)flash("That is right! +10 stars 🌟");
}
function question(q,i){
 const selected=progress.answers[q.id];
 const exists=Object.prototype.hasOwnProperty.call(progress.answers,q.id);
 const right=exists&&selected===q.correct;
 return '<article class="question-card" id="q-'+E(q.id)+'"><div class="question-meta"><span class="question-number">QUESTION '+(i+1)+'</span><button class="tiny-action" data-speak-q='+Q(q.id)+'>🔊 Listen</button></div><h3>'+E(q.prompt)+'</h3><div class="answer-grid">'+q.options.map((opt,j)=>'<button data-answer='+Q(q.id)+ ' data-index="'+j+'" class="answer-option '+(exists&&selected===j?(right?"is-correct":"is-incorrect"):"")+'" '+(right?"disabled":"")+'><b>'+String.fromCharCode(65+j)+'</b><span>'+E(opt)+'</span>'+(exists&&selected===j?'<strong>'+(right?"✓":"↻")+'</strong>':"")+'</button>').join("")+'</div>'+
 (exists?'<div class="ch2-feedback '+(right?"":"warn")+'"><strong>'+(right?"Excellent clue-finding!":"Not quite. Try another option.")+'</strong><p>'+E(right?q.explanation:"Use the hint and check the text again.")+'</p></div>':"")+
 '<div class="question-foot"><button class="hint-button" data-hint='+Q(q.id)+'>'+ (hintOpen[q.id]?"💡 Hide hint":"💡 Need a hint?")+'</button><span>'+E(progress.attempts[q.id]||0)+' attempt(s)</span></div>'+
 (hintOpen[q.id]?'<div class="hint-box">'+E(q.hint)+'</div>':"")+'</article>';
}
function writingArea(item,i){
 const how=/compare/i.test(item.prompt)?"Explain what the two viewpoints or purposes have in common and how they differ, using specific details.":/rewrite|third person/i.test(item.prompt)?"Retell the events from outside the story, using a name or third-person pronouns and keeping the original events.":/persuasive|argument/i.test(item.prompt)?"State your position, give different relevant reasons, and finish with a polite conclusion.":/purpose/i.test(item.prompt)?"Identify why the author wrote this text and explain your answer using details from the passage.":/perspective/i.test(item.prompt)?"Name the missing or different point of view and explain what that person might think or need to know.":"Answer every part in a complete sentence and support the idea with an accurate example.";
 return window.SuchiChecker.render({source:"chapter2",id:item.id,question:item.prompt,
   guide:how,starter:item.starter,initial:progress.writing[item.id]||""});
}
function passage(p,label){
 return '<section class="passage-card"><div class="passage-top"><span>'+E(p.kind||"GRADE 5 READING PASSAGE")+'</span><button class="listen-read" data-speak-passage='+Q(label)+'>🔊 Read aloud</button></div><h2>'+E(p.title)+'</h2><div class="passage-paragraphs">'+p.paragraphs.map((para,i)=>'<div class="passage-par"><span class="paragraph-badge">PARA '+(i+1)+'</span><p>'+E(para)+'</p></div>').join("")+'</div></section>';
}
function ixl(id){
 const sk=skillIds[id],s=progress.ixl[id]||{};
 if(!sk)return "";
 return '<section class="ixl-break"><div class="ixl-stamp">IXL BREAK</div><div class="ixl-body"><div><p class="eyebrow">RELEVANT GRADE 5 SKILL</p><h3>'+E(sk.name)+'</h3><span>Skill '+E(id)+' · Aim for SmartScore 80+</span></div><a href="'+E(sk.url)+'" class="ixl-launch" target="_blank" rel="noreferrer">Open IXL ↗</a></div><div class="ch2-ixl-stats"><label>Questions Answered<input type="number" inputmode="numeric" min="0" data-ixl='+Q(id)+' data-ixl-field="answered" value="'+E(s.answered||"")+'" placeholder="e.g. 15"></label><label>SmartScore<input type="number" inputmode="numeric" min="0" max="100" data-ixl='+Q(id)+' data-ixl-field="score" value="'+E(s.score||"")+'" placeholder="e.g. 80"></label></div></section>';
}
function video(n){
 const v=D.videos[n];
 return '<section class="video-card"><div class="video-copy"><span>▶ QUICK VIDEO</span><h3>'+E(v.title)+'</h3><p>'+E(v.intro)+'</p><small>'+E(v.creator)+'. If the embedded player is unavailable, open the YouTube page directly.</small><a href="https://www.youtube.com/watch?v='+E(v.id)+'" target="_blank" rel="noreferrer">Open YouTube ↗</a></div><div class="video-frame"><iframe title='+Q(v.title)+' loading="lazy" src="https://www.youtube-nocookie.com/embed/'+E(v.id)+'" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></section>';
}
function navBtn(id,icon,title){
 return '<button class="'+(view===id?"active":"")+'" data-view='+Q(id)+'><span>'+icon+'</span>'+E(title)+'</button>';
}
function frame(inner){
 const pp=pct();
 return '<div class="ela-app"><aside class="sidebar"><a class="brand" href="./index.html" style="text-decoration:none"><span class="logo-circle">🦊</span><span><strong>aarav\'s</strong><small>ELA ADVENTURE</small></span></a><div class="sidebar-section">MY WORLD</div><nav aria-label="Main navigation">'+
 '<a href="./index.html"><span class="em">🏠</span>Home & Chapter 1</a>'+
 '<button class="ch2-nav '+(view==="home"?"active":"")+'" data-view="home"><span>🎭</span>Chapter 2</button>'+
 navBtn("words","📚","New Word Bank")+navBtn("quiz","⚡","Mini Quiz")+navBtn("homework","📬","Homework")+navBtn("progress","🏅","My Progress")+
 '</nav><div class="side-bottom"><div class="side-challenge"><span>🌟</span><strong>Chapter 2: '+pp+'%</strong><p>Every author has a purpose and a perspective.</p><div class="meter"><span style="width:'+pp+'%"></span></div></div><p class="sidebar-note">Your Chapter 1 learning is still saved.</p></div></aside>'+
 '<main class="main"><header class="topbar"><div class="topbar-left"><span class="today-tag">🎭 CHAPTER 2 · GRADE 5 ELA</span></div><div class="topbar-right">'+window.SuchiChecker.teacherLink()+'<div class="star-total">⭐ '+stars()+' new stars</div><button class="profile" data-view="progress"><span>🦊</span><strong>'+E(username())+'</strong><small>⌄</small></button></div></header>'+
 inner+'<footer class="page-footer"><span>💜 Aarav\'s personal Suchistyle learning world</span><span>Progress saves to this browser</span></footer></main>'+
 '<nav class="mobile-nav" aria-label="Mobile navigation"><a href="./index.html"><span>🏠</span><small>Home</small></a>'+[['home','🎭','Learn'],['words','📚','Words'],['quiz','⚡','Quiz'],['homework','📬','Work']].map(x=>'<button class="'+(view===x[0]?"active":"")+'" data-view="'+x[0]+'"><span>'+x[1]+'</span><small>'+x[2]+'</small></button>').join("")+'</nav>'+
 (message?'<div class="ch2-toast" role="status">'+E(message)+'</div>':"")+'</div>';
}
function dashboard(){
 return '<div class="content-page"><div class="welcome"><p>GOOD TO SEE YOU, '+E(username().toUpperCase())+' ✨</p><h1>Chapter 2 is unlocked! 🎉</h1></div>'+
 '<section class="ch2-hero"><div class="ch2-hero-copy"><span class="ch2-status">NOW OPEN · CHAPTER TWO</span><h1>Discover <em>why</em><br>writers write.</h1><p>Explore the author’s purpose, spot who is telling the story and compare two sides of the same moment.</p><button class="primary" data-level="'+firstUnfinished()+'">Start my mission ↗</button></div><div class="ch2-hero-art" role="img" aria-label="A theatre mask and books"><span>🎭📖</span></div></section>'+
 '<section class="ch2-stats"><div><span>⭐</span><strong>'+stars()+'</strong><small>Chapter 2 stars</small></div><div><span>🗺️</span><strong>'+pct()+'%</strong><small>Chapter progress</small></div><div><span>📚</span><strong>'+progress.known.length+'/10</strong><small>New words learned</small></div><div><span>✅</span><strong>'+rightCount()+'</strong><small>Correct answers</small></div></section>'+
 '<div class="section-heading"><p class="eyebrow">YOUR NEW LEARNING PATH</p><h2>Author\'s Purpose & Point of View</h2><p>Five levels, two story perspectives, a word bank and independent homework.</p></div>'+
 '<section class="ch2-levels">'+D.lessons.map((m,i)=>'<button class="ch2-level l'+(i+1)+'" data-level="'+i+'"><span>'+m.emoji+'</span><span class="ch2-level-detail"><strong>'+E(m.name)+'</strong><small>'+E(m.subtitle)+'</small><em>⏱ '+E(m.time)+'</em></span><span class="ch2-pill '+(progress.done.includes(m.id)?"done":"")+'">'+(progress.done.includes(m.id)?"✓ Done":(i===0||progress.done.includes(D.lessons[i-1].id))?"Start ↗":"🔒")+'</span></button>').join("")+'</section>'+
 '<div class="ch2-bottom"><div class="feature-card word"><span class="feature-emoji">🧠</span><h3>10 New Words</h3><p>Learn words such as persuade, narrator, objective, and perspective.</p><button data-view="words">Explore word bank ↗</button></div><div class="feature-card assignment"><span class="feature-emoji">📬</span><h3>Chapter 2 Homework</h3><p>Compare two texts about recess and write your own opinion.</p><button data-view="homework">Open homework ↗</button></div></div>'+
 '<div class="section-heading"><h2>Your chapters</h2></div><div class="locked-row"><a class="ch2-home-link" href="./index.html">✅ Chapter 1: Main Idea & Details ↗</a><div>🔐 <strong>Chapter 3</strong><span>Text Structure & Summaries (coming later)</span></div></div></div>';
}
function pieIntro(){
 return '<section class="lesson-intro ch2-split"><div><h2>🥧 The PIE trick</h2><p>Authors have different reasons for writing. Ask: What does the writer want the audience to <strong>know, do or feel</strong>?</p><div class="ch2-pie"><div><strong>P</strong><b>Persuade</b><span>Convince or ask us to act.</span></div><div><strong>I</strong><b>Inform</b><span>Teach facts and explain.</span></div><div><strong>E</strong><b>Entertain</b><span>Tell an enjoyable story.</span></div></div></div><aside class="ch2-tip"><h3>💡 Main vs. extra purpose</h3><p>A book can entertain and also teach a lesson. Identify its <strong>primary purpose</strong> by considering the whole text, not just one sentence.</p><h3>🧪 Solved example</h3><p>"Please place used paper in the recycling bin. Recycling reduces waste." The writer is primarily <strong>persuading</strong>, because they ask readers to take action and give a reason.</p></aside></section>';
}
function lessonPage(){
 const m=D.lessons[level],last=level===D.lessons.length-1;
 let content="";
 if(level===0){
  content=pieIntro()+video(0)+'<div class="section-heading"><h2>Warm-up: Why was it written?</h2><p>Choose one best answer. Helpful hints are available on every question.</p></div>'+D.guide.map(question).join("")+ixl("F1")+'<div class="section-heading"><h2>Write like three different authors</h2></div>'+writingArea(writingById.guidewrite,0);
 }
 if(level===1){
  content='<section class="ch2-objective"><strong>TODAY\'S SUPERPOWER</strong><p>Look at text clues: direct requests, facts, audience, and the writer\'s tone. Two passages on different topics can have very different purposes.</p></section>'+
   passage(D.texts.persuade,"persuade")+'<div class="section-heading"><h2>Letter Detective</h2><p>Find the request and the reasons that support it.</p></div>'+D.texts.persuade.questions.map(question).join("")+
   ixl("F2")+D.texts.persuade.writing.map(writingArea).join("")+
   passage(D.texts.inform,"inform")+'<div class="section-heading"><h2>Fact Finder</h2><p>This article explains a natural process. What clues prove it?</p></div>'+D.texts.inform.questions.map(question).join("")+
   ixl("W2")+D.texts.inform.writing.map(writingArea).join("");
 }
 if(level===2){
  content='<section class="lesson-intro"><h2>👀 Who tells the story?</h2><p><strong>First person:</strong> a character narrates events using I, me, my, we, or our. <strong>Third person:</strong> a narrator outside the story uses he, she, they, or names.</p><div class="ch2-steps"><div><strong>I saw...</strong>First person, my experience.</div><div><strong>She saw...</strong>Third person, another narrator.</div><div><strong>Watch out!</strong>Dialogue using "I" does not automatically change the whole story\'s point of view.</div></div></section>'+
   video(1)+passage(D.texts.first,"first")+
   '<div class="section-heading"><h2>First-person clues</h2></div>'+D.texts.first.questions.map(question).join("")+
   passage(D.texts.third,"third")+'<div class="section-heading"><h2>Third-person clues</h2></div>'+D.texts.third.questions.map(question).join("")+
   ixl("I1")+D.texts.first.writing.map(writingArea).join("")+D.texts.third.writing.map(writingArea).join("");
 }
 if(level===3){
  content='<section class="ch2-objective"><strong>ONE EVENT. TWO PERSPECTIVES.</strong><p>Each student noticed the same mural but interpreted one comment differently. Read both accounts and compare what the narrators thought and felt.</p></section>'+
   '<div class="ch2-passage-pair">'+passage(D.texts.accountA,"accountA")+passage(D.texts.accountB,"accountB")+'</div>'+
   '<div class="section-heading"><h2>Perspective comparison quiz</h2><p>Look for shared events, different feelings, and differently interpreted words.</p></div>'+D.compareQuestions.map(question).join("")+
   ixl("F3")+writingArea(writingById.compare1,0)+writingArea(writingById.compare2,1);
 }
 if(level===4){
  content='<section class="celebration"><div>🏆</div><h2>Chapter 2 Challenge</h2><p>Ten Grade 5 questions. You can retry each question and earn stars for correct answers.</p></section>'+
  D.finalQuiz.map(question).join("")+ixl("F3")+
  '<div class="score-strip">Correct challenge answers: '+D.finalQuiz.filter(questionCorrect).length+' / 10</div>'+
  writingArea(writingById.finalwrite,0);
 }
 return '<div class="content-page"><div class="crumb"><a class="ch2-home-link" href="./index.html">Home</a><span>›</span><button data-view="home" class="ch2-plain">Chapter 2</button><span>›</span><strong>'+E(m.name)+'</strong></div>'+
 '<div class="ch2-lesson-banner"><div><span class="eyebrow">CHAPTER 2 · LEVEL '+(level+1)+' OF 5</span><h1>'+E(m.name)+'</h1><p>'+E(m.subtitle)+'</p></div><span>'+m.emoji+'</span></div>'+
 '<div class="ch2-lesson-nav">'+D.lessons.map((x,i)=>'<button class="'+(level===i?"active ":"")+(progress.done.includes(x.id)?"finished":"")+'" data-level="'+i+'" title="'+E(x.name)+'">'+(progress.done.includes(x.id)?"✓":i+1)+'</button>').join("")+'</div>'+
 '<div class="stack">'+content+'</div>'+
 '<section class="ch2-lesson-complete"><div><h3>Ready for the next level?</h3><p>Your questions and writing are saved on this browser. Mark the level complete when you are finished.</p></div><button class="primary" data-complete="1">'+(progress.done.includes(m.id)?"✓ Completed":"Complete level ⭐")+'</button>'+(progress.done.includes(m.id)&&!last?'<button class="next" data-level="'+(level+1)+'">Next →</button>':"")+'</section></div>';
}
function wordsPage(){
 return '<div class="content-page"><div class="page-intro"><span>📚 CHAPTER 2 WORD BANK</span><h1>Ten more words to master!</h1><p>Tap to see a meaning and example. Listen aloud, then use the word in your own sentence.</p></div>'+
 '<div class="vocab-meter"><strong>'+progress.known.length+'/10 words mastered</strong><div class="meter"><span style="width:'+(progress.known.length*10)+'%"></span></div></div>'+
 '<div class="ch2-word-grid">'+D.words.map((w,i)=>'<article class="ch2-word-card"><div class="word-card-head"><span>WORD '+(i+1)+'</span><button data-speak-word='+Q(w.word)+'>🔊 Listen</button></div><h2>'+E(w.word)+'</h2><button data-word-flip='+Q(w.word)+'>'+(wordOpen[w.word]?"Hide meaning ↑":"Reveal meaning ↓")+'</button>'+
 (wordOpen[w.word]?'<p><b>Meaning:</b> '+E(w.meaning)+'</p><p><b>Example:</b> '+E(w.example)+'</p>':"")+
 '<button class="'+(progress.known.includes(w.word)?"ch2-mastered":"")+'" data-word-learn='+Q(w.word)+'>'+(progress.known.includes(w.word)?"✓ Learned":"☆ Mark mastered")+'</button></article>').join("")+'</div>'+
 '<div class="section-heading"><h2>Mini vocabulary quiz</h2></div><div class="stack">'+vocabQ.map(question).join("")+
 writingArea(writingById.vw,0)+'</div></div>';
}
function homeworkPage(){
 const hw=D.homework;
 return '<div class="content-page"><div class="page-intro"><span>📬 INDEPENDENT HOMEWORK</span><h1>Show your author detective skills.</h1><p>Read two different viewpoints, answer questions, and write with evidence.</p></div>'+
 '<section class="ch2-hw-heading"><strong>HOMEWORK: CHAPTER 2</strong><h1>'+E(hw.title)+'</h1><p>Estimated time: 30–40 minutes · Read all three paragraphs before answering.</p></section>'+
 '<div class="stack" style="margin-top:22px">'+passage({title:hw.title,kind:"TWO PURPOSES, ONE SCHOOL DECISION",paragraphs:hw.paragraphs},"homework")+
 '<div class="section-heading"><h2>Part A: Reading comprehension</h2><p>6 questions with instant feedback and hints.</p></div>'+
 hw.questions.map(question).join("")+ixl("F1")+
 '<div class="section-heading"><h2>Part B: Written responses</h2><p>Use complete sentences. Support each answer with evidence.</p></div>'+
 hw.writing.map(writingArea).join("")+ixl("F3")+
 '<section class="ch2-lesson-complete"><div><h3>Ready to finish?</h3><p>Check your ideas and spelling. Download a backup from My Progress to share with your teacher.</p></div><button class="primary" data-hw-done="1">'+(progress.homeworkDone?"✓ Homework completed":"Mark homework complete ✅")+'</button></section></div></div>';
}
function quizPage(){
 const q=D.finalQuiz[quizStep],completed=D.finalQuiz.filter(questionCorrect).length;
 return '<div class="content-page"><div class="page-intro"><span>⚡ CHAPTER 2 QUIZ ZONE</span><h1>Ready to think like a detective?</h1><p>Ten questions on author\'s purpose and point of view. Hints and retries are available.</p></div>'+
 '<section class="quiz-shell"><div class="quiz-track"><span>Question '+(quizStep+1)+' of 10</span><strong>'+completed+' correct</strong></div><div class="meter"><span style="width:'+(completed*10)+'%"></span></div>'+question(q,quizStep)+
 '<div class="ch2-quiz-nav"><button data-quiz-step="'+Math.max(0,quizStep-1)+'" '+(quizStep===0?"disabled":"")+'>← Previous</button><span>'+ (quizStep+1) +' / 10</span><button data-quiz-step="'+Math.min(9,quizStep+1)+'" '+(quizStep===9?"disabled":"")+'>Next →</button></div>'+
 (completed===10?'<div class="celebration"><div>🎉</div><h2>Chapter 2 Quiz Superstar!</h2><p>You answered all ten correctly.</p></div>':"")+'</section></div>';
}
function reportPage(){
 return '<div class="content-page"><div class="page-intro"><span>📈 CHAPTER 2 LEARNING REPORT</span><h1>Look at your progress, '+E(username())+'!</h1><p>All scores and responses are saved locally in this browser. You can export a backup containing BOTH chapters.</p></div>'+
 '<div class="ch2-progress-head"><div><span>🎭 CHAPTER 2</span><h2>'+pct()+'% completed</h2><p>'+progress.done.length+' of 5 levels finished</p><div class="meter" style="width:min(400px,80vw)"><span style="width:'+pct()+'%"></span></div></div><div class="report-stars">⭐<strong>'+stars()+'</strong><small>stars</small></div></div>'+
 '<div class="ch2-stats"><div><span>✅</span><strong>'+rightCount()+'</strong><small>Correct answers</small></div><div><span>✍️</span><strong>'+Object.values(progress.writing).filter(Boolean).length+'</strong><small>Written answers</small></div><div><span>📚</span><strong>'+progress.known.length+'/10</strong><small>New words learned</small></div><div><span>📬</span><strong>'+(progress.homeworkDone?"Done":"Open")+'</strong><small>Homework</small></div></div>'+
 '<div class="section-heading"><h2>My mission badges</h2></div><div class="ch2-checklist">'+D.lessons.map(l=>'<div><span>'+l.emoji+'</span><strong>'+E(l.name)+'</strong><span>'+(progress.done.includes(l.id)?"✓ Complete":"Not yet finished")+'</span></div>').join("")+'</div>'+
 '<div class="section-heading"><h2>My IXL record</h2></div><div class="ch2-report-list">'+D.skills.map(sk=>'<div><strong>'+E(sk.name)+'</strong><span>Questions '+E(progress.ixl[sk.id]?.answered||0)+' · SmartScore '+E(progress.ixl[sk.id]?.score||"—")+'</span></div>').join("")+'</div>'+
 '<section class="report-actions" style="margin-top:24px"><div><h3>Save your learning</h3><p>Download a backup of Chapters 1 and 2, or restore it on another browser. This is not an online account and cannot automatically sync devices.</p></div><div><button data-export="1" class="primary">Download backup ↓</button><button data-restore="1" class="outline">Restore backup ↑</button><input type="file" id="restore-file-ch2" accept="application/json,.json" style="display:none"></div></section>'+
 '<section class="report-skill" style="margin-top:22px"><h3>Teacher review</h3><p>The writing checker offers immediate suggestions so you can revise your ideas and supporting evidence independently.</p><button data-copy="1" class="outline">Copy written responses</button></section></div>';
}
function render(top=true){
 const y=window.scrollY;
 const html=view==="home"?dashboard():view==="lesson"?lessonPage():view==="words"?wordsPage():view==="homework"?homeworkPage():view==="quiz"?quizPage():reportPage();
 host.innerHTML=frame(html);
 if(top)window.scrollTo(0,0);else window.scrollTo(0,y);
}
document.addEventListener("click",function(ev){
 const t=ev.target.closest("button");
 if(!t||!host.contains(t))return;
 if(t.dataset.view){go(t.dataset.view);return;}
 if(t.hasAttribute("data-level")){openLevel(Number(t.dataset.level));return;}
 if(t.hasAttribute("data-complete")){checkComplete();return;}
 if(t.hasAttribute("data-answer")){pick(t.dataset.answer,Number(t.dataset.index));return;}
 if(t.hasAttribute("data-hint")){hintOpen[t.dataset.hint]=!hintOpen[t.dataset.hint];render(false);return;}
 if(t.hasAttribute("data-speak-q")){const q=byId[t.dataset.speakQ];if(q)speak(q.prompt);return;}
 if(t.hasAttribute("data-speak-write")){const w=writingById[t.dataset.speakWrite];if(w)speak(w.prompt);return;}
 if(t.hasAttribute("data-speak-passage")){const id=t.dataset.speakPassage;const p={persuade:D.texts.persuade,inform:D.texts.inform,first:D.texts.first,third:D.texts.third,accountA:D.texts.accountA,accountB:D.texts.accountB,homework:D.homework}[id];if(p)speak(p.title+". "+p.paragraphs.join(" "));return;}
 if(t.hasAttribute("data-speak-word")){const w=D.words.find(x=>x.word===t.dataset.speakWord);if(w)speak(w.word+". "+w.meaning);return;}
 if(t.hasAttribute("data-check-write")){writingChecked[t.dataset.checkWrite]=true;render(false);return;}
 if(t.hasAttribute("data-word-flip")){wordOpen[t.dataset.wordFlip]=!wordOpen[t.dataset.wordFlip];render(false);return;}
 if(t.hasAttribute("data-word-learn")){let w=t.dataset.wordLearn;progress.known=progress.known.includes(w)?progress.known.filter(x=>x!==w):[...progress.known,w];save();render(false);return;}
 if(t.hasAttribute("data-quiz-step")){quizStep=Math.max(0,Math.min(9,Number(t.dataset.quizStep)));render(false);return;}
 if(t.hasAttribute("data-hw-done")){progress.homeworkDone=true;save();render(false);flash("Homework marked complete! 📬");return;}
 if(t.hasAttribute("data-export")){
 const whole=readBase();whole.chapter2=progress;
 const blob=new Blob([JSON.stringify({version:3,progress:whole,writingChecker:JSON.parse(localStorage.getItem(window.SuchiChecker.saveKey)||"{}"),exported:new Date().toISOString()},null,2)],{type:"application/json"});
 const link=document.createElement("a"),url=URL.createObjectURL(blob);link.href=url;link.download="aarav-ela-chapters-1-and-2-backup.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);flash("Both chapters backed up successfully! ✅");return;
 }
 if(t.hasAttribute("data-restore")){document.getElementById("restore-file-ch2")?.click();return;}
 if(t.hasAttribute("data-copy")){
 const text=Object.entries(progress.writing).map(([id,answer])=>id+"\n"+answer).join("\n\n");
 if(navigator.clipboard)navigator.clipboard.writeText("Aarav, Chapter 2 responses:\n\n"+text).then(()=>flash("Answers copied!")).catch(()=>flash("Use Download backup instead."));
 else flash("Copy is unavailable; download a backup instead.");return;
 }
});
document.addEventListener("input",function(ev){
 const t=ev.target;if(!host.contains(t))return;
 if(t.hasAttribute("data-write")){progress.writing[t.dataset.write]=t.value;save();return;}
 if(t.hasAttribute("data-ixl")){const id=t.dataset.ixl,field=t.dataset.ixlField;progress.ixl[id]={...(progress.ixl[id]||{}),[field]:t.value};save();return;}
});
document.addEventListener("change",async function(ev){
 if(ev.target.id!=="restore-file-ch2")return;
 const file=ev.target.files?.[0];if(!file)return;
 try{
  const obj=JSON.parse(await file.text()),previous=obj.progress||obj.legacy;
  if(!previous||typeof previous!=="object"||!previous.chapter2||!previous.chapter2.answers||!Array.isArray(previous.chapter2.done))throw Error("invalid");
  localStorage.setItem(STORAGE,JSON.stringify(previous));rootData=previous;progress={...fresh(),...previous.chapter2};if(obj.writingChecker&&typeof obj.writingChecker.responses==="object"){localStorage.setItem(window.SuchiChecker.saveKey,JSON.stringify(obj.writingChecker));window.SuchiChecker.reload();}render();flash("Both chapters and writing feedback restored! 🎉");
 }catch{flash("This is not a valid Chapter 2 backup file.");}
});
render();
})();