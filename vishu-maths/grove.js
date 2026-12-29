'use strict';
const names=['Rounding','Measurement','Time & money'];
const tones=['#6948c7','#087e77','#bf4267','#306ac5','#bd5419','#9346ad','#20764c','#5550be'];
const short=n=>String(n).padStart(2,'0');
const totalStars=()=>chapters.reduce((total,c)=>total+score(c,c.all),0);
const star=`<svg class="token" viewBox="0 0 32 32" aria-hidden="true"><path fill="#ffbf14" stroke="#ee9400" stroke-width="1.5" d="M14.5 3Q16 0 17.5 3L21 10l7.6 1.2q3 .6.8 3L24 20l1.2 7.3q.3 3.2-2.5 1.9l-6.7-3.6-6.8 3.6q-3 1.2-2.5-2L8 20l-5.3-5.6Q.3 12 3.6 11.3L11 10Z"/><path fill="#ffe575" d="m16 4 1 7-6 3-6-1 7-1.5z"/></svg>`;
const bar=(n,t)=>`<div class="track" role="progressbar" aria-label="Solved" aria-valuenow="${Math.round(n*100/t)}" aria-valuemin="0" aria-valuemax="100"><div style="width:${n*100/t}%"></div></div>`;
const listen=(text,label='Read aloud')=>`<button type="button" class="listen" title="${esc(label)}" aria-label="${esc(label)}" data-say="${esc(text)}">${icon('Volume2',18)}</button>`;
const current=on=>on?' aria-current="page"':'';
const chapterURL=(c,hw=false)=>c.href+(hw?'?page=homework':'');
const lessonURL=(c,l,tab=l.home?'practice':'learn',q)=>c.href+'?'+(l.home?'group='+l.i:'level='+(c.k===0?l.id:l.i))+'&tab='+tab+(Number.isInteger(q)?'&q='+q:'');
const crumbs=arr=>`<div class="crumbs" aria-label="Breadcrumb">${arr.map(([label,url])=>url?`<a href="${url}">${esc(label)}</a>`:`<span aria-current="page">${esc(label)}</span>`).join(icon('ChevronRight',15))}</div>`;
const filters=(list,selected,key,cls='')=>`<div class="tabs ${cls}" role="group" aria-label="Filter ${key}">${list.map((label,i)=>`<button data-filter="${key}" data-choice="${i}" aria-pressed="${i===selected}" class="${i===selected?'selected':''}">${esc(label)}</button>`).join('')}</div>`;
const heading=(title,description,suffix='')=>`<div class="sectionTitle"><div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${suffix}</div>`;
const labName=(c,i=0)=>['rounding','measurement',i<6?'clock':'coins'][c.k];
const linkLab=(c,i)=>'./#library/'+labName(c,i);
function start(c,l){
 if(!l.home&&l.quiz.some(q=>draft(c,q)))return lessonURL(c,l,'quiz');
 if(!l.home&&!tried(c,l)&&!l.practice.some(q=>draft(c,q)))return lessonURL(c,l);
 const tab=l.home||score(c,l.practice)<l.practice.length?'practice':'quiz';
 return lessonURL(c,l,tab);
}
function resume(c,levels){
 const pending=levels.filter(l=>!done(c,l));
 const l=pending.find(l=>l.all.some(q=>draft(c,q)))||pending.find(l=>tried(c,l))||pending[0];
 return l?start(c,l):lessonURL(c,levels[0]);
}
function resumeSite(){
 const open=chapters.flatMap(c=>[c.levels,c.homework].flatMap(levels=>levels.filter(l=>!done(c,l)).map(l=>({
   c,l,at:l.all.reduce((latest,q)=>{const time=Date.parse(c.store.answers[q.id]?.at);return Math.max(latest,Number.isFinite(time)?time:0)},0),
   drafts:l.all.some(q=>draft(c,q))
 }))));
 const item=open.filter(x=>x.at||x.drafts).sort((x,y)=>Number(y.drafts)-Number(x.drafts)||y.at-x.at)[0];
 if(item)return start(item.c,item.l);
 if(totalStars()&&open.length)return start(open[0].c,open[0].l);
 return './#chapters';
}
function header(where){
 const links=[['home','Home','House'],['chapters','Chapters','Layers'],['library','Math lab','Calculator'],['words','Word bank','BookMarked'],['progress','My progress','ChartNoAxesColumn']];
 return `<div class="wrap navwrap">
  <a href="./" class="brand" aria-label="Suchi-ed home"><img alt="" width="46" height="44" src="art/favicon.svg"><span>Suchi<span>-ed</span></span></a>
  <nav aria-label="Main">${links.map(([id,label,g])=>`<a href="./#${id}"${current(id===where)}>${icon(g)}${label}</a>`).join('')}</nav>
  <div class="tools"><a class="stars" href="./#progress" aria-label="${totalStars()} ${totalStars()===1?'star':'stars'}. Show progress">${star}${totalStars()}</a>
  <div class="profile">
   <button data-cmd="profile" aria-expanded="false" aria-label="Vishu’s audio settings" class="portrait"><span class="avatar"></span>${icon('ChevronDown',18)}</button>
   <div class="popover" hidden><div class="row"><span class="avatar"></span><div><h3>Vishu</h3>Grade 2 Math</div></div>
   <strong>Read-aloud speed</strong><div class="speed">${[[.68,'Slow'],[.86,'Normal'],[1.04,'Fast']].map(([n,t])=>`<button data-rate="${n}" aria-pressed="${rate()===n}">${t}</button>`).join('')}</div>
   <span class="sync">${icon('Laptop',18)} Progress stays in this browser</span>
   <a class="plain" href="./#progress">${icon('ChartNoAxesColumn')} View progress</a><a href="owner.html" class="plain">${icon('LockKeyhole',17)} Owner dashboard</a></div>
  </div></div></div>`;
}
function hero(){
 const href=resumeSite();
 return `<section class="hero"><div class="scenery"></div><div class="heroText">
  <h1>Hi, Vishu!<svg class="rays" viewBox="0 0 60 60" aria-hidden="true"><path d="M10 22 19 6M22 33l24-13M27 46l16 3" fill="none" stroke="#ffab00" style="stroke-width:7" stroke-linecap="round"/></svg></h1>
  <p>Ready for your next math adventure?</p>
  <a class="primary big" href="${href}">${icon('Play',20,true)}${href==='./#chapters'?'Explore math':'Continue learning'}</a></div>
  <span class="glint gl1"></span><span class="glint gl2"></span><span class="glint gl3"></span></section>`;
}
function winter(inside=false){
 const quizzes=chapters.flatMap(c=>c.levels.map(l=>({c,l})));
 const unfinished=quizzes.filter(({c,l})=>score(c,l.quiz)<l.quiz.length);
 const next=unfinished.find(({c,l})=>l.quiz.some(q=>c.store.answers[q.id]))||unfinished[0]||quizzes[0];
 const tag=inside?'h1':'h2';
 return `<section class="wm-banner"><div class="wm-art"></div><div class="wm-bcopy">
 <span class="wm-ribbon">${icon('Sparkles',17)} Grade 2 · Winter practice</span>
 <${tag}>Math Quiz Trail</${tag}>
 <div class="wm-fast"><span>${icon('BookOpen',18)}3 chapters</span><span>${icon('ClipboardCheck',18)}${inside?quizzes.length-unfinished.length+' of 32 quizzes complete':'32 quizzes · 5 questions each'}</span></div>
 <div class="wm-actions"><a class="wm-yellow" href="${inside?lessonURL(next.c,next.l,'quiz'):'./#quizzes'}">${icon(inside?'Play':'Mountain',18)}${inside?(!unfinished.length?'Review quizzes':unfinished.length<32?'Continue quiz trail':'Start a quiz'):'Explore quizzes'}</a>
 <a class="wm-glass" href="./#progress">${icon('ChartNoAxesColumn',18)}My scores</a></div></div></section>`;
}
function banner(c,hw=false,inside=false,both=false){
 const list=hw?c.homework:c.levels,qs=list.flatMap(l=>l.all),n=score(c,qs),t=completed(c,list),started=list.some(l=>tried(c,l));
 const title=hw?c.hwTitle:c.title,tag=inside?'h1':'h3';
 const cls=hw?['market','bakery','post'][c.k]:'scenes';
 const labels=hw?['A fox at the fruit market','A little baker decorating cupcakes','A rabbit delivering parcels']:['A fox riding a mountain train','A dragon measuring a toy sailboat','A rabbit with a pocket watch and treasure chest'];
 return `<article class="chapter-banner c${c.number} ${hw?'hw':''} ${inside?'chapter-inner':''}" id="${hw?'homework':'chapter'}-${c.number}">
  <div class="art ${cls}" role="img" aria-label="${labels[c.k]}"><div></div></div>
  <div class="banner-content"><div class="banner-kicker"><span>${icon('Flag',15,true)}Chapter ${c.number}</span><span>${c.date}</span>${hw?'<span>Homework</span>':''}</div>
  <${tag}>${esc(title)}</${tag}>
  ${inside?`<div class="banner-progress">${bar(n,qs.length)}<b>${n} / ${qs.length} solved</b></div>`:
   `<div class="banner-counts"><span>${icon('Layers')}${list.length} ${hw?'sets':both?'class levels':'levels'}</span><span>${icon('BookOpen')}${qs.length} questions</span>${started?`<span class="banner-status">${icon(t===list.length?'CircleCheck':'Star')}${t} / ${list.length} complete</span>`:''}</div>
    <div class="banner-links"><a class="open-chapter" href="${chapterURL(c,hw)}">${icon('BookOpen',18)}${hw?'Open homework':'Open chapter '+c.number}</a>
    ${started&&t<list.length?`<a class="banner-other" href="${resume(c,list)}">${icon('Play',15,true)} Continue</a>`:''}
    ${both?`<a class="banner-other homework-short" href="${chapterURL(c,true)}" aria-label="Chapter ${c.number} homework">${icon('NotebookPen',17)}Homework <span>${completed(c,c.homework)}/4</span></a>`:''}</div>`}
  </div></article>`;
}
function quickLinks(){
 return `<section class="quick-area"><h2>Quick access</h2><div class="quick-grid">${[
   ['videos','Video lessons','Watch each step','CirclePlay'],['ixl','IXL practice','Find a skill','ClipboardCheck'],
   ['library','Math lab','Explore with pictures','Ruler'],['words','Word bank','Hear math words','BookMarked']
  ].map(([to,name,desc,g])=>`<a href="./#${to}"><span class="quick-mark">${icon(g)}${icon('Sparkles',15)}</span><span><b>${name}</b><small>${desc}</small></span></a>`).join('')}</div></section>`;
}
function trail(home){
 const f=state.filters.chapters,tag=home?'h2':'h1';
 const tracks=chapters.flatMap(c=>(f===1?[false]:f===2?[true]:[false,true]).map(hw=>({c,hw,list:hw?c.homework:c.levels})));
 const complete=tracks.reduce((s,t)=>s+completed(t.c,t.list),0),total=tracks.reduce((s,t)=>s+t.list.length,0);
 const shown=tracks.filter(t=>f===0?!t.hw:f===3?completed(t.c,t.list)<t.list.length:true);
 return `<div class="trail ${home?'with-hero':''}"><div class="trail-header"><div><${tag}>My math chapters</${tag}>
  <a class="trail-award" href="./#progress">${icon('Trophy',18)}${complete} of ${total} ${f===2?'sets':f===1?'levels':'activities'} complete</a></div>
  ${filters(['All','Classwork','Homework','Unfinished'],f,'chapters','filters')}</div>
  <div class="chapter-list">${shown.map(({c,hw})=>banner(c,hw,false,f===0)).join('')||'<div class="great">All caught up! You can review any chapter.</div>'}</div>${quickLinks()}</div>`;
}
const groups=[['Number lines','Rounding','Estimation & review'],['Compare & measure','Units','Problem solving'],['Time','Money']];
const levelType=(c,i)=>c.k===0?(i<4?1:i<12?2:3):c.k===1?(i<3?1:i<5?2:3):i<6?1:2;
function levelRow(c,l,quiz=false){
 const qs=quiz?l.quiz:l.all,n=score(c,qs);
 return `<a class="level-row ${n===qs.length?'solved':''}" style="--tone:${tones[l.i%8]}" href="${lessonURL(c,l,quiz?'quiz':undefined)}">
  <span class="level-square">${l.i+1}</span><span class="level-titles"><b>${esc(l.title)}</b><small>${esc(l.subtitle)}</small></span>
  <span class="level-result"><span>${n===qs.length?icon('CircleCheck',17):''}${n} / ${qs.length}</span>${bar(n,qs.length)}</span></a>`;
}
function chapter(c,hw){
 const levels=hw?c.homework:c.levels,n=completed(c,levels),f=state.filters.levels;
 const labels=['All '+(hw?'sets':'levels'),...hw?[]:groups[c.k],'Unfinished'];
 const shown=levels.filter(l=>!f||(f===labels.length-1?!done(c,l):levelType(c,l.i)===f));
 return `<section class="chapter-page"><div class="trail-top">${crumbs([['Home','./'],['Chapters','./#chapters'],['Chapter '+c.number]])}
  <a class="plain" href="./#quizzes/${c.number}">${icon('Sparkles',17)} Math Quiz Trail</a></div>
  ${banner(c,hw,true)}
  <div class="track-chooser" aria-label="Classwork or homework">${[false,true].map(b=>`<a href="${chapterURL(c,b)}" class="${b===hw?'picked':''}"${current(b===hw)}>${icon(b?'Pencil':'BookOpen')}<span>${b?'Homework':'Classwork'}<small>${b?'4 sets · 24 questions':c.levels.length+' levels · '+c.name}</small></span></a>`).join('')}</div>
  <div class="level-head"><div><h2>Choose a ${hw?'set':'level'}</h2><p>${n} of ${levels.length} ${hw?'sets':'levels'} complete</p></div>
  <a class="primary compact" href="${resume(c,levels)}">${icon('Play',15,true)}${n===levels.length?'Review':levels.some(l=>tried(c,l))?'Continue':'Start '+(hw?'set':'level')+' 1'}</a></div>
  ${filters(labels,f,'levels','level-filter')}<div class="level-grid">${shown.map(l=>levelRow(c,l)).join('')||'<div class="great">You’ve solved every question!</div>'}</div>
  <div class="chapter-tools">${[['videos/'+c.number,'Videos','Film'],['ixl/'+c.number,'IXL practice','GraduationCap'],['library/'+labName(c),'Math lab','Ruler'],['words/'+c.number,'Word bank','BookMarked']].map(([to,text,g])=>`<a href="./#${to}">${icon(g)}${text}</a>`).join('')}</div>
  <div class="chapter-more"><details><summary>${icon('BookMarked')} My five math words</summary>${wordList(c.k+1).slice(0,5).map(w=>`<div class="miniword">${listen(w.join('. '))}<span><b>${esc(w[0])}</b> · ${esc(w[1])}</span></div>`).join('')}</details>
  <details><summary>${icon('Headphones')} Listen to the lesson</summary>${c.levels.map(l=>`<div class="miniword">${listen(l.title+'. '+l.example)}${esc(l.title)}</div>`).join('')}</details></div>
 </section>`;
}

const measuringWords=[
 ['Length','The distance from one end to the other.','The ribbon has a length of 7 inches.'],
 ['Inch','A small unit of length.','A quarter is about an inch across.'],
 ['Foot','A unit equal to 12 inches.','A 12-inch ruler is one foot long.'],
 ['Yard','A unit equal to 3 feet.','Three one-foot rulers make a yard.'],
 ['Ruler','A tool with marks that measure length.','Line up the pencil with the zero mark.'],
 ['Longer','Having more length.','A 9-inch strip is longer than a 5-inch strip.'],
 ['Shorter','Having less length.','A crayon is usually shorter than a baseball bat.'],
 ['Difference','How much two amounts are apart.','The difference between 9 and 5 inches is 4 inches.'],
 ['Unit','A size used to measure something.','An inch is a unit of length.'],
 ['Compare','Look at how two lengths are alike or different.','Compare two ribbons by lining up their ends.'],
 ['Height','How tall something is.','The shelf has a height of 4 feet.'],
 ['Measure','Find the size of something using equal units.','Measure your book from one edge to the other.']
];
const examples=['The hands on the clock point to 2 and 12 at two o’clock.','A digital clock can show 3:15.','At 4:00 the short hand points to 4.','At 4:30 the long hand points to 6.','From 1:10 to 1:25, 15 minutes pass.','School starts at 8:00 a.m.','Dinner is at 6:00 p.m.','Five pennies make 5¢.','Two nickels make 10¢.','Ten dimes make $1.','Four quarters make $1.','Pay 50¢ for a 40¢ apple and get 10¢ back.'];
const words=[ROUNDING_DATA.words,measuringWords,TIME_MONEY_DATA.wordBank.map(([w,m],i)=>[w,m,examples[i]])];
function wordList(n){return n?words[n-1]:words.flat()}
function findWords(){return wordList(state.filters.words).filter(w=>w[0].toLowerCase().includes(state.search.toLowerCase().trim())).sort((a,b)=>a[0].localeCompare(b[0]))}
function wordGrid(){
 const list=findWords();
 return list.length?list.map(w=>`<article class="wordEntry"><div><h3>${esc(w[0])}</h3>${listen(w.join('. '),'Listen to '+w[0])}</div>
  <strong>${esc(w[1])}</strong><p>${esc(w[2])}</p></article>`).join(''):'<p class="empty">No matching words. <button class="plain" data-cmd="clear">Show all words</button></p>';
}
function bank(){
 const list=findWords(),w=list[state.card];
 const head=heading('Word bank','Hear a word, read an example and try it yourself.',`<button class="primary" data-cmd="flash" ${!list.length?'disabled':''}>${icon('BookMarked')}${w?'All words':'Flashcards'}</button>`);
 if(w)return head+`<div class="practice"><div class="cardcounter">Word ${state.card+1} of ${list.length}</div>
   <button class="flip" data-cmd="flip"><h2>${esc(w[0])}</h2>${state.reveal?`<b>${esc(w[1])}</b><p>${esc(w[2])}</p>`:'<p>Tap to see the meaning</p>'}</button>
   <div class="bottom"><button data-cmd="prevword" class="secondary compact" ${state.card?'':'disabled'}>Back</button>
   ${listen(state.reveal?w.join('. '):w[0])}<button class="primary compact" data-cmd="nextword">${state.card===list.length-1?'Finish':'Next word'}</button></div></div>`;
 return head+`<div class="bankFilter"><label>${icon('Search',19)}<input id="find" type="search" placeholder="Find a word" aria-label="Find a word" value="${esc(state.search)}"></label>${filters(['All',...names],state.filters.words,'words','words')}</div><div class="entryGrid">${wordGrid()}</div>`;
}
function resources(page){
 const film=page==='videos',quiz=page==='quizzes',f=state.filters[page];
 const title=film?'Video lessons':quiz?'Math Quiz Trail':'IXL practice';
 const intro=quiz?winter(true):`<h1>${title}</h1>`;
 return `<section class="resource-page">${crumbs([['Home','./'],[title]])}${intro}
 ${filters(['All chapters',...names],f,page,'resource-tabs')}
 ${chapters.filter(c=>!f||f===c.number).map(c=>`<section class="resource-section"><div class="resource-heading"><h2><a href="${c.href}">${esc(c.title)}</a></h2>
 <span>Chapter ${c.number} · ${c.date}</span></div><div class="${film?'video-grid':quiz?'level-grid':'ix-list'}">
 ${c.levels.map(l=>{
   if(quiz)return levelRow(c,l,true);
   const style='--tone:'+tones[l.i%8];
   if(film)return `<a class="video-tile" href="${lessonURL(c,l)}"><div class="video-art" style="${style}"><span>${short(l.i+1)}</span>${icon(c.k===0?'Calculator':c.k===1?'Ruler':l.i<6?'Clock3':'Coins',44)}</div>
    <div><h3>${esc(l.title)}</h3><p>${esc(l.subtitle)}</p><div class="tile-stats"><span>${icon('Play',14)}28 sec</span><span>${icon('BookOpen',15)}${l.all.length} Qs</span><b>IXL</b></div></div></a>`;
   const n=c.store.ixl[l.id];
   return `<a class="ix-row" style="${style}" href="${lessonURL(c,l,'ixl')}"><span class="level-square">${l.i+1}</span><span><b>${esc(l.title)}</b><small>${esc(l.links.map(x=>x.title).join(' · '))}</small></span><span class="ix-flag">${Number.isInteger(n)?n+' / 100':'Open IXL'}</span></a>`;
 }).join('')}</div></section>`).join('')}</section>`;
}
function progress(){
 const f=state.filters.progress,list=f?[chapters[f-1]]:chapters;
 const sum=fn=>list.reduce((s,c)=>s+fn(c),0);
 return heading('My progress','See your stars and pick up where you left off.',`<button class="secondary compact" data-cmd="print">${icon('Printer',17)}Print report</button>`)+
 `<div class="numbers"><div>${star}<strong>${sum(c=>score(c,c.all))}</strong>Stars earned</div><div>${icon('Layers')}<strong>${sum(c=>completed(c,c.levels))}/${sum(c=>c.levels.length)}</strong>Levels complete</div>
 <div>${icon('Pencil')}<strong>${sum(c=>completed(c,c.homework))}/${list.length*4}</strong>Homework sets</div></div>
 ${filters(['All chapters',...names],f,'progress','progressTabs')}
 ${list.map(c=>{
   const wrong=c.all.filter(q=>c.store.answers[q.id]&&!solved(c,q));
   const retry=q=>{const l=[...c.levels,...c.homework].find(l=>l.all.includes(q)),tab=l.quiz?.includes(q)?'quiz':'practice';return lessonURL(c,l,tab,(l.qs||l[tab]).indexOf(q))};
   const rows=(levels,hw)=>levels.map(l=>`<div class="progress-item"><a href="${lessonURL(c,l)}">${done(c,l)?icon('CircleCheck',17):short(l.i+1)} ${esc(l.title)}</a>
    <div>${hw?`<a href="${lessonURL(c,l)}">${score(c,l.qs)}/${l.qs.length} solved</a>`:`<a href="${lessonURL(c,l,'practice')}">Practice ${score(c,l.practice)}/${l.practice.length}</a>
    <a href="${lessonURL(c,l,'quiz')}">Quiz ${score(c,l.quiz)}/${l.quiz.length}</a><a href="${lessonURL(c,l,'ixl')}">IXL ${c.store.ixl[l.id]??'–'}</a>`}</div></div>`).join('');
   return `<article class="log"><div class="sheetRow"><div class="art scenes c${c.number}"><div></div></div>
   <div><a href="${c.href}"><h3>${esc(c.title)}</h3></a><div class="progressline">${bar(score(c,c.all),c.all.length)}${score(c,c.all)} / ${c.all.length} solved</div></div>
   <a class="primary compact" href="${resume(c,c.levels)}">${c.levels.every(l=>done(c,l))?'Review':'Continue'}</a></div>
   <details ${f?'open':''}><summary>Classwork and quizzes · ${completed(c,c.levels)} of ${c.levels.length} levels complete</summary>${rows(c.levels,false)}</details>
   <details><summary>Homework · ${score(c,c.homework.flatMap(g=>g.qs))} of 24 solved</summary>${rows(c.homework,true)}</details>
   ${wrong.length?`<details><summary>Try again · ${wrong.length} to review</summary><div class="todo">${wrong.map(q=>`<a href="${retry(q)}"><div>${esc(questionText(q))}<p>Last answer · ${esc(c.store.answers[q.id].answer)}</p></div><span>Try again</span></a>`).join('')}</div></details>`:''}
   <details><summary>IXL SmartScores</summary><form data-scores="${c.k}"><div class="scorefields">${c.levels.map(l=>scoreInput(c,l)).join('')}</div>
   <button class="primary compact">Save SmartScores</button></form></details>
   <div class="shareBtns"><button class="secondary compact" data-copy="${c.k}">${icon('Copy',16)} Copy teacher report</button>
   <button class="plain" data-export="${c.k}">${icon('FileDown',17)} Export work</button>
   <button class="plain" data-import="${c.k}">${icon('FileUp',17)} Import work</button><input type="file" hidden id="file${c.k}" data-upload="${c.k}" accept=".json,application/json">
   ${c.k===0?`<a class="plain" href="${reportLink(c)}" target="_blank" rel="noreferrer">Preview report</a>`:''}</div></article>`;
 }).join('')}
 <div class="savednote">Progress stays in this browser. Export each chapter before changing devices. A teacher link shares a snapshot of scores and question IDs. Share it privately.</div>`;
}

const state={filters:{chapters:0,levels:0,words:0,progress:0,videos:0,ixl:0,quizzes:0},search:'',card:-1,reveal:false,current:null,lab:'rounding'};
function render(reset=true){
 stopReading();state.current=null;bench.drag=null;
 const [hash,arg]=location.hash.slice(1).split('/');
 const params=new URLSearchParams(location.search);
 const c=chapters.find(c=>location.pathname.endsWith('/'+c.href));
 const legacy=hash.match(/^chapter-([123])$/);
 let page=hash||'home',html='';
 if(c){
   const index=params.get('level'),id=params.get('group');
   const l=/^[0-3]$/.test(id)?c.homework[Number(id)]:c.levels.find(l=>String(c.k===0?l.id:l.i)===index);
   const request=params.get('tab'),q=params.has('q')?Number(params.get('q')):undefined;
   page='chapters';
   if(l){
    const tab=['learn','practice','ixl',...l.home?[]:['quiz']].includes(request)?request:l.home||!c.k?'practice':'learn';
    state.lab=labName(c,activeLevel(c,l).i);
    html=levelPage(c,l,tab,q);
   }else if(['progress','words','quizhub'].includes(params.get('page'))){
     page=params.get('page')==='quizhub'?'quizzes':params.get('page');
     if(reset)state.filters[page]=c.number;
   }else html=chapter(c,params.get('page')==='homework');
 }else if(legacy)page='chapters';
 if(!html){
   if(reset&&['progress','words','quizzes','videos','ixl'].includes(page))state.filters[page]=[1,2,3].includes(Number(arg))?Number(arg):0;
   if(page==='library'){
    state.lab=['rounding','measurement','clock','coins'].includes(arg)?arg:'rounding';html=library();
   }else if(page==='words')html=bank();
   else if(page==='chapters')html=trail(false);
   else if(page==='progress')html=progress();
   else if(['videos','ixl','quizzes'].includes(page))html=resources(page);
   else {page='home';html=hero()+winter()+trail(true)}
 }
 $('.nav').innerHTML=header(['quizzes','videos','ixl'].includes(page)?'chapters':page);
 $('main').innerHTML=html;
 $('main').dataset.page=page;
 document.title=($('main h1')?.textContent?.replace('Hi, Vishu!','Vishu’s Math Grove')||'Vishu’s Math Grove')+' | Suchi-ed';
 if(reset){
   $('main').focus({preventScroll:true});window.scrollTo(0,0);
   if(legacy)$('#chapter-'+legacy[1])?.scrollIntoView();
 }
 const list=$('.levels-panel'),item=list?.querySelector('[aria-current]');
 if(item)list.scrollTop=Math.max(0,item.offsetTop-list.clientHeight/2);
 const video=$('video');
 if(video){
  const {c,l}=state.current,steps=GUIDES[c.k][activeLevel(c,l).i].slice(1);
  video.addEventListener('play',stopReading);
  video.addEventListener('timeupdate',()=>{
    const n=Math.min(3,Math.floor(video.currentTime/7));$('.spoken-step b').textContent=n+1;$('.spoken-step p').textContent=steps[n];
  });
  video.addEventListener('error',()=>{const box=video.closest('.clip-card');if(box){box.querySelector('details').open=true;video.hidden=true;box.querySelector('.video-caption').textContent='Follow the steps or listen below.'}});
 }
}
function navigate(){
 reloadBooks();state.filters.levels=0;state.filters.chapters=0;
 state.card=-1;state.reveal=false;state.search='';bench.feedback='';
 $('#notice').hidden=true;render();
}
function profile(open){
 $('.popover').hidden=!open;
 $('.portrait').setAttribute('aria-expanded',String(open));
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]');
 if(!e.target.closest('.profile'))profile(false);
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&!link.target&&link.origin===location.origin&&!link.download){
   const name=link.pathname.split('/').at(-1);
   if(['','index.html','chapter1.html','chapter2.html','chapter3.html'].includes(name)){
    e.preventDefault();
    if(link.href!==location.href)history.pushState(null,'',link.href);
    navigate();return;
   }
 }
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if(d.filter){
   state.filters[d.filter]=Number(d.choice);
   if(d.filter==='words'){state.card=-1;state.reveal=false}
   render(false);$('[data-filter="'+d.filter+'"][data-choice="'+d.choice+'"]')?.focus({preventScroll:true});return;
 }
 if(d.tool)return drawTool(d.tool);
 if(d.say)return speak(btn);
 if(d.rate){rate(Number(d.rate));$$('[data-rate]').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));return}
 if('choiceValue' in d){updateChoice(d.choiceValue);return}
 if('copy' in d)return void copySummary(chapters[d.copy]);
 if('export' in d)return backup(chapters[d.export]);
 if('import' in d)return $('#file'+d.import).click();
 switch(d.cmd){
  case 'level-menu':btn.setAttribute('aria-expanded',String($('.level-side').classList.toggle('open')));break;
  case 'profile':profile($('.popover').hidden);break;
  case 'worked':$('#worked').scrollIntoView({block:'start'});break;
  case 'print':{
    const closed=$$('.log details:not([open])');closed.forEach(el=>el.open=true);window.print();closed.forEach(el=>el.open=false);break;
  }
  case 'hint':{
    const hide=!$('.hintbox').hidden;$('.hintbox').hidden=hide;btn.setAttribute('aria-expanded',String(!hide));btn.innerHTML=icon('Lightbulb',18)+(hide?' Show hint':' Hide hint');
    if(!hide)$('.hintbox').scrollIntoView({block:'nearest'});break;
  }
  case 'clear':state.search='';state.filters.words=0;render(false);break;
  case 'flash':state.card=state.card<0?0:-1;state.reveal=false;render(false);break;
  case 'flip':state.reveal=!state.reveal;render(false);$('.flip').focus({preventScroll:true});break;
  case 'prevword':case 'nextword':state.reveal=false;state.card+=d.cmd==='prevword'?-1:1;if(state.card>=findWords().length)state.card=-1;render(false);break;
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='typedAnswer')updateChoice(el.value);
 if(el.id==='find'){
  state.search=el.value;$('.entryGrid').innerHTML=wordGrid();$('[data-cmd="flash"]').disabled=!findWords().length;
 }
 if(el.id==='slider'){
  bench.n=Number(el.value);bench.feedback='';
  const t=document.createElement('template');t.innerHTML=tool('rounding');
  for(const sel of ['#ruler-model','#number','#ends','.labnote'])$(sel).innerHTML=t.content.querySelector(sel).innerHTML;
 }
});
document.addEventListener('change',e=>{if(e.target.dataset.upload)void restore(chapters[e.target.dataset.upload],e.target.files[0])});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='answerForm')checkAnswer();else if(e.target.dataset.scores)saveScores(e.target)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('.popover').hidden){profile(false);$('.portrait').focus()}});
window.addEventListener('popstate',navigate);
window.addEventListener('storage',e=>{
 if(chapters.some(c=>c.key===e.key)){
   reloadBooks();
   if(!state.current&&!$('form:focus-within'))render(false);
   else $('.stars').innerHTML=star+totalStars();
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)navigate()});
render();
