'use strict';
const videoURL=(c,l)=>'lessons/'+c.number+'-'+(l.i+1)+'.mp4#t=0.1';
const activeLevel=(c,l)=>l.home?c.levels[l.ref]:l;
const textClean=s=>s.replaceAll('; ','. ').replaceAll('..','.').replace(/^([a-z])/,a=>a.toUpperCase());
const clockLabel=q=>q.hour+':'+String(q.minute).padStart(2,'0');
function questionText(q){
 if(q.kind==='ampm'){
  const phrase=({'start morning class':'start your morning class','watch sunset':'watch the sunset','have afternoon snack':'have an afternoon snack','attend early morning assembly':'go to an early morning assembly','brush teeth before school':'brush your teeth before school','finish evening meal':'finish your evening meal','start morning reading':'start your morning reading','sleep at night':'fall asleep at night'})[q.event]||q.event;
  return 'You '+phrase+' at '+clockLabel(q)+'. Is that usually a.m. or p.m.?';
 }
 if(q.kind==='shop')return 'A '+q.prompt.replace('and sticker','and a sticker').replace('and eraser','and an eraser');
 return textClean(q.prompt);
}
const explanation=q=>q.kind==='ampm'?clockLabel(q)+' '+q.answer+(q.answer==='a.m.'?' is in the morning, before noon.':' is between noon and midnight.'):textClean(q.explain);
const helpers=[
 ['Count to the right for more. Count to the left for less.','Find the ten below your number. Add 10 to find the ten above.','Count the steps to both ends. Choose the shorter trip.','The halfway number is the same distance from both ends.','Look at the ones digit when rounding to the nearest ten.','Find the halfway mark before you choose a ten.','Each small step is one. Each big stop is a multiple of ten.','Keep the hundreds in mind when a ten rolls over.','Find the smaller hundred first. The next one is 100 more.','The middle of two neighboring hundreds is 50 from each.','For the nearest hundred, look at the tens digit.','Check which place the question asks for before rounding.','Round each number first. Then use the sign in the problem.','Check both distances to see if Pip chose the right end.'],
 [],[]
];
function sideList(c,l){
 const list=l.home?c.homework:c.levels;
 return `<aside class="level-side"><button class="mobileMenu" data-cmd="level-menu" aria-expanded="false">${icon('ListChecks')}${l.home?'Set':'Level'} ${l.i+1} of ${list.length}${icon('ChevronDown')}</button>
 <div><a class="back" href="${chapterURL(c,l.home)}">${icon('ChevronLeft')}All ${l.home?'homework':'levels'}</a>
 <div class="side-label">${esc(l.home?c.hwTitle:c.title)}</div><div class="levels-panel">${list.map(t=>`<div class="aside-level"><a href="${lessonURL(c,t)}"${l===t?' aria-current="step"':''}>
 <small>${short(t.i+1)}</small><span>${esc(t.title)}</span>${done(c,t)?icon('CircleCheck',16):t.all.some(q=>c.store.answers[q.id]&&!solved(c,q))?icon('Pencil',15):''}</a></div>`).join('')}</div>
 <div class="level-tip">${icon('Lightbulb')}Stuck? Try a hint or play the video again.</div>
 <a class="plain" href="${linkLab(c,activeLevel(c,l).i)}">${icon('Ruler',18)} Math lab</a>
 <a class="plain" href="${chapterURL(c,!l.home)}">${icon(l.home?'BookOpen':'Pencil',18)}${l.home?'Classwork':'Homework'}</a></div></aside>`;
}
function worked(c,l){
 const ref=activeLevel(c,l),[,title,...steps]=GUIDES[c.k][ref.i], q=ref.practice[0];
 const example=(i,title,steps,result,diagram)=>`<article class="worked"><div class="worked-label"><span>Worked example ${i}</span>${listen([title,...steps,result].join(' '),'Listen to example '+i)}</div>
 <h3>${esc(title)}</h3>${diagram}<ol>${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><strong class="worked-result">${esc(result)}</strong></article>`;
 const result=steps.pop();
 return example(1,title,steps,result,'')+example(2,questionText(q),[textClean(q.hint)],explanation(q),visual(c,q));
}
function learn(c,l){
 const ref=activeLevel(c,l);
 const steps=GUIDES[c.k][ref.i].slice(1),tip=helpers[c.k][ref.i]||ref.tip,video=l.video||ref.video;
 const search=video.includes('results?search_query=');
 return `<div class="video-row">
  <div class="clip-card">
  <video controls playsinline preload="metadata" aria-label="${esc(ref.title)} video lesson" src="${videoURL(c,ref)}"></video>
  <div class="spoken-step"><b>1</b><p>${esc(steps[0])}</p></div>
  <div class="video-caption"><span>${icon('Play',14)}28 sec</span><span>On-screen steps · Silent</span></div>
  <details><summary>Read or listen to the video</summary><div class="script">${listen(steps.join(' '),'Read the steps aloud')}${steps.map(x=>`<p>${esc(x)}</p>`).join('')}</div></details></div>
  <article class="how-card"><div class="how-head"><h2>How it works</h2>${listen([ref.intro,ref.example,tip].filter(Boolean).join(' '))}</div>
  ${ref.intro?`<p>${esc(ref.intro)}</p>`:''}<p>${esc(textClean(ref.example))}</p><p>${esc(tip)}</p>
  <div class="approx">${icon('CirclePlay',19)}<a href="${esc(video)}" target="_blank" rel="noopener noreferrer">${search?'Find more videos on YouTube':'Watch an extra lesson'} ${icon('ExternalLink',15)}</a></div></article></div>
  <div class="lesson-actions"><a class="primary compact" href="${lessonURL(c,l,'practice')}">${icon('Sparkles',18)}${l.home?'Start homework':'Start practice'}</a>
   <button data-cmd="worked" class="secondary compact">Worked examples</button><a class="secondary compact" href="${lessonURL(c,l,'ixl')}">IXL practice</a></div>
  <details class="practice-recap explore"><summary>${icon('Ruler',18)} Try the ${['number line','ruler','clock','coin game'][c.k!==2?c.k:ref.i<6?2:3]}</summary><div id="bench">${tool(labName(c,ref.i))}</div></details>
  <section id="worked" class="examples"><h2>Let’s work through it</h2><div>${worked(c,l)}</div></section>
  <div class="bottom"><a class="secondary compact" href="${linkLab(c,ref.i)}">${icon('Ruler',18)}Math lab</a><a class="primary compact" href="${lessonURL(c,l,'practice')}">Try the questions</a></div>`;
}
function visual(c,q){
 if(c.k===0)return `<div class="visual round-vis">${ROUNDING_VISUAL.picture(q)}</div>`;
 if(c.k===1)return MEASURE_VISUAL.render(q);
 return TIME_MONEY_VISUAL.stage(q);
}
function scoreInput(c,l){
 return `<label for="score-${c.number}-${l.id}">${esc(l.title)}<input type="number" id="score-${c.number}-${l.id}" min="0" max="100" step="1" placeholder="0–100" data-score="${l.id}" value="${esc(c.store.ixl[l.id]??'')}"></label>`;
}
function onward(c,l){
 const list=l.home?c.homework:c.levels,next=list[l.i+1];
 const url=next?lessonURL(c,next):!l.home?chapterURL(c,true):'./#progress/'+c.number;
 const title=next?(l.home?'Next set':'Next level'):l.home?'My progress':'Open homework';
 return [url,title];
}
function ixl(c,l){
 const ref=activeLevel(c,l);
 const links=l.home&&l.ixl?[{url:l.ixl,title:l.subtitle}]:ref.links;
 const [url,title]=onward(c,l);
 return `<article class="question ixl"><h3>IXL practice</h3><p>Open a skill in a new tab. Come back here to save your SmartScore for this level.</p>
  ${links.map(x=>`<a href="${esc(x.url)}" class="ix-go" target="_blank" rel="noopener noreferrer">${icon('GraduationCap')}${esc(x.title)}${icon('ExternalLink',18)}</a>`).join('')}
  <form data-scores="${c.k}"><div class="scorefields">${scoreInput(c,ref)}</div>
   <button class="primary compact">${icon('Save',17)}Save SmartScore</button>
   ${Number.isInteger(c.store.ixl[ref.id])?`<span class="sync">${icon('CircleCheck',16)} Saved ${c.store.ixl[ref.id]} / 100</span>`:''}</form></article>
  <div class="bottom"><a class="secondary compact" href="${chapterURL(c,l.home)}">All ${l.home?'sets':'levels'}</a>
  <a class="primary compact" href="${url}">${title}</a></div>`;
}
function options(c,q){
 if(c.k!==2)return q.choices;
 const rot=[...q.id].reduce((s,k)=>s+k.charCodeAt(0),0)%q.choices.length;
 return q.choices.slice(rot).concat(q.choices.slice(0,rot));
}
function practice(c,l,tab,qs,i){
 const q=qs[i],old=c.store.answers[q.id],n=score(c,qs),len=qs.length;
 const last=i===len-1;
 const pending=qs.findIndex((item,j)=>j!==i&&!solved(c,item));
 const go=(index)=>lessonURL(c,l,tab,index);
 const next=!last?[go(i+1),'Next question']:pending>=0?[go(pending),'Review question '+(pending+1)]:l.home?onward(c,l):
   tab==='practice'?[lessonURL(c,l,'quiz'),'Try the quiz']:[lessonURL(c,l,'ixl'),'IXL practice'];
 const value=draft(c,q)||old?.answer||'';
 const prompt=questionText(q);
 const matching=q.kind==='match';
 const tiles=options(c,q);
 return `<div class="practice-top"><span>Question ${i+1} of ${len}</span><div>${bar(n,len)}<b>${n} solved</b></div></div>
  <div class="question-nav" role="group" aria-label="Choose a question">${qs.map((item,j)=>{
   const status=solved(c,item)?'solved':draft(c,item)?'draft':c.store.answers[item.id]?'review':'';
   return `<a class="${status}" href="${go(j)}" aria-label="Question ${j+1}${status?', '+status:''}"${i===j?' aria-current="step"':''}>${j+1}</a>`;
  }).join('')}</div>
  <div class="focus-question"><form id="answerForm" class="question ${draft(c,q)?'':old?.correct?'answered':old?'retry':''}">
  <div class="qtitle"><span class="qnumber">${i+1}</span><h3>${esc(prompt)}</h3>${listen(prompt,'Read question aloud')}</div>
  ${visual(c,q)}
  <div class="choices sf ${matching?'clock-choices':''}" role="group" aria-label="Choose an answer">${tiles.map((v,j)=>`<button type="button" class="choice" data-choice-value="${esc(v)}" aria-pressed="${normal(c,value)===normal(c,v)}" aria-label="${esc(matching?'Clock showing '+v:v)}"><span>${'ABCD'[j]}</span>${matching?TIME_MONEY_VISUAL.option(q,v):esc(v)}</button>`).join('')}</div>
  <label for="typedAnswer" class="typed-label">Or type your answer</label><input type="text" id="typedAnswer" autocomplete="off" maxlength="160" value="${esc(value)}" placeholder="Your answer">
  <div class="act"><button class="primary compact" data-cmd="check" type="submit"${!String(value).trim()?' disabled':''}>Check my answer</button>
  <button class="plain hint" type="button" data-cmd="hint" aria-expanded="false">${icon('Lightbulb',18)} Show hint</button></div>
  <div class="hintbox" hidden>${esc(textClean(q.hint))}</div>
  <div class="response" role="status">${old&&!draft(c,q)?old.correct?`<div class="great">${icon('CircleCheck')}Solved! ${esc(explanation(q))}</div>`:'<div class="hintbox">Try again or use a hint.</div>':''}</div>
  </form></div>
  ${n===len?`<div class="great">${star} You solved all ${len} questions in this ${l.home?'set':tab}!</div>`:''}
  <div class="bottom practice-controls"><a class="secondary compact" href="${i?go(i-1):lessonURL(c,l,'learn')}">${i?'Previous question':'Back to lesson'}</a>
  <a class="primary compact next-question" href="${next[0]}">${next[1]}</a></div>
  <details class="practice-recap"><summary>See a worked example</summary>${worked(c,l).split('</article>')[0]}</article></details>`;
}
function levelPage(c,l,tab,index){
 const list=l.home?c.homework:c.levels,kind=l.home?'Homework':'Classwork',name=l.home?'Set':'Level';
 const qs=l.home?l.qs:tab==='quiz'?l.quiz:l.practice;
 const first=qs.findIndex(q=>draft(c,q))>=0?qs.findIndex(q=>draft(c,q)):qs.findIndex(q=>!solved(c,q));
 const i=Number.isInteger(index)&&qs[index]?index:Math.max(0,first);
 state.current={c,l,tab,i,qs,q:qs[i]};
 const tabs=[['learn','Learn','MonitorPlay'],['practice',l.home?'Homework':'Practice','Sparkles',l.home?l.qs:l.practice],
 ...l.home?[]:[['quiz','Quiz','Trophy',l.quiz]],['ixl','IXL','GraduationCap']];
 return `<section class="level-page"><div class="trail-top">${crumbs([['Chapters','./#chapters'],['Chapter '+c.number,c.href],[kind,chapterURL(c,l.home)],[name+' '+(l.i+1)]])}
  <a class="sync" href="./#progress/${c.number}">${icon('Laptop',17)} ${c.unsaved||c.blocked?'Check saving':'Saves in this browser'}</a></div>
  <div class="level-wrap">${sideList(c,l)}<div class="tasks level-work">
   <div class="level-kicker">${name} ${l.i+1} of ${list.length} · ${c.date}</div><h1>${esc(l.title)}</h1>
   <p class="level-intro">${esc(l.subtitle)}</p>
   <div class="learn-tabs" role="group" aria-label="Activities">${tabs.map(([id,label,g,items])=>`<a${current(tab===id)} href="${lessonURL(c,l,id)}">${icon(g)}${label}${items?`<small>${score(c,items)}/${items.length}</small>`:id==='ixl'&&Number.isInteger(c.store.ixl[activeLevel(c,l).id])?icon('CircleCheck',15):''}</a>`).join('')}</div>
   ${tab==='learn'?learn(c,l):tab==='ixl'?ixl(c,l):practice(c,l,tab,qs,i)}
  </div></div></section>`;
}
function updateChoice(value){
 const {c,q}=state.current;
 const input=$('#typedAnswer');
 if(input.value!==value)input.value=value;
 draft(c,q,value);
 $('#answerForm').classList.remove('answered','retry');
 $$('.choice').forEach(el=>{
  el.classList.remove('wrong');
  el.setAttribute('aria-pressed',String(normal(c,value)===normal(c,el.dataset.choiceValue)));
 });
 $('[data-cmd="check"]').disabled=!value.trim();$('.response').innerHTML='';
}
function checkAnswer(){
 const {c,l,q,tab,i}=state.current,answer=$('#typedAnswer').value.trim();if(!answer)return;
 const {right,entry,fresh}=recordAnswer(c,q,answer);draft(c,q,'');
 if(!new URLSearchParams(location.search).has('q'))history.replaceState(null,'',lessonURL(c,l,tab,i));
 render(false);
 const feedback=right?explanation(q):entry.attempts>=3&&c.k!==0?'The answer is '+correctAnswer(q).replace(/\.$/,'')+'. '+explanation(q):textClean(q.hint);
 $('.response').innerHTML=`<div class="${right?'great':'hintbox'}">${right?star+ (fresh?'You earned a star! ':'You got it! '):'<strong>Try again. </strong>'}${esc(feedback)}</div>`;
 if(!right)updateMarked(answer);
 $('.response').scrollIntoView({block:'nearest'});
}
function updateMarked(value){
 const {c}=state.current;
 $('#answerForm').classList.remove('answered');
 $('#typedAnswer').value=value;
 $$('.choice').forEach(b=>{const picked=normal(c,b.dataset.choiceValue)===normal(c,value);b.setAttribute('aria-pressed',String(picked));b.classList.toggle('wrong',picked)});
}

const bench={n:37,step:10,length:7,h:3,m:0,target:0,coins:[],feedback:'',drag:null};
const goals=[[3,25],[7,0],[11,30],[5,45],[9,15],[2,50]];
const fmtTime=(h,m)=>h+':'+String(m).padStart(2,'0');
function tool(id){
 const b=bench;
 const btn=(action,label,style='secondary compact',aria='')=>`<button class="${style}" type="button" data-tool="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`;
 const controls=(name,val,act)=>`<div class="control"><b>${name}</b><div>${btn(act+'-','−','stepper','Decrease '+name)}<output id="${act}">${val}</output>${btn(act+'+','+','stepper','Increase '+name)}</div></div>`;
 const note=`<div class="labnote" role="status">${esc(b.feedback)}</div>`;
 if(id==='rounding'){
  const lo=Math.floor(b.n/b.step)*b.step,hi=lo+b.step;
  return `<h2>Rounding on a number line</h2><p>Choose a number. Can you tell which end is closer?</p>
   <div class="bench-controls">${btn('tens','Nearest ten',b.step===10?'primary compact':undefined)}${btn('hundreds','Nearest hundred',b.step===100?'primary compact':undefined)}</div>
   <div id="ruler-model">${ROUNDING_VISUAL.lineVisual({value:b.n,base:b.step,kind:'round'})}</div>
   <div class="bench-controls">${controls('Number',b.n,'number')}<input id="slider" type="range" aria-label="Move the dot" min="0" max="999" value="${b.n}"></div>
   <div class="bench-controls" id="ends">${btn('lo','Round to '+lo)}${btn('hi','Round to '+hi)}</div>${note}`;
 }
 if(id==='measurement')return `<h2>Explore the ruler</h2><p>Change the ribbon length. Count the one-inch spaces from zero.</p>
  ${MEASURE_VISUAL.render({kind:'ruler',start:0,end:b.length})}
  <div class="bench-controls">${controls('Inches',b.length,'length')}${btn('random','New length')}</div>`;
 if(id==='clock')return `<h2>Move the clock hands</h2><p>Drag a hand or use the buttons. Match the target time.</p>
  <div class="goal">Set your clock to <strong>${fmtTime(...goals[b.target])}</strong></div>
  <div id="playClockWrap">${TIME_MONEY_VISUAL.dial(b.h,b.m,{interactive:true,id:'playground'})}</div>
  <div class="bench-controls">${controls('Hours',b.h,'hour')}${controls('Minutes',short(b.m),'minute')}</div>
  <p>Your clock shows <b id="readout">${fmtTime(b.h,b.m)}</b></p>
  <div class="bench-controls">${btn('clockCheck','Check my clock','primary compact')}${btn('target','New time')}</div>${note}`;
 const amount=b.coins.reduce((a,v)=>a+v,0);
 return `<h2>Make a dollar</h2><p>Tap coins to put exactly 100¢ in the tray.</p><div class="coin-buttons">${[1,5,10,25].map((v,i)=>btn('coin'+v,TIME_MONEY_VISUAL.coin(v)+['Penny','Nickel','Dime','Quarter'][i],'add-coin','Add '+v+' cent coin')).join('')}</div>
 <div class="tray">${b.coins.map(v=>TIME_MONEY_VISUAL.coin(v)).join('')||'Your coins will appear here.'}</div>
 <div class="goal">${amount}¢ / 100¢</div>${bar(amount,100)}
 <div class="bench-controls">${btn('coinCheck','Check my dollar','primary compact')}${btn('undo','Undo')}${btn('clear','Empty tray')}</div>${note}`;
}
function drawTool(action){
 const b=bench;b.feedback='';
 const id=state.lab;
 const d=action.endsWith('+')?1:-1;
 if(action==='tens'||action==='hundreds')b.step=action==='tens'?10:100;
 if(action.startsWith('number'))b.n=Math.max(0,Math.min(999,b.n+d));
 if(action==='lo'||action==='hi'){
  const lo=Math.floor(b.n/b.step)*b.step,n=Math.round(b.n/b.step)*b.step,guess=lo+(action==='hi'?b.step:0);
  b.feedback=guess===n?'Correct! '+b.n+' rounds to '+n+'.':b.n-lo===b.step/2?'Exactly halfway! Choose the higher end.':'Try the closer end of the number line.';
 }
 if(action.startsWith('length'))b.length=Math.max(1,Math.min(12,b.length+d));
 if(action==='random')b.length=(b.length+Math.floor(Math.random()*11))%12+1;
 if(action.startsWith('hour'))b.h=(b.h-1+d+12)%12+1;
 if(action.startsWith('minute'))b.m=(b.m+5*d+60)%60;
 if(action==='target')b.target=(b.target+1)%goals.length;
 if(action==='clockCheck')b.feedback=fmtTime(...goals[b.target])===fmtTime(b.h,b.m)?'Exactly right! Try a new time.':'Check the short hand for hours and the long hand for minutes.';
 const sum=b.coins.reduce((n,v)=>n+v,0);
 if(/^coin\d/.test(action)){
  const n=Number(action.slice(4));if(sum+n<=100)b.coins.push(n);else b.feedback='That would go over $1. Try a smaller coin or undo a coin.';
 }
 if(action==='undo')b.coins.pop();
 if(action==='clear')b.coins=[];
 if(action==='coinCheck')b.feedback=sum===100?'Exactly one dollar! Can you make it another way?':'You need '+(100-sum)+'¢ more.';
 $('#bench').innerHTML=tool(id);$('#bench [data-tool="'+action+'"]')?.focus({preventScroll:true});
}
document.addEventListener('pointerdown',e=>{
 const hand=e.target.closest('#playClockWrap [data-clock-drag]');if(!hand)return;
 bench.drag=hand.dataset.clockDrag;$('#playClockWrap').setPointerCapture(e.pointerId);e.preventDefault();
});
document.addEventListener('pointermove',e=>{
 const el=$('#playClockWrap svg');if(!bench.drag||!el)return;
 const r=el.getBoundingClientRect();
 const a=Math.atan2(e.clientX-r.left-r.width/2,r.top+r.height/2-e.clientY);
 const slot=(Math.round(a*6/Math.PI)+12)%12;
 if(bench.drag==='hour')bench.h=slot||12;else bench.m=slot*5;
 $('#playClockWrap').innerHTML=TIME_MONEY_VISUAL.dial(bench.h,bench.m,{interactive:true,id:'playground'});
 $('#readout').textContent=fmtTime(bench.h,bench.m);$('#hour').textContent=bench.h;$('#minute').textContent=short(bench.m);
 bench.feedback='';$('.labnote').textContent='';e.preventDefault();
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,()=>bench.drag=null);
function library(){
 const labels=['Rounding','Measurement','Clock','Coins'],ids=['rounding','measurement','clock','coins'];
 const id=state.lab;
 const chapter=chapters[[0,1,2,2][ids.indexOf(id)]];
 return heading('Math lab','Choose a tool and try it yourself.')+`<div class="lablinks">${labels.map((name,i)=>`<a class="${ids[i]===id?'primary':'secondary'} compact" href="./#library/${ids[i]}">${icon(['Calculator','Ruler','Clock3','Coins'][i],18)}${name}</a>`).join('')}</div><section class="panel" id="bench">${tool(id)}</section>
  <div class="bottom"><a class="plain" href="${chapter.href}">${icon('Layers')}${esc(chapter.title)}</a><a class="primary compact" href="${lessonURL(chapter,chapter.levels[id==='coins'?6:0])}">Open lesson</a></div>`;
}
