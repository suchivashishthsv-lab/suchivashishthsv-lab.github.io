(()=>{"use strict";
const LESSON="Main Idea & Supporting Details";
const PASSAGES=[
{id:"garden",icon:"🌱",tag:"Mission 1",level:"Warm-up",title:"A Garden That Gives Back",category:"Community",paragraphs:[
"Every Thursday, a group of fifth graders meets behind their school. They plant tomatoes, pull weeds, and water vegetable beds. At first, they simply wanted to learn how plants grow. Soon, they discovered their garden could help the whole community.",
"When the vegetables are ready, the children collect them in baskets and deliver them to a nearby food pantry. Families can take home fresh produce without paying for it. The students also turn fallen leaves and vegetable scraps into compost to make the soil healthier.",
"The garden has become more than an outdoor classroom. Students learn teamwork and responsibility while helping families and reducing waste. The project shows how a small school activity can make a meaningful difference."
],questions:[
{q:"What is the MAIN IDEA of the entire passage?",o:["Vegetables grow better in spring.","A school garden helps students learn and support their community.","Compost is the most important part of gardening.","Students meet every Thursday."],a:1,why:"The whole passage explains the many ways the garden helps students and other people."},
{q:"Which detail BEST supports the main idea?",o:["The students use baskets.","The garden is behind the school.","Students donate fresh vegetables to families in need.","The group meets on Thursdays."],a:2,why:"Donating vegetables directly supports the idea of helping the community."},
{q:"Which sentence is a minor detail rather than the main idea?",o:["The project helps both students and families.","Students meet on Thursdays.","A school garden makes a positive difference.","The club connects learning with service."],a:1,why:"The meeting day tells one small fact, not what the whole passage is mostly about."},
{q:"What is the main idea of Paragraph 2?",o:["The students give vegetables to people and improve garden soil.","Students should never use baskets.","Watering is the only task in a garden.","The plants grow without any care."],a:0,why:"Paragraph 2 focuses on the club's ways of helping families and maintaining healthy soil."}
]},
{id:"octopus",icon:"🐙",tag:"Mission 2",level:"Detective",title:"The Ocean’s Clever Escape Artist",category:"Science",paragraphs:[
"An octopus may look unusual, but it is also one of the ocean's most resourceful animals. Its soft body lets it squeeze through narrow openings, and its eight arms help it explore rocks and coral reefs for food.",
"When a predator approaches, an octopus has several ways to escape. Some release a dark cloud of ink that makes it difficult for predators to see. Others quickly change their skin color and texture to blend into the surroundings. An octopus can also swim away by pushing water out of its body.",
"Scientists have observed octopuses opening containers and solving simple puzzles. Their ability to adapt, hide, and explore shows that these sea creatures use many remarkable skills to survive."
],questions:[
{q:"Which statement best expresses the MAIN IDEA?",o:["Octopuses live only in coral reefs.","Octopuses can open some containers.","Octopuses use impressive physical and problem-solving abilities to survive.","Octopuses always swim away from danger."],a:2,why:"The passage describes several different adaptations and smart behaviors, not just one ability."},
{q:"Which detail supports the idea that octopuses are resourceful?",o:["They can change skin color to hide.","Their bodies are soft.","Some rocks have narrow openings.","The ocean contains coral reefs."],a:0,why:"Camouflage is a clear example of a survival strategy."},
{q:"Why does the author mention ink and camouflage?",o:["To describe what octopuses eat.","To give examples of how octopuses avoid danger.","To explain why water is dark.","To compare octopuses with fish."],a:1,why:"Both are supporting examples of the main point about survival skills."},
{q:"Which would be the BEST heading for the passage?",o:["Eight Arms and a Reef","Ocean Animals and Their Colors","Why All Animals Use Ink","Smart Survival Skills of the Octopus"],a:3,why:"That title describes the entire passage's central message."}
]},
{id:"library",icon:"📚",tag:"Mission 3",level:"Challenge",title:"The Library on Wheels",category:"Community",paragraphs:[
"In many towns, some families live far from a public library. Traveling to borrow books can be difficult, especially for children who cannot easily find transportation. One town decided to solve the problem by creating a mobile library.",
"The mobile library is a colorful bus filled with shelves of books, tablets, and reading games. Each week, it visits parks, neighborhoods, and community centers. Children can borrow books, ask a librarian for recommendations, and attend short read-aloud sessions.",
"The service has encouraged more children to read regularly. Parents appreciate having free learning resources nearby. Even though a bus cannot carry as many books as a permanent building, it brings the joy of reading to people who might otherwise miss out."
],questions:[
{q:"What is the passage MAINLY about?",o:["Buses should be brightly painted.","Mobile libraries bring reading resources to communities with limited access.","Tablets are better than books.","The permanent library is always closed."],a:1,why:"Every paragraph explains the need for, activities of, and benefits of a mobile library."},
{q:"Which is the STRONGEST supporting detail?",o:["The bus has a colorful design.","Some libraries are large buildings.","The bus brings books to neighborhoods each week.","Parks sometimes have benches."],a:2,why:"The weekly visits show exactly how the mobile library improves access."},
{q:"What can readers infer about the town's goal?",o:["It wants to make reading easier for more children.","It wants families to stop using libraries.","It wants to replace every classroom.","It wants to reduce the number of books."],a:0,why:"The program was created because some families struggled to reach a library."},
{q:"Which statement is too narrow to be the whole passage's main idea?",o:["A library bus helps families borrow books.","Mobile learning services can reach more readers.","A mobile library includes reading games.","Communities can increase access to books."],a:2,why:"Reading games are just one small detail about the service."}
]}];
const WORDS=[
{word:"Thrive",type:"verb",syl:"thrive",meaning:"To grow, develop, or do very well.",example:"The vegetable plants thrive when students water them regularly.",syn:"flourish",source:"Garden",icon:"🌿",o:["Grow well","Become invisible","Stop moving","Change color"],a:0,q:"The new plants began to thrive in the sunny garden. What does thrive mean?"},
{word:"Compost",type:"noun",syl:"com·post",meaning:"Decayed food and plant material added to soil to help plants grow.",example:"Green Sprouts makes compost from vegetable scraps and fallen leaves.",syn:"organic fertilizer",source:"Garden",icon:"🍂",o:["An insect that eats plants","A small gardening tool","Decayed plant and food material used to enrich soil","A kind of plastic"],a:2,q:"The students added compost to their garden. What is compost?"},
{word:"Responsibility",type:"noun",syl:"re·spon·si·bil·i·ty",meaning:"A duty or task that you are expected to take care of.",example:"Watering the seedlings was Maya’s weekly responsibility.",syn:"duty",source:"Garden",icon:"🧤",o:["A surprise gift","A task someone is expected to do","A dangerous animal","A difficult question"],a:1,q:"Cleaning the garden tools is Ravi's responsibility. What does responsibility mean?"},
{word:"Contribute",type:"verb",syl:"con·trib·ute",meaning:"To give something or help in a way that adds to a shared effort.",example:"Each club member can contribute by planting, watering, or collecting produce.",syn:"help",source:"Garden",icon:"🤝",o:["Forget an important detail","Take everything away","Wait without helping","Add effort or something useful to a group goal"],a:3,q:"Every student can contribute to the eco-club project. What does contribute mean?"},
{word:"Resourceful",type:"adjective",syl:"re·source·ful",meaning:"Good at finding clever ways to solve problems with what is available.",example:"The resourceful octopus escaped by squeezing between two rocks.",syn:"inventive",source:"Octopus",icon:"🧠",o:["Always sleepy","Unwilling to change","Clever at solving problems","Very noisy"],a:2,q:"The resourceful octopus found another way to escape. Resourceful means..."},
{word:"Camouflage",type:"noun or verb",syl:"cam·ou·flage",meaning:"A disguise or coloring that helps something blend into its surroundings.",example:"The octopus uses camouflage to hide against colorful rocks.",syn:"concealment",source:"Octopus",icon:"🫥",o:["To move faster","To blend in and avoid being noticed","To make the water colder","To find books"],a:1,q:"An octopus uses camouflage near the reef. Why?"},
{word:"Predator",type:"noun",syl:"pred·a·tor",meaning:"An animal that hunts and eats other animals.",example:"The octopus released ink to escape a hungry predator.",syn:"hunter",source:"Octopus",icon:"🦈",o:["An animal that hunts other animals for food","A plant that makes oxygen","A book on ocean animals","A kind of reef"],a:0,q:"A shark can be a predator. What is a predator?"},
{word:"Adapt",type:"verb",syl:"a·dapt",meaning:"To change or adjust in order to deal with a new situation.",example:"Octopuses adapt to danger by hiding or swimming away quickly.",syn:"adjust",source:"Octopus",icon:"🔄",o:["Refuse to move","Sleep every afternoon","Forget how to survive","Change to fit new conditions"],a:3,q:"Animals adapt when their environment changes. What does adapt mean?"},
{word:"Accessible",type:"adjective",syl:"ac·ces·si·ble",meaning:"Easy for people to reach, get, enter, or use.",example:"The library bus makes books accessible to families who live far away.",syn:"available",source:"Library",icon:"🚌",o:["More expensive","Harder to borrow","Easier to reach and use","Only for adults"],a:2,q:"The mobile library makes books accessible to more children. This means books are..."},
{word:"Recommend",type:"verb",syl:"rec·om·mend",meaning:"To suggest something because you think it is a good choice.",example:"The librarian can recommend a mystery book based on your interests.",syn:"suggest",source:"Library",icon:"💬",o:["Suggest a good option","Hide it from the reader","Write it incorrectly","Throw it away"],a:0,q:"A librarian may recommend a novel to a reader. What does recommend mean?"},
{word:"Encourage",type:"verb",syl:"en·cour·age",meaning:"To give someone confidence, support, or a reason to try something.",example:"Fun reading games encourage children to visit the library.",syn:"motivate",source:"Library",icon:"🌟",o:["Demand silence","Give motivation or support","Stop someone from trying","Make a rule confusing"],a:1,q:"The club wants to encourage students to read more often. Encourage means..."},
{word:"Meaningful",type:"adjective",syl:"mean·ing·ful",meaning:"Important, valuable, or full of purpose.",example:"Donating fresh vegetables can make a meaningful difference to a family.",syn:"significant",source:"Garden",icon:"❤️",o:["Very loud","Completely accidental","Difficult to remember","Important or valuable"],a:3,q:"The students made a meaningful contribution to the community. Meaningful means..."}
];
const WRITING=[
{id:"w1",title:"Explain with evidence",prompt:"What is the main idea of “A Garden That Gives Back”? Explain it in your own words and use TWO details from the passage.",min:30,starter:"The passage is mainly about... One supporting detail is... Another detail is... This proves..."},
{id:"w2",title:"Compare the central ideas",prompt:"How is the main idea of “The Ocean’s Clever Escape Artist” different from the main idea of “The Library on Wheels”? Include one detail from EACH passage.",min:40,starter:"The octopus passage focuses on... For example... In contrast, the library passage is about..."},
{id:"w3",title:"Become the author",prompt:"Write a 5–6 sentence informational paragraph about a school recycling club. Begin with a clear main-idea sentence and include at least THREE supporting details.",min:45,starter:"A recycling club helps... First... Another way... For example... Finally... This shows..."}
];

const VIDEOS={
main:{id:"hMh5dkDSPlw",title:"Main Idea and Supporting Details",duration:"1:58",prompt:"What is the big idea, and which facts help prove it?"},
details:{id:"fUiSuV8hQRk",title:"Finding Key Details",duration:"1:41",prompt:"What evidence supports your answer?"},
context:{id:"qyiCH2FOkxQ",title:"Context Clues: Word Detective",duration:"2:06",prompt:"Which nearby words helped you figure out a meaning?"},
conjunction:{id:"euEIOMJGY0w",title:"Conjunctions: And, But, Or, So",duration:"2:18",prompt:"What does each joining word tell the reader?"},
agreement:{id:"tySLFboxzyM",title:"Subject–Verb Agreement (Grade 5)",duration:"Quick grammar lesson",prompt:"Why does the verb change when the subject is singular?"},
sentence:{id:"II5tKIXEm2c",title:"Sentence Fragments and Run-ons",duration:"~1 min",prompt:"What makes a sentence express a complete thought?"},
paragraph:{id:"kw9GOUqSc5M",title:"Writing a Paragraph (Grades 3–5)",duration:"Short lesson",prompt:"How do a topic sentence and evidence work together?"}
};
const GRAMMAR=[
{title:"Conjunctions & Transitions",icon:"🔗",video:"conjunction",standard:"L.5.1",note:"A conjunction joins ideas. Use and to add, but to contrast, so to show a result, and because to explain a reason.",example:"The garden was small, but it supplied food for families.",questions:[
{q:"Choose the best word: The garden was dry, ___ students collected rainwater.",o:["but","so","or","although"],a:1,why:"So shows the result of a problem: the soil was dry, so students collected rainwater."},
{q:"Which sentence uses a contrast transition correctly?",o:["Both clubs help nature, but they do it in different ways.","The students planted, so they were planting.","While the octopus has eight arms because.","However the school blue."],a:0,why:"But compares two different ways of helping the environment."},
{q:"Complete: Students read the passage ___ they wanted to understand its main idea.",o:["although","or","because","yet"],a:2,why:"Because introduces a reason."},
{q:"Which sentence correctly joins two complete ideas?",o:["The children sorted paper, and they reused bottles.","Because the recycling bins.","The club helped, the garden grew.","The flowers, but the bees."],a:0,why:"And joins two complete clauses, and a comma is placed before it."}
]},
{title:"Subject–Verb Agreement & Tense",icon:"⏳",video:"agreement",standard:"L.5.1",note:"Singular subjects usually take a verb ending in -s in the simple present; plural subjects usually use the base form. Keep verb tense consistent unless time changes.",example:"The student reads. The students read. Yesterday, the student read.",questions:[
{q:"Choose the correct sentence.",o:["The students grows vegetables.","The students grow vegetables.","The student grow vegetables.","The student growing vegetables."],a:1,why:"Students is plural, so use grow."},
{q:"Choose the correct verb: Every Friday, the librarian ___ the mobile bus.",o:["drive","drives","driving","drove tomorrow"],a:1,why:"Librarian is singular, so use drives for a regular habit."},
{q:"Fix the unnecessary tense shift: Yesterday, Maya watered the plants and ___ the weeds.",o:["pulls","pull","pulled","will pull"],a:2,why:"Watered and pulled are both past tense."},
{q:"Which sentence correctly changes time?",o:["Yesterday we planted seeds, and tomorrow we will water them.","Yesterday we plant seeds, tomorrow we water them.","Yesterday we planted and waters them.","We will planted seeds tomorrow."],a:0,why:"Past and future are different times, so the tense change is appropriate."}
]},
{title:"Complete Sentences & Punctuation",icon:"✍️",video:"sentence",standard:"L.5.2",note:"A complete sentence has a subject and a predicate and expresses a complete idea. Avoid fragments and run-ons. Use commas after introductory phrases and between items in a series.",example:"After the lesson, Triambak wrote a clear answer with two supporting details.",questions:[
{q:"Which is a complete sentence?",o:["Because the bus visited our park.","The clever octopus escaped from a predator.","After the reading lesson.","With its eight long arms."],a:1,why:"It has a subject (octopus), a verb (escaped), and a complete thought."},
{q:"Choose the best correction: 'The students sorted paper they collected bottles.'",o:["The students sorted paper, and they collected bottles.","The students, sorted paper they collected bottles.","The students sorted paper they, collected bottles.","The students sorted, paper collected bottles."],a:0,why:"The comma plus and correctly joins the two independent clauses."},
{q:"Which sentence correctly uses an introductory comma?",o:["After the class students shared their answers.","After the class, students shared their answers.","After, the class students shared their answers.","After the class students, shared their answers."],a:1,why:"The comma separates the introductory phrase from the main clause."},
{q:"Which list uses commas correctly?",o:["We packed pencils notebooks and markers.","We packed, pencils notebooks, and markers.","We packed pencils, notebooks, and markers.","We packed pencils, notebooks and, markers."],a:2,why:"Commas separate each item in a series."}
]}
];
function videoHTML(ref){
 const v=VIDEOS[ref];if(!v)return "";
 return '<section class="video-mini" aria-label="Short YouTube video"><div class="video-graphic">🎬</div><div class="video-info"><small>SHORT YOUTUBE LESSON · '+escaped(v.duration)+'</small><strong>'+escaped(v.title)+'</strong><p>'+escaped(v.prompt)+'</p></div><div class="video-actions"><button class="video-play" type="button" data-video="'+v.id+'">▶ Play video</button><a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener noreferrer">Open YouTube ↗</a></div><div class="video-frame" id="player-'+v.id+'" hidden></div></section>';
}

const KEY="triambak-ela-main-idea-public-v1";
let state={answers:{},attempts:{},writing:{},writingDone:{},writingChecks:{}};
let screen=["learn","mission","report"].includes(location.hash.slice(1))?location.hash.slice(1):"home";let storageOk=true;let hintOpen={};let toastTimeout;
const main=document.getElementById("main");
const nav=document.getElementById("nav");
const escaped=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function importState(x){if(!x||typeof x!=="object")return null;const d={answers:{},attempts:{},writing:{},writingDone:{},writingChecks:{}};for(const [k,v] of Object.entries(x.answers||{})){if(/^(garden|octopus|library)-[0-3]$|^vocab-(?:[0-9]|1[01])$|^grammar-(?:[0-9]|1[01])$/.test(k)&&Number.isInteger(v)&&v>=0&&v<4)d.answers[k]=v}for(const [k,v]of Object.entries(x.attempts||{})){if(k in d.answers&&Number.isInteger(v)&&v>=0&&v<9999)d.attempts[k]=v}for(const [k,v] of Object.entries(x.writing||{})){if(/^w[1-3]$/.test(k)&&typeof v==="string")d.writing[k]=v.slice(0,8000)}for(const [k,v] of Object.entries(x.writingDone||{})){if(/^w[1-3]$/.test(k)&&typeof v==="boolean")d.writingDone[k]=v}for(const [k,v] of Object.entries(x.writingChecks||{})){if(/^w[1-3]$/.test(k)&&v&&typeof v==="object"&&Array.isArray(v.checks))d.writingChecks[k]={accepted:!!v.accepted,checks:v.checks.slice(0,6).map(x=>({ok:!!x.ok,label:String(x.label||"").slice(0,130),tip:String(x.tip||"").slice(0,200)}))}}return d}
try{const x=window.localStorage.getItem(KEY);if(x){const parsed=JSON.parse(x);state=importState(parsed)||state}}catch(e){storageOk=false}
function save(){try{window.localStorage.setItem(KEY,JSON.stringify(state));storageOk=true;const el=document.getElementById("save-status");if(el)el.textContent="✓ Saved on this device"}catch(e){storageOk=false;const el=document.getElementById("save-status");if(el)el.textContent="⚠ Save blocked: download a backup"}}
function score(){
 let reading=0,vocab=0,writing=0,grammar=0;
 for(const p of PASSAGES)p.questions.forEach((q,i)=>{if(state.answers[p.id+"-"+i]===q.a)reading++});
 WORDS.forEach((w,i)=>{if(state.answers["vocab-"+i]===w.a)vocab++});
 GRAMMAR.flatMap(g=>g.questions).forEach((q,i)=>{if(state.answers["grammar-"+i]===q.a)grammar++});
 WRITING.forEach(w=>{if(state.writingDone[w.id])writing++});
 const points=reading+vocab+grammar+writing;
 return {reading,vocab,grammar,writing,points,percent:Math.round(points/39*100)};
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove("show"),3300)}
const btn=(page,icon,title,note,meta="")=>'<button type="button" data-screen="'+page+'"><span class="trail-icon">'+icon+'</span><div><small>'+meta+'</small><h3>'+title+'</h3><p>'+note+'</p></div><span class="chevron">›</span></button>';
const pageTitle=(label,title,subtitle)=>'<div class="page-title"><span class="eyebrow">'+label+'</span><h1>'+title+'</h1><p>'+subtitle+'</p></div>';
function navHTML(s){
 const rows=[
 ["home","🏠","Learning Map",""],
 ["learn","💡","Chapter 1: Main Idea",""],
 ["mission","🕵️","Mission 1: All Passages",s.reading+"/12"],
 ["report","🏆","My Report Card",""]
 ];
 return '<div class="student"><div class="avatar">🦊</div><div><strong>Hey, Triambak!</strong><small>Grade 5 · Reading Explorer</small></div></div><p class="side-label">MY LEARNING ADVENTURE</p>'+
 rows.map(r=>'<button class="navbtn '+(r[0]===screen?"active":"")+'" type="button" data-screen="'+r[0]+'" '+(r[0]===screen?'aria-current="page"':'')+'><span>'+r[1]+'</span>'+r[2]+(r[3]?'<b>'+r[3]+'</b>':"")+'</button>').join("")+
 '<a class="navbtn" href="./novel-study/" style="text-decoration:none"><span>🎩</span> Chapter 2: Novel Study <b>NEW</b></a>'+
 '<a class="navbtn" href="./word-bank/" style="text-decoration:none"><span>📚</span> Chapter 3: Word Bank <b>NEW</b></a>'+
 '<div class="side-progress"><p><span>Chapter 1 Progress</span><strong>'+s.percent+'%</strong></p><div class="progress-track" role="progressbar" aria-label="Chapter progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+s.percent+'"><div style="width:'+s.percent+'%"></div></div><small>'+s.points+'/39 stars across Mission 1</small><div class="side-locked">📚 Chapter 3: Word Bank is open.<br><b>Future chapters remain locked.</b></div></div>';
}

const groveKeys={"reading":[1,2,0,2,1,2,1,1,2,1,1,2],"vocab":[1,0,2,0,1,1,0,1,1,1,1,0],"grammar":[0,1,2,0,1,0,1,0,2,0,1,0,2,1,3],"writing":["w1","w2","w3","hw1"],"context":[1,2,0,3,1,2,0,3,1,2,0,3,1,0,2]};
function readGroveState(key){try{return JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{return {}}}
function groveProgress(){
 const n=readGroveState("triambak-ela-novel-study-2026-12-18-v1"),w=readGroveState("triambak-ela-chapter-3-word-bank-v1"),c=readGroveState("triambak-ela-ch3-context-v1");
 const ncount=g=>groveKeys[g].filter((a,i)=>n.answers?.[g+"-"+i]===a).length;
 const nw=groveKeys.writing.filter(id=>n.done?.[id]===true).length;
 const wc=g=>Array.from({length:15},(_,i)=>w[g]?.[i]).filter(x=>x?.done===true&&x?.correct===true).length;
 const learned=Array.from({length:15},(_,i)=>w.learned?.[i]).filter(x=>x===true).length;
 const cc=groveKeys.context.filter((a,i)=>c.answers?.[i]===a).length+["w1","w2"].filter(id=>c.writingDone?.[id]===true).length;
 return {one:score().points,two:ncount("reading")+ncount("vocab")+ncount("grammar")+nw,three:wc("spelling")+wc("meaning"),context:cc,learned,hw:(n.done?.hw1===true?1:0)+["read","vocab","grammar"].filter(k=>n.homework?.[k]===true).length,spelling:wc("spelling"),meaning:wc("meaning")};
}
function groveBar(n,total){return '<div class="grove-progress-row"><div class="grove-track" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><i style="width:'+Math.round(n/total*100)+'%"></i></div><b>'+n+'/'+total+'</b></div>'}
function groveCard(o){
 const status=o.n===o.total?"Complete":o.n>0?"In progress":"Start";
 const tag=o.screen?'button type="button" data-screen="'+o.screen+'"':'a href="'+o.url+'"';
 const end=o.screen?'button':'a';
 return '<'+tag+' class="grove-card" data-grove-kind="'+o.kind+'" data-grove-done="'+(o.n===o.total)+'"><div class="grove-card-art art-'+o.art+'" aria-hidden="true"><span class="grove-art-fallback">'+o.icon+'</span></div><div class="grove-card-body"><div class="grove-card-meta"><span class="'+(o.kind==="homework"?"is-homework":"")+'">'+(o.kind==="homework"?"✎ Homework":"▤ Classwork")+'</span><span>'+o.date+'</span></div><h3>'+o.title+'</h3><p>'+o.desc+'</p>'+groveBar(o.n,o.total)+'<div class="grove-card-foot"><span class="grove-status '+(status==="Complete"?"done":"")+'">'+status+'</span><span>Open →</span></div></div></'+end+'>';
}
function groveCards(){
 const p=groveProgress();
 return [
 {screen:"learn",art:"main",icon:"🔎",kind:"classwork",date:"Chapter 1",title:"Main Idea & Supporting Details",desc:"Three reading passages, vocabulary, grammar and writing.",n:p.one,total:39},
 {url:"./novel-study/",art:"novel",icon:"🫖",kind:"classwork",date:"18 Dec · Ch 2",title:"A Mad Tea-Party",desc:"Novel study, read-aloud, comprehension and more.",n:p.two,total:43},
 {url:"./word-bank/#study",art:"words",icon:"📚",kind:"classwork",date:"21 Dec · Ch 3",title:"Word Bank & Spelling Lab",desc:"15 words to learn; spelling and meaning tests.",n:p.three,total:30},
 {url:"./word-bank/#context-clues",art:"words",icon:"🤖",kind:"classwork",date:"Ch 3 · Extension",title:"The Honking BookBot",desc:"A long mystery, 15 context-clue questions and 2 written answers.",n:p.context,total:17},
 {url:"./novel-study/#homework",art:"novel",icon:"✏️",kind:"homework",date:"18 Dec · Ch 2",title:"A Ridiculous Tea-Party",desc:"Write a funny dialogue, review vocabulary and try IXL.",n:p.hw,total:4}
 ];
}
function groveOverview(){
 const p=groveProgress();
 return '<section class="grove-overview"><h2>All chapter progress</h2><div class="grove-summary-grid">'+[
 ["Chapter 1","Main Idea",p.one,39,"#report"],["Chapter 2","Novel Study",p.two,43,"./novel-study/#progress"],["Chapter 3","Word Bank",p.three,30,"./word-bank/#report"],["Chapter 3","Context Clues",p.context,17,"./word-bank/#context-clues"]].map(x=>'<a class="grove-summary" href="'+x[4]+'"><small>'+x[0]+'</small><strong>'+x[1]+'</strong>'+groveBar(x[2],x[3])+'<span>View report →</span></a>').join("")+'</div></section>';
}
function homeHTML(){
 const p=groveProgress(),cards=groveCards(),next=cards.find(c=>c.title==="The Honking BookBot"&&c.n<c.total)||cards.find(c=>c.kind==="classwork"&&c.n<c.total)||cards[0];
 const start=next.screen?'<button type="button" data-screen="'+next.screen+'" class="grove-cta">▶ Continue learning</button>':'<a href="'+next.url+'" class="grove-cta">▶ Continue learning</a>';
 return '<section class="grove-home-hero"><div class="grove-hero-copy"><span class="grove-grade">Grade 5 · ELA</span><h1>Hi, Triambak!</h1><p>Ready for your next reading adventure?</p>'+start+'</div><div class="grove-hero-art" aria-hidden="true"><span>🦊📖</span></div></section>'+
 '<div class="grove-heading"><h2>My lessons</h2><div class="grove-filters" role="group" aria-label="Filter lessons">'+["All","Classwork","Homework","Unfinished"].map((x,i)=>'<button type="button" data-grove-filter="'+x.toLowerCase()+'" aria-pressed="'+(i===0)+'">'+x+'</button>').join("")+'</div></div>'+
 '<section class="grove-grid" aria-label="Lessons">'+cards.map(groveCard).join("")+'<p class="grove-empty" hidden>No lessons match this filter.</p></section>'+
 '<div class="grove-heading"><h2>Word practice</h2></div><div class="grove-word-grid"><a href="./word-bank/#study" class="grove-word-tile"><span>🌱</span><div><h3>Word Garden</h3><p>'+p.learned+' of 15 words learned</p>'+groveBar(p.learned,15)+'</div><b>→</b></a><a href="./word-bank/#spelling" class="grove-word-tile"><span>✍️</span><div><h3>Spelling challenge</h3><p>'+p.spelling+' of 15 correct</p>'+groveBar(p.spelling,15)+'</div><b>→</b></a><a href="./word-bank/#meaning" class="grove-word-tile"><span>💡</span><div><h3>Meaning challenge</h3><p>'+p.meaning+' of 15 correct</p>'+groveBar(p.meaning,15)+'</div><b>→</b></a></div>'+
 groveOverview()+'<section class="grove-save-note"><b>💾 Your work is saved on this device.</b><p>Use the same browser to continue, or download a backup from the chapter report before switching devices.</p><button type="button" data-screen="report" class="ghost">My progress & backups →</button></section>';
}
function learnHTML(){return pageTitle("📘 CHAPTER 1 · MAIN IDEA","Main Idea & Supporting Details","Learn the skill, then complete all three passages and every question inside Mission 1.")+videoHTML("main")+'<section class="notes-hero"><div><span class="eyebrow">THE SECRET FORMULA</span><h2>MAIN IDEA <strong>+</strong> DETAILS</h2><p>The main idea is what the entire passage is mostly about. Supporting details are facts, examples, or reasons that explain and prove it.</p></div><div class="bubbles"><div class="big-bubble">💡<small>MAIN IDEA</small></div><span class="bubble b1">Clue 1</span><span class="bubble b2">Clue 2</span><span class="bubble b3">Clue 3</span></div></section><div class="notes-grid"><article class="note"><span>🎯</span><h3>Main Idea</h3><p>The overall message that explains the whole passage.</p><strong>Ask: What is this mostly about?</strong></article><article class="note"><span>🔍</span><h3>Supporting Details</h3><p>Important facts and examples that explain the big idea.</p><strong>Ask: How do I know?</strong></article><article class="note"><span>🚫</span><h3>Too Narrow?</h3><p>A tiny fact from one sentence is usually not the main idea.</p><strong>Ask: Does it fit the whole text?</strong></article></div><section class="model"><span class="eyebrow">✨ FULLY SOLVED EXAMPLE</span><p>“Bees help flowering plants grow. As bees move between flowers, they carry pollen. Many fruits and vegetables depend on this process. Without pollinators, some plants would produce fewer seeds and fruits.”</p><dl><div><dt>🎯 Main idea</dt><dd>Bees play an important role in helping plants reproduce.</dd></div><div><dt>🧩 Detail 1</dt><dd>Bees carry pollen between flowers.</dd></div><div><dt>🧩 Detail 2</dt><dd>Many fruits and vegetables depend on pollination.</dd></div></dl></section><section class="practice-intro"><h3>🕵️ The three-step detective trick</h3><ol><li><b>Read:</b> Notice what all the paragraphs have in common.</li><li><b>Say:</b> Explain the whole passage in one clear sentence.</li><li><b>Prove:</b> Find at least two details that support your sentence.</li></ol><button class="primary" data-screen="mission">I’m ready for Mission 1 →</button></section>'}
function questionHTML(q,id,index,count,eyebrow){const choice=state.answers[id];const answered=choice!==undefined;return '<article class="question"><div class="qtop"><span>'+eyebrow+' '+(index+1)+' OF '+count+'</span><span>'+(choice===q.a?"⭐ EARNED":"⭐ 1 STAR")+'</span></div><h3>'+escaped(q.q)+'</h3><div class="choices">'+q.o.map((o,j)=>'<button type="button" data-question="'+id+'" data-choice="'+j+'" class="choice '+(choice===j?(j===q.a?"good":"bad"):"")+'" aria-pressed="'+(choice===j)+'"><span class="letter">'+String.fromCharCode(65+j)+'</span><span>'+escaped(o)+'</span></button>').join("")+'</div>'+(answered?'<div class="feedback '+(choice===q.a?"success":"try")+'"><b>'+(choice===q.a?"🎉 Excellent detective work!":"💪 Not quite. You can try another answer!")+'</b><p>'+(choice===q.a?escaped(q.why):"Look for an answer that fits the entire passage. The right choice should include all the important details.")+'</p></div>':"")+'<button class="hint-button" data-hint="'+id+'">💡 '+(hintOpen[id]?"Hide hint":"Need a hint?")+'</button>'+(hintOpen[id]?'<div class="hint">Remember: the main idea is the big message. Try to eliminate answers that mention just one small fact.</div>':"")+'</article>'}
function passageHTML(p,index){
 const count=p.questions.filter((q,i)=>state.answers[p.id+"-"+i]===q.a).length;
 return '<section class="mission-passage" id="passage-'+p.id+'">'+
 '<div class="mission-passage-title"><span class="passage-icon">'+p.icon+'</span><div><small>MISSION 1 · PASSAGE '+String.fromCharCode(65+index)+' · '+p.category.toUpperCase()+'</small><h2>'+escaped(p.title)+'</h2><p>Read this passage, then answer the questions directly below it.</p></div><b>'+count+'/4 ⭐</b></div>'+
 '<article class="reading-card"><div class="reading-head"><div><small>📖 PASSAGE '+String.fromCharCode(65+index)+'</small><h3>'+escaped(p.title)+'</h3></div><button class="ghost" data-read="'+p.id+'">🔊 Read aloud</button></div>'+
 p.paragraphs.map((para,i)=>'<p class="paragraph"><b>'+(i+1)+'</b>'+escaped(para)+'</p>').join("")+
 '<div class="reading-tip">💡 Find one statement that covers the entire passage. Important details should support it.</div></article>'+
 '<div class="section-heading"><h3>🔎 Passage '+String.fromCharCode(65+index)+' Questions</h3><span>'+count+' of 4 correct</span></div>'+
 p.questions.map((q,i)=>questionHTML(q,p.id+"-"+i,i,4,"READING QUESTION")).join("")+
 '</section>';
}
function vocabHTML(){
 const s=score();
 return '<section class="mission-unit" id="mission-vocab"><div class="mission-unit-head"><span>🗝️</span><div><small>CHAPTER 1 · MISSION 1 · VOCABULARY</small><h2>Power Word Bank</h2><p>Learn the 12 Grade 5 words from all three passages, then answer each vocabulary question here.</p></div><b>'+s.vocab+'/12 ⭐</b></div>'+
 videoHTML("context")+'<div class="word-intro"><span class="icon">📚</span><div><strong>12 vocabulary words</strong><p>Garden 🌱 · Octopus 🐙 · Mobile Library 🚌</p></div><b>'+s.vocab+'/12 mastered</b></div>'+
 '<div class="words">'+WORDS.map((w,i)=>'<article class="wordcard"><div class="top"><span>'+w.icon+'</span><span class="label">'+w.source+'</span></div><h3>'+(i+1)+'. '+w.word+' <button class="speak" data-speak="'+i+'" aria-label="Listen to '+w.word+'">🔊</button></h3><div class="type">'+w.syl+' · '+w.type+'</div><p class="meaning">'+escaped(w.meaning)+'</p><div class="example"><strong>📖 Example</strong><br>'+escaped(w.example)+'</div><p class="synonym">🔄 Similar word: <strong>'+escaped(w.syn)+'</strong></p></article>').join("")+'</div>'+
 '<section class="practice-intro"><h3>🧠 How to remember new words</h3><p>Read the word, say its meaning aloud, and write your own sentence. You can listen to each word or hear all 12 together.</p><button class="ghost" data-read="allwords">🔊 Hear all words</button></section>'+
 '<div class="section-heading"><h3>🎮 Vocabulary Questions</h3><span>'+s.vocab+' of 12 correct</span></div>'+
 WORDS.map((w,i)=>questionHTML({q:w.q,o:w.o,a:w.a,why:w.word+": "+w.meaning},"vocab-"+i,i,12,"VOCAB QUESTION")).join("")+
 '</section>';
}
function writingHTML(ids){
 return WRITING.filter(w=>ids.includes(w.id)).map(w=>{
  const i=WRITING.indexOf(w),value=state.writing[w.id]||"",wc=value.trim()?value.trim().split(/\s+/).length:0;
  const feedback=state.writingChecks&&state.writingChecks[w.id];
  return '<article class="writingcard" id="writing-'+w.id+'"><div class="qtop"><span>✍️ WRITTEN QUESTION '+(i+1)+' · MISSION 1</span><span>'+(state.writingDone[w.id]?"✅ CHECKED":"⭐ 1 STAR")+'</span></div>'+
  '<h3>'+escaped(w.title)+'</h3><p class="prompt">'+escaped(w.prompt)+'</p><button class="hint-button" data-hint="'+w.id+'">💡 Sentence starters</button>'+
  (hintOpen[w.id]?'<div class="hint">'+escaped(w.starter)+'</div>':"")+
  '<label for="response-'+w.id+'">My written answer</label><textarea maxlength="8000" spellcheck="true" id="response-'+w.id+'" data-writing="'+w.id+'" placeholder="Explain your thinking in complete sentences...">'+escaped(value)+'</textarea>'+
  '<div class="writingfoot"><small id="count-'+w.id+'">'+wc+' words · Aim for '+w.min+'+</small><button data-submit="'+w.id+'">🔍 Check My Answer</button></div>'+
  (feedback?writingFeedbackHTML(feedback):state.writingDone[w.id]?'<div class="feedback success"><b>Earlier writing saved.</b> Use Check My Answer for the new detailed feedback.</div>':"")+
  '</article>';
 }).join("");
}
function missionHTML(){
 const s=score();
 const heading=pageTitle("📖 CHAPTER 1 · MISSION 1","The Main Idea Detective","One complete mission with all three passages, their multiple-choice questions, writing questions, and the 12-word vocabulary challenge.");
 const jump='<div class="mission-outline"><div><strong>🗺️ Mission 1 map</strong><p>Everything is inside this mission. Complete the activities in order or jump to a passage.</p></div><nav class="mission-jumps" aria-label="Jump to mission sections">'+
 '<button data-jump="passage-garden">🌱 Passage A</button><button data-jump="passage-octopus">🐙 Passage B</button><button data-jump="passage-library">📚 Passage C</button><button data-jump="mission-writing">✍️ Writing</button><button data-jump="mission-vocab">🗝️ Vocabulary</button><button data-jump="mission-grammar">✏️ Grammar</button></nav>'+
 '<div class="mission-progress">⭐ '+s.points+' / 39 stars · '+s.percent+'% of Chapter 1 complete</div></div>';
 return heading+jump+videoHTML("details")+
 passageHTML(PASSAGES[0],0)+
 '<section class="mission-writing-block"><div class="section-heading"><h3>✍️ Write about Passage A</h3><span>Question 1 of 3</span></div><p class="muted">The written response belongs to this passage. Answer it before moving on.</p>'+writingHTML(["w1"])+'</section>'+
 passageHTML(PASSAGES[1],1)+
 passageHTML(PASSAGES[2],2)+
 '<section class="mission-writing-block" id="mission-writing"><div class="mission-unit-head"><span>✍️</span><div><small>MISSION 1 · WRITTEN ANSWERS</small><h2>Compare, Explain & Create</h2><p>Use evidence from Passage B and Passage C, then apply the main-idea skill in your own paragraph.</p></div><b>'+s.writing+'/3 ⭐</b></div>'+videoHTML("paragraph")+writingHTML(["w2","w3"])+'</section>'+
 vocabHTML()+grammarHTML()+
 '<div class="mission-finish"><h2>🏆 Mission 1 completed?</h2><p>Check every passage question, written response, vocabulary question, and grammar question. Your progress saves automatically.</p><button class="primary" data-screen="report">See My Report Card →</button></div>';
}

function writingEvidenceCheck(id,raw){
 const norm=v=>String(v||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();
 const text=norm(raw),tokens=text.split(" ").filter(Boolean);
 const near=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,k=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++k>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++;}}return k+(a.length-i)+(b.length-j)<=1};
 const match=(lex,terms)=>terms.some(t=>t.includes(" ")?(" "+lex.text+" ").includes(" "+t+" "):lex.tokens.some(w=>w===t||(t.length>=4&&w.startsWith(t))||(t.length>=6&&near(w,t))));
 const lex={text,tokens},has=(...t)=>match(lex,t);
 const sentences=String(raw).split(/[.!?]+/).filter(p=>p.trim().split(/\s+/).length>=4).length,words=tokens.length;
 const rule=(label,ok,tip)=>({label,ok:!!ok,tip});let checks=[];
 if(id==="w1"){
  const examples=[
   has("donat","give","gave","share","provid","deliver")&&has("food","vegetable","produce","famil","pantry","people","needy"),
   has("compost","scrap","leaves","soil","enrich","decompos","fertiliz"),
   has("teamwork","team","responsib","learn","cooperat","work together"),
   has("water","weed","tomato","carrot","spinach","planting"),
   has("reduc","waste","environment")&&has("garden","compost","scrap")
  ].filter(Boolean).length;
  checks=[
   rule("Explains the garden’s main idea",has("garden","gardening","cultivat","vegetable","planting","grow")&&has("help","benefit","learn","teach","support","famil","community","people","food"),"Explain how the school garden helps others and teaches students."),
   rule("Includes one text-based detail",examples>=1,"Include an example such as donating vegetables or making compost."),
   rule("Includes a different second detail",examples>=2,"Add a second, different detail from Passage A."),
   rule("Explains the idea in complete sentences",words>=20&&sentences>=2,"Explain how the examples prove the main idea in at least two sentences.")
  ];
 }else if(id==="w2"){
  checks=[
   rule("Octopus main idea identified",has("octopus","octopi")&&has("surviv","escape","defend","protect","adapt","smart","clever","predator"),"Explain how the octopus uses special skills to survive."),
   rule("Octopus detail supplied",has("ink","camouflag","blend","hide","color","squeez","puzzle","container","arms"),"Include a detail about ink, camouflage, hiding, or problem-solving."),
   rule("Mobile library main idea identified",has("librar","bus","mobile")&&has("book","read","access","reach","borrow","resource","famil","children"),"Explain how the mobile library makes books easier to access."),
   rule("Library supporting detail supplied",has("park","neighborhood","visit","travel","bus","borrow","tablet","game","read aloud","free","librarian"),"Include a specific library-bus activity or service."),
   rule("Clear two-text explanation",words>=25&&sentences>=2,"Explain both main ideas in two or more connected sentences.")
  ];
 }else if(id==="w3"){
  const first={text:norm(String(raw).split(/[.!?]/)[0]),tokens:norm(String(raw).split(/[.!?]/)[0]).split(" ")};
  const topics=match(first,["recycl","eco club","club","environment","waste"])&&match(first,["help","protect","clean","reduc","improv","save","recycl"]);
  const examples=[
   has("sort","separat","bin","paper","plastic","cardboard"),
   has("reus","refill","bottle","bag","lunchbox"),
   has("collect","pick up","trash","litter","clean","waste"),
   has("poster","teach","educat","announc","inform","remind"),
   has("reduc","save","protect","landfill","planet","environment"),
   has("compost","organic","scrap")
  ].filter(Boolean).length;
  checks=[
   rule("Starts with a main idea about the recycling club",topics,"Begin with a topic sentence explaining how the club helps the environment."),
   rule("Provides three different supporting details",examples>=3,"Give three different actions: sorting recycling, using reusable containers, teaching classmates, or cleaning litter."),
   rule("Uses connected, complete sentences",words>=35&&sentences>=4,"Write at least four connected sentences, preferably the requested five or six.")
  ];
 }
 return {accepted:checks.every(c=>c.ok),checks};
}
function writingFeedbackHTML(f){
 if(!f)return "";
 return '<div class="writing-check '+(f.accepted?"is-ready":"needs-revision")+'"><h4>'+(f.accepted?"✅ Answer meets the practice checklist":"🔍 Answer saved. Review these suggestions")+'</h4><p>Feedback on the main idea and evidence. Not a teacher grade.</p><ul>'+
 f.checks.map(c=>'<li class="'+(c.ok?"check-pass":"check-review")+'"><b>'+(c.ok?"✓ ":"○ ")+escaped(c.label)+'</b>'+(c.ok?"":'<span>'+escaped(c.tip)+'</span>')+'</li>').join("")+
 '</ul><p class="spelling-note">📝 Spelling is reviewed separately. Minor spelling differences do not automatically reduce this meaning check. If your explanation is correct but worded differently, your teacher can approve it.</p></div>';
}
function grammarHTML(){
 const s=score();let num=0;
 return '<section id="mission-grammar" class="mission-unit grammar-corner"><div class="mission-unit-head"><span>✏️</span><div><small>CHAPTER 1 · MISSION 1 · GRADE 5 GRAMMAR</small><h2>Grammar Corner</h2><p>Three grammar topics, notes, short YouTube videos, and 12 interactive questions.</p></div><b>'+s.grammar+'/12 ⭐</b></div>'+
 GRAMMAR.map((g,i)=>'<article class="grammar-topic"><div class="grammar-title"><span>'+g.icon+'</span><div><small>TOPIC '+(i+1)+' · '+g.standard+'</small><h3>'+escaped(g.title)+'</h3></div></div><div class="grammar-notes"><strong>💡 Rule</strong><p>'+escaped(g.note)+'</p><strong>✅ Example</strong><p>'+escaped(g.example)+'</p></div>'+
 videoHTML(g.video)+'<div class="section-heading"><h3>✍️ Grammar Practice</h3><span>4 questions</span></div>'+g.questions.map((q,j)=>questionHTML(q,"grammar-"+(num++),j,4,"GRAMMAR QUESTION")).join("")+'</article>').join("")+'</section>';
}

function reportHTML(){
 const s=score();
 const next=s.reading<12?"Retry any reading questions you missed. All passages are inside Mission 1.":s.writing<3?"Finish your written responses within Mission 1.":s.vocab<12?"Review your 12 vocabulary words inside Mission 1.":s.grammar<12?"Finish Grammar Corner in Mission 1.":"Fantastic work! Ask your teacher to review your explanations before beginning the next chapter.";
 return groveOverview()+pageTitle("🏆 CHAPTER 1 · REPORT CARD","Look how far you have come!","All your questions are in Mission 1. Your saved results appear below.")+
 '<div class="report-hero"><span class="emoji">🏆</span><div><span class="eyebrow">CHAPTER 1 · MISSION 1</span><h2>Main Idea & Supporting Details</h2><p>'+s.points+'/39 stars earned</p></div><span class="percent">'+s.percent+'%</span></div>'+
 PASSAGES.map(p=>'<button class="report-row" data-jump="passage-'+p.id+'"><span>'+p.icon+' '+p.title+'</span><b>'+p.questions.filter((q,i)=>state.answers[p.id+"-"+i]===q.a).length+'/4 ⭐</b></button>').join("")+
 '<button class="report-row" data-jump="mission-writing"><span>✍️ Written Responses</span><b>'+s.writing+'/3 ⭐</b></button>'+
 '<button class="report-row" data-jump="mission-vocab"><span>🗝️ Word Bank & Vocabulary Quiz</span><b>'+s.vocab+'/12 ⭐</b></button>'+
 '<button class="report-row" data-jump="mission-grammar"><span>✏️ Grammar Corner</span><b>'+s.grammar+'/12 ⭐</b></button>'+
 '<section class="practice-intro"><h3>📌 What to do next</h3><p>'+next+'</p><button class="primary" data-screen="mission">Return to Mission 1 →</button></section>'+
 backupHTML()+
 '<div class="backup-actions no-print"><button data-print>🖨️ Print report</button><button data-reset>↻ Reset progress</button></div>';
}
function backupHTML(){return '<section class="backup-box"><h3>💾 Save and restore your progress</h3><p><b>Automatic saving:</b> Your answers and written work save in this browser as you work. Close the website and reopen it on the same device to continue.</p><p><b>Using a different device?</b> Download a progress backup and transfer the file privately. Open this same website on the other device and choose “Import progress.”</p><div class="backup-actions no-print"><button data-backup>⬇ Download progress backup</button><label class="backuplabel" for="import-file">⬆ Import progress<input id="import-file" type="file" accept=".json,application/json"></label></div><p class="privacy">🔐 Your backup contains your answers and writing. Keep it private. Progress does not automatically sync between different devices. Clearing browser data can erase the saved copy, so keep a backup.</p></section>'}
function render(){
 const s=score();
 document.body.dataset.groveScreen=screen;
 nav.innerHTML=navHTML(s);
 const all=groveProgress(); document.getElementById("header-stars").textContent=screen==="home"||screen==="report"?"⭐ "+(all.one+all.two+all.three+all.context)+"/129":"⭐ "+s.points+"/39";
 document.getElementById("save-status").textContent=storageOk?"✓ Saved on this device":"⚠ Saving blocked";
 main.innerHTML=(screen==="home"?homeHTML():screen==="learn"?learnHTML():screen==="mission"?missionHTML():reportHTML())+
 '<footer class="footer"><span>📚 Triambak’s ELA Explorer · Chapter 1: Main Idea</span><span>💾 Same-browser saving · No sign-in required</span></footer>';
}
function go(s,target){
 if(!["home","learn","mission","report"].includes(s))return;
 screen=s;history.replaceState(null,"",s==="home"?location.pathname+location.search:"#"+s);render();
 if(target){
   const section=document.getElementById(target);
   if(section)section.scrollIntoView({behavior:"smooth",block:"start"});
 }else window.scrollTo({top:0,behavior:"instant"});
}
function speak(text){if("speechSynthesis"in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=.88;u.lang="en-US";window.speechSynthesis.speak(u)}else toast("Audio reading isn't available in this browser.")}
function downloadBackup(){const payload={format:"triambak-ela-progress",version:1,createdAt:new Date().toISOString(),chapter:LESSON,progress:state};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="Triambak-ELA-progress-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500);toast("Progress backup downloaded. Keep it safe!")}
document.addEventListener("click",ev=>{const e=ev.target.closest("button");if(!e)return;if(e.dataset.screen){go(e.dataset.screen);return}if(e.dataset.jump){go("mission",e.dataset.jump);return}if(e.dataset.question){const id=e.dataset.question;state.answers[id]=Number(e.dataset.choice);state.attempts[id]=(state.attempts[id]||0)+1;save();render();return}if(e.dataset.hint){hintOpen[e.dataset.hint]=!hintOpen[e.dataset.hint];render();return}if(e.dataset.speak!==undefined){const word=WORDS[Number(e.dataset.speak)];if(word)speak(word.word);return}if(e.dataset.read){const p=PASSAGES.find(p=>p.id===e.dataset.read);speak(p?p.paragraphs.join(" "):WORDS.map(w=>w.word+". "+w.meaning).join(" "));return}if(e.dataset.video){
 const v=Object.values(VIDEOS).find(item=>item.id===e.dataset.video);
 const slot=document.getElementById("player-"+e.dataset.video);
 if(!v||!slot)return;
 const iframe=document.createElement("iframe");
 iframe.setAttribute("title",v.title);
 iframe.setAttribute("loading","lazy");
 iframe.setAttribute("allow","accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
 iframe.setAttribute("allowfullscreen","");
 iframe.src="https://www.youtube-nocookie.com/embed/"+v.id+"?rel=0&playsinline=1";
 slot.replaceChildren(iframe);slot.hidden=false;e.textContent="▶ Video loaded";
 return;
}
if(e.dataset.submit){
 const w=WRITING.find(item=>item.id===e.dataset.submit);if(!w)return;
 const result=writingEvidenceCheck(w.id,state.writing[w.id]||"");
 state.writingChecks[w.id]=result;state.writingDone[w.id]=result.accepted;save();render();
 const target=document.getElementById("writing-"+w.id);
 if(target)target.scrollIntoView({behavior:"smooth",block:"center"});
 toast(result.accepted?"🌟 Answer meets the practice checklist!":"📝 Answer saved. Review your feedback and revise.");
 return;
}
if(e.hasAttribute("data-backup")){downloadBackup();return}if(e.hasAttribute("data-print")){window.print();return}if(e.hasAttribute("data-reset")){if(window.confirm("Start this chapter again? This will clear the progress saved in this browser. Download a backup first if you want to keep it.")){state={answers:{},attempts:{},writing:{},writingDone:{},writingChecks:{}};save();go("home");toast("Your chapter has been reset.")}}});
document.addEventListener("input",ev=>{const el=ev.target;if(!el.matches("textarea[data-writing]"))return;const id=el.dataset.writing;state.writing[id]=el.value;state.writingDone[id]=false;delete state.writingChecks[id];save();const w=WRITING.find(w=>w.id===id);const words=el.value.trim()?el.value.trim().split(/\s+/).length:0;const counter=document.getElementById("count-"+id);if(counter&&w)counter.textContent=words+" words · Aim for "+w.min+"+"});
document.addEventListener("change",async ev=>{const input=ev.target;if(input.id!=="import-file"||!input.files?.length)return;const file=input.files[0];if(file.size>100000){toast("That backup is too large.");return}try{const parsed=JSON.parse(await file.text());if(parsed.format!=="triambak-ela-progress"||parsed.version!==1||!parsed.progress)throw new Error("Wrong file format");const replacement=importState(parsed.progress);if(!replacement)throw new Error("Wrong backup data");if(!window.confirm("Import this backup? It will replace the progress currently saved in this browser."))return;state=replacement;save();go("report");toast("✅ Progress restored successfully!")}catch(err){toast("Couldn't import the backup. Choose a Triambak ELA progress file.")}finally{input.value=""}});
window.addEventListener("storage",ev=>{if(ev.key===KEY&&ev.newValue){try{const updated=importState(JSON.parse(ev.newValue));if(updated){state=updated;render()}}catch{}}});
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-grove-filter]");if(!b)return;const f=b.dataset.groveFilter;document.querySelectorAll("[data-grove-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));let shown=0;document.querySelectorAll("[data-grove-kind]").forEach(c=>{const yes=f==="all"||f===c.dataset.groveKind||(f==="unfinished"&&c.dataset.groveDone!=="true");c.hidden=!yes;if(yes)shown++;});const empty=document.querySelector(".grove-empty");if(empty)empty.hidden=shown!==0;});window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(["home","learn","mission","report"].includes(h)){screen=h;render();window.scrollTo(0,0);}});render();})();
