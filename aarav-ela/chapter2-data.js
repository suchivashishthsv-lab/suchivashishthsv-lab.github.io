(function () {
"use strict";
const question=(id,prompt,options,correct,explanation,hint)=>({id,prompt,options,correct,explanation,hint});
const lessons=[
 {id:"purpose",emoji:"🥧",name:"Why Writers Write",subtitle:"Learn PIE: persuade, inform and entertain",time:"12 min",color:"mint"},
 {id:"messages",emoji:"📣",name:"Purpose in Action",subtitle:"Find messages and clues in real passages",time:"18 min",color:"peach"},
 {id:"narrators",emoji:"👀",name:"Whose Eyes?",subtitle:"First-person and third-person storytelling",time:"15 min",color:"sky"},
 {id:"perspectives",emoji:"🎭",name:"Perspective Detectives",subtitle:"Compare two accounts of the same event",time:"18 min",color:"lavender"},
 {id:"challenge",emoji:"🏆",name:"Chapter 2 Challenge",subtitle:"A new 10-question mastery quiz",time:"12 min",color:"sun"}
];
const words=[
 {word:"persuade",meaning:"To convince someone to believe or do something.",example:"The letter tries to persuade the principal to add more trees."},
 {word:"inform",meaning:"To give facts or teach someone about a topic.",example:"The article informs readers how rainbows form."},
 {word:"entertain",meaning:"To interest or amuse someone through a story or performance.",example:"The funny adventure entertains readers."},
 {word:"audience",meaning:"The people a text, speech or message is meant for.",example:"A school newsletter's audience includes families."},
 {word:"narrator",meaning:"The voice telling a story.",example:"The narrator describes the storm from her own experience."},
 {word:"perspective",meaning:"A way of seeing or understanding something.",example:"Two classmates had different perspectives on the contest."},
 {word:"viewpoint",meaning:"A person's opinion or position about a subject.",example:"His viewpoint was that the park should stay open."},
 {word:"objective",meaning:"Focused on facts rather than personal feelings.",example:"An objective report explains what happened without taking sides."},
 {word:"biased",meaning:"Unfairly favoring one side or opinion.",example:"A biased review only mentioned the team's successes."},
 {word:"emphasize",meaning:"To give special importance to an idea or detail.",example:"The writer emphasizes safety by repeating the rules."}
];
const skills=[
 {id:"F1",name:"Identify the purpose of a text",url:"https://www.ixl.com/ela/grade-5/identify-the-purpose-of-a-text"},
 {id:"F2",name:"Identify the author's purpose and message",url:"https://www.ixl.com/ela/grade-5/identify-the-authors-purpose-and-message"},
 {id:"I1",name:"Identify the narrative point of view",url:"https://www.ixl.com/ela/grade-5/identify-the-narrative-point-of-view"},
 {id:"F3",name:"Compare and contrast points of view",url:"https://www.ixl.com/ela/grade-5/compare-and-contrast-points-of-view"},
 {id:"W2",name:"Identify an author's statement of opinion",url:"https://www.ixl.com/ela/grade-5/identify-an-authors-statement-of-opinion"}
];
const videos=[
 {title:"Author's Purpose PIE Song",id:"a2UbeSDl-5A",intro:"A quick song to remember persuade, inform and entertain.",creator:"Classroom reading resource"},
 {title:"First, Second and Third Person",id:"B5vEfuLS2Qc",intro:"Listen for the clues that tell you who is narrating.",creator:"Point of view mini lesson"}
];
const guide=[
 question("p1","A poster says, 'Join the school book drive! Your donation can help a child read.' What is the main purpose?",["To persuade people to donate books","To explain how paper is made","To tell a funny story","To describe a character"],0,"The writer asks readers to take an action and gives a reason to do it.","Which choice asks the reader to act?"),
 question("p2","An article explains how butterflies change from caterpillars to adults. What is its main purpose?",["To entertain with an invented character","To inform using facts","To persuade readers to buy a toy","To describe the writer's holiday"],1,"Factual explanations of a process usually aim to inform.","Look for a purpose focused on teaching."),
 question("p3","A story about a dragon who loses its hat and learns to sing is mainly written to...",["show how to build a bridge","persuade readers to plant vegetables","entertain with an imaginative adventure","report official statistics"],2,"An imagined adventure with characters and events is usually written to entertain.","What does a made-up adventure give the reader?"),
 question("p4","What is the best way to identify an author's purpose?",["Count how many pages are in the book","Think about the message, language and intended audience","Look only at the first word","Decide based only on the cover color"],1,"Readers examine the overall message, word choice and audience rather than a superficial detail.","Why was this text written, and for whom?"),
 question("p5","Which could be a SECONDARY purpose of an entertaining story about littering?",["To teach readers that litter harms animals","To provide a list of train times","To explain long division","To sell a bicycle"],0,"A story can entertain while also encouraging readers to care about the environment.","A text can have more than one purpose.")
];
const texts={
 persuade:{
  title:"A Reading Break for Every Classroom",kind:"OPINION LETTER · PRIMARY PURPOSE: PERSUADE",
  paragraphs:[
   "Dear Principal, our school should offer fifteen minutes of quiet reading before the first lesson each morning. A peaceful beginning would help students settle after the noisy rush of arriving at school. It would also give everyone a chance to enjoy a book of their choice.",
   "Some students finish their reading at home, but others have busy evenings. A short school reading period would make reading time available to everyone. Teachers could keep a basket of books in each classroom so students would not need to bring anything extra.",
   "Please consider trying a quiet reading period for one month. We could ask students and teachers for feedback before deciding whether to continue. Fifteen minutes may seem small, but it could make a big difference in how we begin our day."
  ],
  questions:[
   question("t1","Why did the letter's writer MOST LIKELY create this text?",["To convince the principal to test a reading break","To explain how a library book is printed","To entertain with a mystery","To record the weather"],0,"The writer makes a recommendation and asks the principal to try it.","What action does the writer request?"),
   question("t2","Which line best reveals the author's purpose?",["'A peaceful beginning would help students settle.'","'Some students finish their reading at home.'","'Dear Principal'","'Please consider trying a quiet reading period for one month.'"],3,"This direct request is strong evidence of persuasion.","Which sentence directly asks someone to do something?"),
   question("t3","Who is the main intended audience?",["The school principal","A group of professional athletes","Museum visitors","People reading a recipe"],0,"The greeting and request are directed at the principal.","Who has the power to approve the change?"),
   question("t4","What reason does the writer give for the change?",["It will remove all homework.","It could provide reading time to students with busy evenings.","It will make all books free forever.","It will shorten the year."],1,"The author says some students have busy evenings, so school reading time would help.","Find a supporting reason in paragraph 2."),
   question("t5","Which word BEST describes the tone of the letter?",["Angry and insulting","Respectful and hopeful","Scary and secretive","Silly and random"],1,"The writer makes a polite request and suggests a fair trial.","Consider words like 'please' and 'consider'.")
  ],
  writing:[
   {id:"wr1",prompt:"Explain the author's purpose. Give TWO details from the letter that support your answer.",starter:"The author's purpose is to ... One detail is ... Another detail is ...",guide:"Identify persuasion; include the request to start a reading break and a supporting reason."},
   {id:"wr2",prompt:"Write one more respectful sentence that would strengthen the writer's argument.",starter:"I believe this change would help because ...",guide:"Add a reasonable supporting reason rather than repeating the title."}
  ]
 },
 inform:{
  title:"How Honeybees Share Directions",kind:"INFORMATION TEXT · PRIMARY PURPOSE: INFORM",
  paragraphs:[
   "Honeybees collect nectar and pollen from flowers, but a single bee does not need to search alone. When a worker finds a rich food source, it can return to the hive and communicate where the food is located.",
   "One method is a movement called a waggle dance. The bee moves in a pattern that gives other bees information about the direction and distance of the flowers. The position of the sun is an important part of how these signals work.",
   "Scientists study bee communication to understand how social insects cooperate. A bee's movements cannot tell us everything about its experience, but the dance offers evidence that bees exchange information in remarkable ways."
  ],
  questions:[
   question("t6","What is the author's main purpose?",["To persuade you to purchase honey","To explain how bees communicate","To entertain with a talking-bee adventure","To argue that all insects should live indoors"],1,"The passage provides facts about waggle dances and research.","Is the text giving facts, asking for an action, or telling an invented story?"),
   question("t7","Which detail supports the passage's main purpose?",["A worker bee's dance signals direction and distance.","The writer buys five books.","A dragon dances with bees.","The library will close tomorrow."],0,"This factual explanation teaches the reader about bee communication.","Which detail explains the topic?"),
   question("t8","What is the tone of this passage?",["Informative and neutral","Threatening and angry","Sarcastic and unfair","Frightened and uncertain"],0,"The author uses explanatory, factual language without asking readers to take sides.","Look at the use of facts and explanations."),
   question("t9","Who might especially benefit from this text?",["A reader learning about animal communication","Someone checking a train ticket","Someone choosing a birthday card","A person buying sports shoes"],0,"Students of science or animal behavior can learn from the explanation.","Who would want to understand bee dances?")
  ],
  writing:[
   {id:"wr3",prompt:"Compare the purpose and language of the reading-break letter and the bee article.",starter:"The letter aims to ... while the bee article aims to ... I know this because ...",guide:"Compare a polite request meant to persuade with factual explanations meant to inform."}
  ]
 },
 first:{
  title:"The Mystery of the Missing Medal",kind:"SHORT STORY · FIRST-PERSON NARRATION",
  paragraphs:[
   "I checked the display case one last time before the sports assembly. The silver medal that our class had won was missing! My stomach tightened. I was sure I had placed it on the middle shelf after yesterday's rehearsal.",
   "I searched behind the books and under the table. Then I remembered that our art teacher had borrowed the display case to photograph the class prizes. I hurried to her room and found the medal resting safely on a velvet cloth.",
   "When I returned, the assembly was about to begin. I felt relieved, but I also made myself a promise: next time, I would ask before assuming that something had been lost."
  ],
  questions:[
   question("n1","Which point of view is used in this story?",["First person","Second person","Third person limited","Third person omniscient"],0,"The narrator tells their own experience using 'I', 'my', and 'myself'.","Look at the narration outside the characters' dialogue."),
   question("n2","What can the reader know directly in this version?",["The narrator's worry and relief","The art teacher's private thoughts","Every student's secret plans","The principal's memories"],0,"A first-person narrator can report their own thoughts and feelings.","Whose thoughts are stated as 'I felt'?"),
   question("n3","Which sentence is strong evidence of the point of view?",["'My stomach tightened.'","'The school was open.'","'The case was made of glass.'","'The shelf was in the hall.'"],0,"The possessive 'my' places the narrator within the events.","Find a pronoun referring to the storytelling voice.")
  ],
  writing:[
   {id:"wr4",prompt:"Rewrite paragraph 1 in THIRD PERSON. Use he, she or the narrator's name instead of I/my, and keep the events the same.",starter:"Riya checked the display case ...",guide:"Use a name and she/her instead of I/my. Keep the action and feelings consistent."}
  ]
 },
 third:{
  title:"A Different View of the Medal",kind:"SHORT STORY · THIRD-PERSON NARRATION",
  paragraphs:[
   "Riya checked the display case one last time before the sports assembly. The silver medal her class had won was missing. Her stomach tightened. She remembered placing it on the middle shelf after the rehearsal.",
   "Riya looked behind the books and under the table. Then she remembered that the art teacher had borrowed the case for photographs. She hurried to the art room and found the medal on a velvet cloth.",
   "Riya returned just before the assembly began. She felt relieved and promised herself she would ask questions before assuming something was lost."
  ],
  questions:[
   question("n4","Which point of view is used in this version?",["First person","Second person","Third person following Riya","A letter addressed to the reader"],2,"An outside narrator describes Riya using she/her and her name.","Does the storyteller say I, or refer to Riya as she?"),
   question("n5","How does the narrator know Riya's feelings?",["The narration directly reports her thoughts and feelings.","The narrator must have interviewed every student.","All characters speak in first person.","The medal tells the story."],0,"The story follows Riya's thoughts, even though an outside voice narrates.","Look for 'her stomach tightened' and 'she felt relieved'."),
   question("n6","Which sentence correctly changes first-person narration to third person?",["I picked up my bag.","We went to the art room.","She picked up her bag.","My friend and I ran."],2,"'She' and 'her' place the narrative outside the character.","Choose the sentence without I, my or we.")
  ],
  writing:[
   {id:"wr5",prompt:"Compare the two medal stories. What stays the SAME, and what changes because of the narration?",starter:"Both versions tell about ... The first version says ... The second version ...",guide:"Both stories have the same events. The first uses I/my; the second uses Riya/she/her."}
  ]
 },
 accountA:{
  title:"The Day the Mural Went Up: Lena's Account",kind:"ACCOUNT A · A STUDENT'S PERSPECTIVE",
  paragraphs:[
   "I could hardly sleep before our class mural was unveiled. For three weeks, I had painted tiny details in the garden scene, including a butterfly that took me an entire afternoon to finish. At the assembly, I stood close to the stage, hoping everyone would notice the work.",
   "When the curtain opened, the audience clapped. I felt proud, but then I heard someone say the blue sky was too dark. I looked down at my shoes. I had spent so much time mixing that shade of blue that the comment stung, even though my friends were cheering.",
   "Afterward, our teacher reminded me that art can make people feel different things. I decided that next time I would ask the audience what they noticed before assuming they disliked my work."
  ]
 },
 accountB:{
  title:"The Day the Mural Went Up: Omar's Account",kind:"ACCOUNT B · AN AUDIENCE MEMBER'S PERSPECTIVE",
  paragraphs:[
   "I arrived at the assembly a few minutes early and sat near the back. Our school hall was usually plain, so I was excited to see what the art group had created. When the curtain opened, a bright garden filled the wall. I noticed a butterfly and a dark blue sky.",
   "The sky was darker than the one I had imagined, and I whispered that it was unusual. I meant that it looked interesting, but I saw Lena turn away. I realized my words might have sounded like a complaint.",
   "At the end, I told Lena that the colors made the garden look as if it were glowing just before a storm. She smiled and said she had tried to create that exact feeling. I was glad we talked."
  ]
 }
};
const compareQuestions=[
 question("c1","Why did Lena feel hurt after the unveiling?",["She thought a comment criticized her carefully chosen sky color.","She was not allowed into the hall.","The audience did not clap at all.","She had forgotten her paintbrush."],0,"Lena had spent time mixing the color and interpreted the comment negatively.","Read Lena's thoughts in paragraph 2."),
 question("c2","What did Omar intend when he called the sky unusual?",["He meant the sky was interesting, not bad.","He wanted the mural removed.","He disliked butterflies.","He thought the assembly should end early."],0,"Omar explains that he found the dark sky interesting, but worried his words sounded critical.","Look for Omar's explanation of his own words."),
 question("c3","Which event appears in BOTH accounts?",["The curtain opens and the audience sees the mural.","The class paints a tree after lunch.","A photographer interrupts the assembly.","The principal awards a trophy."],0,"Both accounts describe the curtain opening and the mural's reveal.","Look for a shared moment, not someone's private thought."),
 question("c4","What does the reader learn by seeing both perspectives?",["A comment can be understood differently by the speaker and listener.","Artists never want feedback.","The sky was not blue.","Everyone at the assembly was angry."],0,"Lena felt criticized; Omar meant to express interest. Reading both reveals the misunderstanding.","Compare what Lena heard and what Omar meant."),
 question("c5","Whose feelings does each first-person narrator reveal most clearly?",["Both reveal only the principal's feelings.","Lena reveals her feelings; Omar reveals his.","Both tell us everyone's thoughts.","Neither gives any personal feelings."],1,"Each narrator describes their own thoughts, which the other narrator cannot directly know.","First person is limited to the narrator's experience."),
 question("c6","Which details are most useful when comparing perspectives?",["Each narrator's feelings, word choice and response to the same event.","Only the page numbers.","Only the title lengths.","Only the number of students in the hall."],0,"Perspective comparison focuses on what each narrator notices, thinks and emphasizes.","Compare the experiences, not page formatting.")
];
const finalQuiz=[
 question("f1","A brochure lists safe hiking equipment and explains when to use it. Its primary purpose is to...",["inform","entertain","persuade","describe imaginary characters"],0,"It gives practical facts and explanations.","Is the text trying to teach or convince?"),
 question("f2","Which line most clearly shows an author wants to PERSUADE?",["'The moon orbits Earth.'","'Please sign our petition for safer crossings.'","'A fox leapt over a log.'","'Plants need sunlight.'"],1,"A direct request to sign a petition asks the reader to act.","Persuasion includes a call to action."),
 question("f3","The words I, my and we in narration often signal...",["first person","third person","scientific reporting","a conclusion"],0,"A narrator who uses I and my is describing their own experience.","Notice who is telling the story."),
 question("f4","Which sentence uses third-person narration?",["I hurried to the door.","We waited quietly.","She examined the map before leaving.","My friends called me."],2,"The outside narrator refers to a character as she.","Which subject is she, rather than I or we?"),
 question("f5","Which piece of evidence BEST supports the purpose of an opinion letter?",["A clear reason for the proposed change","A list of every book in the library","An unrelated weather forecast","A random joke about a cat"],0,"Relevant reasons explain why the reader should agree with the writer.","Persuasion needs supporting reasons."),
 question("f6","An author's audience means...",["the people the writing is meant to reach","the number of paragraphs","the author only","the narrator's pet"],0,"An audience is the group of readers or listeners being addressed.","Who is supposed to read or hear the message?"),
 question("f7","Why might two people describe the same event differently?",["They noticed and felt different things.","An event can happen only once.","They must use the same vocabulary.","One person cannot remember anything."],0,"Experiences and feelings affect which details people emphasize.","Compare personal viewpoints."),
 question("f8","Which statement is an opinion?",["Our classroom has four windows.","The library opens at eight.","The mural's colors are the most beautiful in school.","The teacher handed out twelve notebooks."],2,"'Most beautiful' is a value judgment that can vary by person.","Can everyone verify it the same way?"),
 question("f9","A mystery story can entertain AND teach readers about honesty. What does that show?",["Texts can have more than one purpose.","Only letters can persuade.","Stories cannot teach lessons.","Purpose depends on page length."],0,"A text often has a primary purpose and secondary messages.","Think about the difference between the main and additional goals."),
 question("f10","Which response BEST compares two accounts of the mural?",["Lena felt criticized, while Omar intended to express interest.","One account has more lines than the other.","The first account mentions a color.","The event happened at school."],0,"It contrasts the speakers' interpretations of the same remark.","Explain what each person thought or felt.")
];
const homework={
 title:"Should Our School Have a Longer Recess?",
 paragraphs:[
  "Some students at Hillside School want to add ten minutes to the daily recess period. In a letter to the principal, the student council says that a longer break would help children return to class feeling refreshed. The council believes students need more opportunities to move, play and talk with friends.",
  "To support its request, the letter explains that outdoor play encourages physical activity and teamwork. The writers also suggest a two-week trial so teachers can observe whether students settle into lessons afterward. 'Please consider trying the new schedule,' the letter ends.",
  "The school newspaper reports on the proposal differently. It explains the current recess schedule and quotes the student council's request. It also notes that teachers will need to consider lunchtime and classroom timetables before changing anything. Rather than asking readers to support one side, the newspaper summarizes the decision the school must make."
 ],
 questions:[
  question("h1","What is the main purpose of the student council's letter?",["To persuade the principal to trial a longer recess","To tell a fantasy story","To teach how calendars work","To explain where the school is located"],0,"The council makes a request with supporting reasons.","Which text makes a recommendation?"),
  question("h2","What is the main purpose of the newspaper report?",["To inform readers about the proposal and different considerations","To force all students to vote","To entertain with a joke","To sell sports shoes"],0,"The report describes the proposal and a scheduling concern without making a request.","Which text summarizes both the idea and an obstacle?"),
  question("h3","Which sentence from the letter is the clearest call to action?",["'Please consider trying the new schedule.'","'Some students want a change.'","'The school has a timetable.'","'Students spend time outdoors.'"],0,"This sentence politely asks the principal to act.","Find the request."),
  question("h4","Which detail appears in the report but is not emphasized in the letter?",["Teachers must consider lunchtime and class timetables.","Students want to move more.","The council suggests a trial.","Recess is part of the school day."],0,"The newspaper includes logistical concerns that the council does not emphasize.","Which account raises a possible challenge?"),
  question("h5","What does the differing focus of the texts demonstrate?",["Authors choose details according to their purpose and perspective.","Every author has the same purpose.","Opinions are the same as facts.","Readers cannot compare two texts."],0,"The writers include different information to suit persuasion or reporting.","Think about what each writer wants the reader to do or know."),
  question("h6","Which sentence is objective?",["Longer recess is the greatest idea in history.","Everyone who disagrees is wrong.","The student council proposed an additional ten minutes.","The principal must accept the letter immediately."],2,"The proposal can be checked as a fact and lacks loaded personal judgment.","Which sentence reports information rather than demanding agreement?")
 ],
 writing:[
  {id:"hw1",prompt:"Compare the student council's purpose with the school newspaper's purpose. Use one detail from EACH text.",starter:"The council writes to ... In contrast, the newspaper ... A detail that shows this is ...",guide:"One tries to persuade; the other informs by describing the proposal and scheduling considerations."},
  {id:"hw2",prompt:"Whose perspective is missing from both texts? Explain one thing that person might want to know.",starter:"One perspective not directly included is ... This person might wonder ...",guide:"Possible people: the principal, playground supervisors, teachers, parents, or students who prefer the current schedule."},
  {id:"hw3",prompt:"Write a respectful 5–6 sentence persuasive paragraph about whether recess should be longer. State your opinion, two reasons and a conclusion.",starter:"I believe ... First ... Another reason ... Therefore ...",guide:"Include a claim, two relevant reasons and a respectful conclusion."}
 ]
};
window.AARAV_CH2_DATA={lessons,words,skills,videos,guide,texts,compareQuestions,finalQuiz,homework};
})();