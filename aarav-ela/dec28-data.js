(function(){
"use strict";
const q=(id,prompt,options,correct,explanation,hint)=>({id,prompt,options,correct,explanation,hint});
const w=(id,prompt,guide,starter,sample)=>({id,prompt,guide,starter,sample});
const words=[
{word:"previously",parts:["pre","vi","ous","ly"],meaning:"at an earlier time; before now",example:"Previously, I had only read mysteries, but now I enjoy nonfiction.",memory:"The ending -ly often makes an adverb."},
{word:"recently",parts:["re","cent","ly"],meaning:"not long ago",example:"We recently completed our science project.",memory:"Recent + ly. It describes a time close to now."},
{word:"meanwhile",parts:["mean","while"],meaning:"at the same time as something else happens",example:"Maya painted the poster. Meanwhile, Rohan checked the facts.",memory:"Two events are happening together."},
{word:"gradually",parts:["grad","u","al","ly"],meaning:"slowly, in small steps over time",example:"The snow gradually melted as the sun rose.",memory:"Four parts: grad-u-al-ly."},
{word:"eventually",parts:["e","ven","tu","al","ly"],meaning:"finally, after some time or effort",example:"After several tries, I eventually solved the puzzle.",memory:"The ending -ually is different from -ally."},
{word:"frequently",parts:["fre","quent","ly"],meaning:"often or many times",example:"Aarav frequently visits the library after class.",memory:"Frequent + ly. Think: happens often."},
{word:"anticipate",parts:["an","tic","i","pate"],meaning:"to expect or prepare for something before it happens",example:"We anticipate heavy rain because the sky is dark.",memory:"Say an-tic-i-pate."},
{word:"investigate",parts:["in","ves","ti","gate"],meaning:"to examine something carefully to learn the truth",example:"The class will investigate why the plants are wilting.",memory:"Investigate means look for clues."},
{word:"examine",parts:["ex","am","ine"],meaning:"to look at something closely and carefully",example:"Scientists examine the samples under a microscope.",memory:"Ex-am-ine has three parts."},
{word:"clarify",parts:["clar","i","fy"],meaning:"to make an idea easier to understand",example:"I asked the teacher to clarify the instructions.",memory:"Think: make it clear."},
{word:"accurate",parts:["ac","cu","rate"],meaning:"correct and free from mistakes",example:"The report included accurate measurements.",memory:"Say ac-cu-rate, with one r."},
{word:"consistent",parts:["con","sis","tent"],meaning:"staying the same in a way that makes sense",example:"Keep the story's verb tense consistent unless the time changes.",memory:"Consistent means steady or matching."},
{word:"revise",parts:["re","vise"],meaning:"to change writing to make it clearer or better",example:"I revise my paragraph after checking the verb tenses.",memory:"Re- often means again."},
{word:"reflect",parts:["re","flect"],meaning:"to think carefully about something that happened",example:"We reflect on what we learned after the lesson.",memory:"Think back and learn."},
{word:"accomplish",parts:["ac","com","plish"],meaning:"to succeed in finishing something important",example:"Our team will accomplish its goal before Friday.",memory:"Ac-com-plish has three chunks."},
{word:"significant",parts:["sig","nif","i","cant"],meaning:"important or large enough to matter",example:"The volunteers made a significant improvement to the park.",memory:"Sig-nif-i-cant, not sign-if-i-cant."},
{word:"determine",parts:["de","ter","mine"],meaning:"to find out or decide after thinking carefully",example:"Use the time clue to determine the correct verb tense.",memory:"De-ter-mine has three parts."},
{word:"illustrate",parts:["il","lus","trate"],meaning:"to explain an idea with a picture or example",example:"The timeline can illustrate past, present and future actions.",memory:"Il-lus-trate: double l after the first i."},
{word:"respond",parts:["re","spond"],meaning:"to answer or react to someone or something",example:"She will respond to the message later.",memory:"Re-spond. The end sounds like pond."},
{word:"maintain",parts:["main","tain"],meaning:"to keep something in good condition or at the same standard",example:"Writers maintain consistent tense within a past-tense scene.",memory:"Main + tain. Keep it going."}
];
const skills={
simple:{name:"Form and use simple past, present and future",url:"https://www.ixl.com/ela/grade-5/form-and-use-the-simple-past-present-and-future-tense",code:"RR.4"},
irregular:{name:"Form and use the irregular past tense",url:"https://www.ixl.com/ela/grade-5/form-and-use-the-irregular-past-tense",code:"RR.3"},
progressive:{name:"Use the progressive verb tenses",url:"https://www.ixl.com/ela/grade-5/use-the-progressive-verb-tenses",code:"RR.6"},
perfect:{name:"Use the perfect verb tenses",url:"https://www.ixl.com/ela/grade-5/use-the-perfect-verb-tenses",code:"RR.9"},
shifts:{name:"Correct inappropriate shifts in verb tense",url:"https://www.ixl.com/ela/grade-5/correct-inappropriate-shifts-in-verb-tense",code:"RR.5"},
identify:{name:"Is the sentence in past, present or future tense?",url:"https://www.ixl.com/ela/grade-5/is-the-sentence-in-the-past-present-or-future-tense",code:"RR.1"}
};
const videos={
simple:{title:"Introduction to Verb Tense",provider:"Khan Academy",length:"1 min 46 sec",url:"https://www.khanacademy.org/humanities/grammar/parts-of-speech-the-verb/the-tenses/v/introduction-to-verb-tense-the-parts-of-speech-grammar",description:"A short child-friendly introduction to how verbs show time."},
irregular:{title:"The Truly Irregular Verbs",provider:"Khan Academy",length:"2 min 53 sec",url:"https://www.khanacademy.org/ela/5th-and-6th-grade-grammar/x90cef5375e9bcad6%3Averbs-5/x90cef5375e9bcad6%3Airregular-verbs-5/v/the-truly-irregular-irregular-verbs-the-parts-of-speech-grammar",description:"A clear Grade 5 introduction to verbs whose past forms change unexpectedly."},
progressive:{title:"Progressive Verb Tenses for Kids",provider:"Upgradors",length:"Short song",url:"https://www.youtube.com/watch?v=lyeW3TNrAQI",description:"Hear present, past and future progressive examples."},
perfect:{title:"Perfect Aspect",provider:"Khan Academy",length:"2 min 30 sec",url:"https://www.khanacademy.org/ela/5th-and-6th-grade-grammar/x90cef5375e9bcad6%3Averbs-5/x90cef5375e9bcad6%3Averb-aspects-5/v/perfect-aspect",description:"See how have, has and had work with past participles."},
shifts:{title:"Verb Tense Consistency with Examples",provider:"Sparkle English",length:"8 min 35 sec",url:"https://www.youtube.com/watch?v=5utHPM3WxfQ",description:"Fix accidental tense changes and notice when a real time change is correct."}
};
const sets=[
{id:"simple",icon:"⏰",title:"Set 1: Past, Present & Future",subtitle:"Simple verb tenses",duration:"15–20 min",level:"Foundations",
 intro:"A verb tells what happens. The tense tells WHEN. Simple present describes habits or facts; simple past tells about finished actions; simple future describes what will happen.",
 notes:["Present: I walk. She walks. We walk. Use -s or -es with he/she/it in simple present.","Past: Yesterday, I walked. Many regular verbs add -ed, but some change completely.","Future: Tomorrow, I will walk. Use will + the base verb.","Look for time clues such as yesterday, every day, next week and tomorrow."],
 example:{bad:"Yesterday, Mila walks to the market.",good:"Yesterday, Mila walked to the market.",why:"Yesterday shows a finished action, so walked is the simple past tense."},skill:"simple",video:"simple",
 questions:[
 q("d28s1q1","Every day, Lena ___ a book before bed.",["reads","readed","will read","reading"],0,"Every day describes a habit; Lena is singular, so reads is correct.","Is this a daily habit or a future plan?"),
 q("d28s1q2","Yesterday, the children ___ in the park.",["play","played","will play","plays"],1,"Yesterday is a past-time clue, so played is correct.","Use the completed-action form."),
 q("d28s1q3","Next Saturday, we ___ the museum.",["visited","visits","will visit","visiting"],2,"Next Saturday points to the future. Use will + base verb.","Think about when the visit happens."),
 q("d28s1q4","Which sentence uses simple PRESENT?",["Riya painted a kite.","Riya paints kites every spring.","Riya will paint a kite.","Riya was painting a kite."],1,"Paints expresses a repeated present action.","Look for the repeated habit."),
 q("d28s1q5","Which sentence is correctly written in simple FUTURE?",["They will joined the club.","They joins the club tomorrow.","They will join the club.","They joining the club."],2,"After will, use the base verb join.","Keep the verb unchanged after will."),
 q("d28s1q6","He ___ his lunch at noon every school day.",["eat","eats","ate","will eating"],1,"He is singular and the daily action uses simple present eats.","The subject he takes the singular verb form."),
 q("d28s1q7","Which is the simple past tense of 'clean'?",["cleaned","cleans","will clean","cleaning"],0,"Clean is regular; add -ed to describe a completed action.","How do regular verbs usually form the past?"),
 q("d28s1q8","Choose the sentence that matches the time clue 'tomorrow'.",["We built a model.","We build a model every week.","We will build a model.","We were building a model."],2,"Will build shows a future action.","Tomorrow hasn't happened yet.")
 ],
 writing:[
 w("d28s1w1","Write THREE sentences about the same activity: one simple past, one simple present and one simple future.","(What is the question asking?) Use one action in three different times. Include a past time clue, a present habit and a future plan.","Yesterday, I ... Every week, I ... Tomorrow, I ...","Yesterday, I practiced the piano. Every afternoon, I practice for twenty minutes. Tomorrow, I will practice a new song.")
 ]},
{id:"irregular",icon:"🦋",title:"Set 2: Irregular Past Verbs",subtitle:"Went, saw, wrote, brought and more",duration:"15–20 min",level:"Word forms",
 intro:"Not every verb uses -ed. Irregular verbs change spelling in the past. Learn the patterns and remember that a past participle often follows have/has/had.",
 notes:["go → went; see → saw; write → wrote; bring → brought; eat → ate.","Do not write goed, seed or writed. These verbs change form.","Past tense: She wrote yesterday. Perfect form: She has written already.","After did or didn't, use the base form: Did you go? I didn't go."],
 example:{bad:"Yesterday, we goed to the library.",good:"Yesterday, we went to the library.",why:"Go is irregular. Its simple past form is went, not goed."},skill:"irregular",video:"irregular",
 questions:[
 q("d28s2q1","Last night, Dad ___ us a story.",["told","telled","tell","telling"],0,"Tell changes to told in the past.","Tell is irregular."),
 q("d28s2q2","Yesterday, I ___ my new notebook to class.",["bringed","brought","bring","bringing"],1,"Brought is the irregular past of bring.","It does not end in -ed."),
 q("d28s2q3","What is the simple past of 'write'?",["written","writed","wrote","writing"],2,"Wrote is the simple past; written is the past participle used after have/has/had.","Simple past can stand alone."),
 q("d28s2q4","Which sentence uses an irregular past verb correctly?",["We goed outside.","Maya saw a rainbow.","They teached the game.","I buyed a book."],1,"Saw is the correct simple past of see.","Check each verb against its past form."),
 q("d28s2q5","Last Friday, the team ___ the final match.",["win","winned","won","winning"],2,"Win changes to won.","Think of win → won."),
 q("d28s2q6","Which word correctly completes: 'I have ___ the assignment.'",["wrote","written","write","writed"],1,"Have needs the past participle written.","This question uses have, not simple past."),
 q("d28s2q7","___ you see the film yesterday?",["Did","Do","Does","Have"],0,"Did signals a completed past action; see stays in base form.","Use a past-tense helping verb."),
 q("d28s2q8","Yesterday, the dog ___ under the tree.",["sleeped","slept","sleep","sleeps"],1,"Sleep changes to slept in the past.","The irregular past form ends in -pt.")
 ],
 writing:[
 w("d28s2w1","Write a short 3–4 sentence story about yesterday using at least THREE different irregular past verbs.","(What is the question asking?) Describe completed events from yesterday. Use three correct irregular past verbs, such as went, saw, ate, wrote, took or brought.","Yesterday, I went ... Then I ... After that ...","Yesterday, I went to the park with my cousin. We saw a friendly puppy near the gate. My cousin brought some water for it. Later, we took a picture of the puppy.")
 ]},
{id:"progressive",icon:"🏃",title:"Set 3: Progressive Tenses",subtitle:"Actions still in progress",duration:"15–20 min",level:"Ongoing actions",
 intro:"Progressive tenses tell us an action is ongoing at a particular time. They use a form of BE plus an -ing verb.",
 notes:["Present progressive: am/is/are + verb-ing. Example: She is reading now.","Past progressive: was/were + verb-ing. Example: They were reading when the bell rang.","Future progressive: will be + verb-ing. Example: I will be reading at 7 p.m.","Use time expressions to decide whether the ongoing action is happening now, was happening before, or will be happening later."],
 example:{bad:"At this moment, Aarav readed a book.",good:"At this moment, Aarav is reading a book.",why:"At this moment shows an ongoing action NOW, so use is + reading."},skill:"progressive",video:"progressive",
 questions:[
 q("d28s3q1","Right now, I ___ my homework.",["am doing","was do","will doing","has doing"],0,"Present progressive uses am + -ing for I.","Right now tells the time."),
 q("d28s3q2","At 6 p.m. yesterday, we ___ dinner.",["are eating","were eating","will be eating","have eat"],1,"The action was ongoing in the past, so were eating is correct.","Yesterday at a specific time = past progressive."),
 q("d28s3q3","At this time tomorrow, she ___ to school.",["walks","walked","will be walking","have walked"],2,"The action will be in progress at a future time.","Use will be + -ing."),
 q("d28s3q4","Which is PRESENT progressive?",["They played football.","They play football.","They are playing football.","They have played football."],2,"Are playing describes a current ongoing action.","Look for are + -ing."),
 q("d28s3q5","While it rained, the birds ___ beneath a tree.",["were hiding","will hide","are hid","have hid"],0,"The birds were in the middle of hiding during a past event.","Choose was/were + -ing."),
 q("d28s3q6","Which sentence uses future progressive correctly?",["I will be studying at eight.","I will be studied at eight.","I will studying at eight.","I will studyed at eight."],0,"Future progressive is will be + verb-ing.","Include be between will and studying."),
 q("d28s3q7","The children ___ a mural now.",["is painting","are painting","were paint","will painting"],1,"Plural children need are + painting.","Match the helping verb to the plural subject."),
 q("d28s3q8","What is the helping verb in 'Maya was drawing a tree'?",["Maya","was","drawing","tree"],1,"Was combines with drawing to form past progressive.","Which word helps the -ing verb?")
 ],
 writing:[
 w("d28s3w1","Explain how progressive tense differs from simple tense. Give one example of each using the same action.","(What is the question asking?) Describe what an ongoing action means, then contrast it with a simple habitual or completed action. Include two correct examples.","Simple tense ... Progressive tense ... For example ...","Simple present describes a habit: I read every evening. Present progressive shows an action happening now: I am reading a mystery book at this moment.")
 ]},
{id:"perfect",icon:"✨",title:"Set 4: Perfect Verb Tenses",subtitle:"Have, has, had and will have",duration:"18–22 min",level:"Completed before another time",
 intro:"Perfect tenses connect one action to another time. They are made with have, has, had, or will have plus the past participle.",
 notes:["Present perfect: have/has + past participle. Example: I have finished my work.","Past perfect: had + past participle. Example: I had finished before the teacher arrived.","Future perfect: will have + past participle. Example: By tomorrow, I will have finished.","Irregular participles matter: eat → eaten, write → written, take → taken, see → seen."],
 example:{bad:"Before we left, I have packed my bag.",good:"Before we left, I had packed my bag.",why:"The packing was complete BEFORE another past action (leaving), so had packed is the clearest form."},skill:"perfect",video:"perfect",
 questions:[
 q("d28s4q1","She ___ her project already, so she can relax.",["has finished","have finish","had finish","will finishing"],0,"Present perfect uses has + past participle finished with she.","Already hints that the action is complete."),
 q("d28s4q2","By the time the bus arrived yesterday, we ___ our lunch.",["have eaten","had eaten","has ate","will eat"],1,"Had eaten shows an action completed before another past event.","Which action happened first in the past?"),
 q("d28s4q3","By 8 p.m. tomorrow, I ___ the chapter.",["have finish","had finish","will have finished","will finished"],2,"Future perfect uses will have + past participle.","Look for will have."),
 q("d28s4q4","Which sentence uses PRESENT perfect?",["He has written a letter.","He wrote a letter yesterday.","He was writing a letter.","He will write a letter."],0,"Has written is present perfect.","Find has + a past participle."),
 q("d28s4q5","Which past participle completes 'We have ___ the tickets'?",["buyed","bought","buy","buying"],1,"Bought is both the irregular past form and past participle of buy.","Which form sounds natural after have?"),
 q("d28s4q6","Choose the correct sentence.",["They had went home before rain.","They had gone home before the rain.","They has gone home before rain.","They had going home."],1,"Had + gone forms past perfect. Went is simple past, not the participle.","After had, use gone."),
 q("d28s4q7","What makes 'I have seen that movie' perfect tense?",["the helping verb have and participle seen","the word movie","a future time clue","the -ing verb"],0,"Have plus seen is present perfect.","Find the two parts of the verb phrase."),
 q("d28s4q8","By Friday, our class ___ the storybook.",["will have completed","have complete","was completing","will completed"],0,"Will have completed describes completion by a future deadline.","Use will have + past participle.")
 ],
 writing:[
 w("d28s4w1","Write THREE sentences using present perfect, past perfect and future perfect to describe finishing schoolwork.","(What is the question asking?) Show completed actions at three different reference times. Use have/has, had and will have, with correct past participles.","I have ... Before ..., I had ... By tomorrow, I will have ...","I have completed today's grammar set. Before the bell rang yesterday, I had finished my reading. By tomorrow evening, I will have completed my homework.")
 ]},
{id:"shifts",icon:"📝",title:"Set 5: Tense Consistency",subtitle:"Find and repair confusing tense shifts",duration:"18–22 min",level:"Editing skill",
 intro:"A passage should keep a clear time frame. Don't switch tenses by accident! A tense change IS correct when the time of an action really changes.",
 notes:["If your paragraph describes a past event, keep the verbs in past tense unless the timeline changes.","Incorrect: I entered the park and see a dog. Correct: I entered the park and saw a dog.","A shift can be correct: Yesterday I studied, but tomorrow I will rest.","To edit, underline time clues, circle verbs, and check that every tense matches the actual timeline."],
 example:{bad:"Yesterday, Maya opened her book and reads the first page.",good:"Yesterday, Maya opened her book and read the first page.",why:"Opened places both actions in the past. Read is also the past form here (spelled the same as present but pronounced 'red')."},skill:"shifts",video:"shifts",
 questions:[
 q("d28s5q1","Which sentence keeps a PAST-tense story consistent?",["I opened the box and found a letter.","I opened the box and find a letter.","I open the box and found a letter.","I opening the box and find a letter."],0,"Opened and found are both past-tense verbs.","Keep both actions in the same past moment."),
 q("d28s5q2","Yesterday, Riya ___ her bag and walked to school.",["packs","packed","will pack","is packing"],1,"Packed matches the past-tense clue yesterday and walked.","Match walked."),
 q("d28s5q3","Which tense change is correct because the TIME changes?",["Yesterday I played, and tomorrow I will swim.","Yesterday I play, and I swam.","I walked and see a bird.","She had eaten and will ate."],0,"Different tenses are appropriate for clearly different past and future times.","Look for explicit time clues."),
 q("d28s5q4","Correct the error: 'The fox jumped and runs away.'",["The fox jumped and ran away.","The fox jumps and ran away.","The fox jump and runs away.","The fox jumping and ran away."],0,"Jumped is past, so ran should also be past for the same event.","Change runs to the past of run."),
 q("d28s5q5","Why is 'Tomorrow I will visit the museum, but last week I visited the zoo' correct?",["Each verb matches its own time clue.","Both verbs are present.","All tenses must be the same forever.","The sentence contains no verbs."],0,"It accurately describes different times. Not all shifts are mistakes.","Tomorrow and last week differ."),
 q("d28s5q6","Choose the correct edit: 'We were walking when it starts to rain.'",["We were walking when it started to rain.","We are walking when it started to rain.","We were walked when it starts.","We walking while it start."],0,"Were walking describes an ongoing past action interrupted by another past event, started.","Both events happened in the past."),
 q("d28s5q7","Which action helps you check tense consistency in your writing?",["Circle verbs and compare them with time clues.","Count the pictures only.","Replace every verb with will.","Change every noun to an adjective."],0,"Matching verbs to time clues helps you find unwanted shifts.","Read the timeline of each event."),
 q("d28s5q8","Choose the best revision: 'Maya was drawing when the phone rings.'",["Maya was drawing when the phone rang.","Maya is drawing when the phone rang.","Maya was draw when the phone rings.","Maya drawing phone rings."],0,"Both actions occur in the past; rang matches was drawing.","Ring → rang in the past.")
 ],
 writing:[
 w("d28s5w1","Rewrite the paragraph correctly and explain TWO verb-tense changes: 'Last Sunday, I walk to the library, choose a book, and was reading it on the way home.'","(What is the question asking?) Rewrite the past-tense sequence using walked and chose. You may use read or was reading when appropriate. Then explain why two verbs needed changes.","Corrected paragraph: ... I changed ... because ...","Corrected paragraph: Last Sunday, I walked to the library, chose a book, and read it on the way home. I changed walk to walked because the event happened last Sunday. I changed choose to chose because it also describes a completed past action.")
 ]},
{id:"challenge",icon:"🏆",title:"Set 6: Grammar Mastery",subtitle:"Mixed tense review and editing",duration:"18–22 min",level:"Mastery",
 intro:"Put all your new skills together. Look at the time clue, subject, helping verbs and verb form before choosing an answer.",
 notes:["Check whether each action is in the past, present, or future.","Ask whether an action is simple, ongoing, or completed before another time.","Watch for irregular past forms and participles.","A shift is correct only when the event's actual time changes.","Use your feedback and revise before moving on."],
 example:{bad:"By tomorrow, we finish the poster and showed it to the class.",good:"By tomorrow, we will have finished the poster. We will show it to the class on Friday.",why:"The future deadline calls for a future form. Separate the second event so the timeline is clear."},skill:"shifts",video:"shifts",
 questions:[
 q("d28s6q1","I ___ my shoes before leaving yesterday.",["tied","tie","will tie","ties"],0,"Yesterday tells you to use simple past.","When did it happen?"),
 q("d28s6q2","The cat ___ under the bed right now.",["is hiding","was hide","has hide","will hiding"],0,"Right now requires present progressive is hiding.","Use is + ing."),
 q("d28s6q3","Before the match began, the players ___ up.",["had warmed","has warm","will warmed","were warm"],0,"Had warmed shows completion before another past action.","What happened before the match?"),
 q("d28s6q4","Which is the correct simple past of 'take'?",["took","taked","taken","take"],0,"Took is the simple past; taken is a participle.","Recall take → took → taken."),
 q("d28s6q5","Tomorrow at 6 p.m., we ___ our project.",["will be presenting","was presenting","are presented","have presents"],0,"At a future time the activity will be ongoing: will be presenting.","Future progressive uses will be."),
 q("d28s6q6","Which sentence correctly combines different times?",["Yesterday I ran, and tomorrow I will rest.","Yesterday I run and will rested.","Tomorrow I went and yesterday I will go.","I go yesterday and rests tomorrow."],0,"Ran matches yesterday and will rest matches tomorrow.","The time words are different."),
 q("d28s6q7","She ___ the answer already.",["has found","has find","have found","had find"],0,"Present perfect uses has found with she.","Has + past participle."),
 q("d28s6q8","Which is a complete and correct sentence?",["They have written the report.","They has written the report.","They have wrote the report.","They has wrote the report."],0,"Have written agrees with plural they and uses the correct participle.","They have, not they has."),
 q("d28s6q9","The birds ___ in the tree when the rain began.",["were singing","are sing","will sung","have sing"],0,"Were singing is past progressive and fits the past event began.","Look for the ongoing earlier action."),
 q("d28s6q10","Which edit fixes this paragraph? 'I opened the gate, see my friend, and waved.'",["I opened the gate, saw my friend, and waved.","I open the gate, saw my friend, and waved.","I opened the gate, see my friend, and wave.","I opening the gate, see my friend, and waved."],0,"Opened, saw and waved are all simple past.","Keep the three events in the same tense.")
 ],
 writing:[
 w("d28s6w1","Write 5–6 sentences about a school project. Use a past-tense event, an ongoing action, and a future plan. Explain why any tense change is appropriate.","(What is the question asking?) Tell a short coherent story with clear time clues. Include past, progressive and future actions, and explain why the timeline changes.","Last week ... While ... Tomorrow ... The tense changes because ...","Last week, our class started a recycling project. We collected plastic bottles and made posters. While I was painting a sign, my friend was sorting the bottles. Tomorrow, we will display the posters near the library. We will ask other students to recycle. The tense changes because I describe completed events, actions in progress in the past, and plans for tomorrow.")
 ]}
];
const homework=[
 {id:"past",icon:"📚",title:"Homework A: Time-Clue Detective",subtitle:"Mixed simple and irregular past tenses",note:"Choose accurate verbs for the timeline. Remember that did not is followed by a base verb.",skill:"simple",questions:[
 q("d28h1q1","Yesterday, Aarav ___ a story and shared it.",["wrote","written","write","writing"],0,"Wrote is the simple past of write.","Use simple past with yesterday."),
 q("d28h1q2","Every Sunday, my parents ___ breakfast together.",["makes","make","made","will made"],1,"Parents is plural, so simple present make matches the weekly habit.","Every Sunday is a habit, and parents is plural."),
 q("d28h1q3","Next week, we ___ our report.",["will submit","submitted","submits","submitting"],0,"Will submit is simple future.","Use will + base verb."),
 q("d28h1q4","Last year, I ___ to a new school.",["went","goed","gone","goes"],0,"Went is the simple past of go.","Irregular past."),
 q("d28h1q5","They did not ___ the bus yesterday.",["miss","missed","missing","misses"],0,"After did not, use base verb miss.","Did already marks the past."),
 q("d28h1q6","Which sentence is correct?",["She bought two pens.","She buyed two pens.","She has buyed two pens.","She buying two pens."],0,"Bought is the past of buy.","Buy → bought."),
 q("d28h1q7","Tomorrow morning, I ___ to school.",["will walk","walked","walking","was walk"],0,"Future action: will walk.","Tomorrow is in the future."),
 q("d28h1q8","The children ___ a funny movie last night.",["saw","seen","see","seeing"],0,"Saw is simple past of see.","See → saw.")
 ]},
 {id:"edit",icon:"🔎",title:"Homework B: Tense Editor",subtitle:"Progressive, perfect and tense consistency",note:"Check when the action happened. Decide whether it was ongoing, already completed, or scheduled for later.",skill:"shifts",questions:[
 q("d28h2q1","At 4 p.m. yesterday, I ___ for my test.",["was studying","am studying","will studying","has study"],0,"Was studying is past progressive.","At 4 p.m. yesterday = ongoing then."),
 q("d28h2q2","By next Monday, we ___ the posters.",["will have finished","was finishing","have finish","will finished"],0,"Will have finished is future perfect.","By next Monday indicates a future deadline."),
 q("d28h2q3","Choose the correct sentence.",["I had eaten before we left.","I had ate before we left.","I have ate before we left.","I had eating before we left."],0,"Had eaten uses the correct past participle.","After had use eaten."),
 q("d28h2q4","We ___ a song when the bell rang.",["were singing","are singing","will be singing","have singing"],0,"Were singing describes an ongoing past action.","The bell rang in the past."),
 q("d28h2q5","Fix: 'Yesterday, they visit the zoo and watched the lions.'",["Yesterday, they visited the zoo and watched the lions.","Yesterday, they visit the zoo and watch the lions.","Yesterday, they visited the zoo and watch the lions.","Yesterday, they will visit the zoo and watched."],0,"Visited matches yesterday and watched.","Keep both verbs past."),
 q("d28h2q6","Choose a correct time shift.",["I studied yesterday, but I will rest tomorrow.","I study yesterday and rested tomorrow.","I will study yesterday but rest last night.","I am study yesterday and will rested."],0,"The tenses change because the real times differ.","Yesterday vs tomorrow."),
 q("d28h2q7","Which is present perfect?",["The teacher has explained the lesson.","The teacher explained the lesson yesterday.","The teacher was explaining the lesson.","The teacher will explain the lesson."],0,"Has explained is present perfect.","Has + participle."),
 q("d28h2q8","The students ___ their projects right now.",["are checking","is checking","were check","has checked"],0,"Plural students and right now require are checking.","Use are + ing.")
 ]}
];
const writing=[
 w("d28hw1","Rewrite this past-tense paragraph and explain your corrections: 'Yesterday we go to the library, find a book, and reading it together.'","(What is the question asking?) Rewrite ALL three actions correctly in the past. Explain at least two tense changes.","Corrected paragraph: ... I changed ... because ...","Corrected paragraph: Yesterday, we went to the library, found a book, and read it together. I changed go to went because it was yesterday. I changed find to found, and I changed reading to read so all three actions use simple past."),
 w("d28hw2","Describe something you have completed today and something you will have completed by the end of next week.","(What is the question asking?) Write one sentence with have/has + past participle and one with will have + past participle. Make the time clues clear.","Today, I have ... By the end of next week, I will have ...","Today, I have finished my science notes. By the end of next week, I will have completed the class reading challenge."),
 w("d28hw3","Write a short story about a class activity using five different verbs. Keep past tense consistent, then include ONE correct future plan.","(What is the question asking?) Describe a sequence of past events with correctly formed verbs. Add a separate future plan with a clear time clue. Explain why that shift is correct.","Last Friday ... First ... Then ... Tomorrow ...","Last Friday, our class prepared a display about animals. I wrote captions, and my friends drew pictures. We checked the spelling and arranged the posters. Tomorrow, we will show our display to the principal. The future tense is appropriate because the presentation has not happened yet.")
];
window.AARAV_DEC28={date:"28 December 2026",title:"Verb Tenses & Consistency",words,skills,videos,sets,homework,writing};
})();