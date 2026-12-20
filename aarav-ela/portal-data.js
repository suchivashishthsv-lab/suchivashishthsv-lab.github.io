(function(){
"use strict";
const q=(id,prompt,choices,answer,why,hint)=>({id,prompt,choices,answer,why,hint});
const w=(id,prompt,ask,sample,checks)=>({id,prompt,ask,sample,checks});
const todayWords=[
 {word:"predict",chunks:["pre","dict"],meaning:"to make a smart guess about what comes next",remember:"Pre means before. End with d-i-c-t.",example:"I predict our class will enjoy the story."},
 {word:"compare",chunks:["com","pare"],meaning:"to notice how two things are alike or different",remember:"Say it in two spelling chunks: com • pare.",example:"We compare two narrators' ideas."},
 {word:"evidence",chunks:["evi","dence"],meaning:"facts or details that support an answer",remember:"The last chunk is d-e-n-c-e, not d-a-n-c-e.",example:"I used evidence from paragraph two."},
 {word:"perspective",chunks:["per","spec","tive"],meaning:"a person's way of seeing or understanding a situation",remember:"Say three chunks: per • spec • tive.",example:"The two children had different perspectives."},
 {word:"conclude",chunks:["con","clude"],meaning:"to decide after thinking about the information",remember:"The last chunk is c-l-u-d-e.",example:"I conclude that the garden helped neighbors."}
];
const reading={
 title:"The Posters That Told Different Stories",
 intro:"Original Grade 5 fiction and informational writing",
 paragraphs:[
 "On Monday, Aarav's class discovered that the small park near their school was full of wrappers and plastic bottles. Maya wanted to organize a cleanup immediately. She made a poster that read, 'Join us on Saturday! Our park needs your help. Every small action matters.' The bright letters and cheerful picture caught everyone's attention.",
 "Rohan also wanted to help, but he preferred explaining the problem first. He created a fact sheet describing how litter can harm animals and how recycling helps keep useful materials out of landfills. His sheet included examples and short definitions rather than an invitation to attend.",
 "When the class displayed both pages, students reacted differently. Some felt inspired by Maya's urgent message, while others appreciated Rohan's clear facts. Aarav noticed that the posters described the same problem but had different purposes.",
 "On Saturday, classmates met at the park with gloves and reusable bags. Maya smiled when she saw so many volunteers. Rohan was pleased that several students had checked recycling labels before sorting the bottles. Together, their different approaches helped the class act thoughtfully."
 ]};
const homeworkStory={
 title:"A Surprise for the School Librarian",
 intro:"Original Grade 5 narrative",
 paragraphs:[
 "When Mrs. Lopez announced that the school library would close for a week of repairs, Dev sighed. He had planned to finish a mystery series there. His friend Nia, however, thought the repairs were exciting. She imagined comfortable chairs and a brighter reading corner.",
 "I watched both friends argue politely about the change. Dev worried that there would be nowhere quiet to read, while Nia pictured a library that would welcome more students. I suggested that the class create a temporary reading area in our classroom.",
 "Our teacher liked the idea. We borrowed books, organized a small shelf and invited classmates to recommend stories. By Friday, Dev was reading happily again. Nia had made a colorful sign for the new book corner. Both students realized that a problem can lead to a useful solution."
 ]};
const ixl={
 prefix:{label:"Words with pre-",url:"https://www.ixl.com/ela/grade-5/words-with-pre"},
 roots:{label:"Use Greek and Latin roots as clues",url:"https://www.ixl.com/ela/grade-5/use-greek-and-latin-roots-as-clues-to-the-meanings-of-words"},
 suffix:{label:"Sort words with shared prefixes and suffixes by meaning",url:"https://www.ixl.com/ela/grade-5/sort-words-with-shared-prefixes-and-suffixes-by-meaning"},
 context:{label:"Use context to identify a word's meaning",url:"https://www.ixl.com/ela/grade-5/use-context-to-identify-the-meaning-of-a-word"},
 purpose:{label:"Identify the purpose of a text",url:"https://www.ixl.com/ela/grade-5/identify-the-purpose-of-a-text"},
 transitions:{label:"Choose the best transition",url:"https://www.ixl.com/ela/grade-5/choose-the-best-transition"}
};
const videos={
 wordParts:{title:"Using Word Parts to Determine Meaning",creator:"Khan Academy · Grade 5",id:"NcrsPIv6NdI",desc:"Prefixes, roots and suffixes (about 4 minutes)."},
 purpose:{title:"Mini Lesson: Author's Purpose",creator:"Inspire Me, ASAP",id:"QM6K6INTasY",desc:"Persuade, inform and entertain (PIE)."}
};
const classwork=[
 {id:"garden",icon:"🌱",name:"Word garden",sub:"Find meanings and clues",intro:"Use definitions and surrounding sentences to learn what a word really means.",ixl:"prefix",questions:[
 q("g1","The prefix pre- in preview and predict usually means…",["before","without","again","under"],0,"Pre- usually means before. A preview happens before the full showing.","Think of what happens before a movie begins."),
 q("g2","The class saw dark clouds and predicted rain. Which meaning of predicted fits?",["made a sensible guess","forgot a fact","changed the weather","wrote a recipe"],0,"A prediction uses available clues to suggest what may happen next.","The dark clouds give a clue."),
 q("g3","Which detail is the strongest evidence that the garden helped wildlife?",["Butterflies visited the new flowers.","The gate was painted blue.","Students liked recess.","A bench was near the garden."],0,"Butterflies visiting flowers directly shows a wildlife benefit.","Evidence must directly prove the claim."),
 q("g4","Two reports describe the same event in different ways. Which word describes each person's way of seeing it?",["perspective","recess","conclusion","spelling"],0,"Perspective is a person's way of viewing or understanding something.","The word begins with per-."),
 q("g5","After reading clues from three paragraphs, Priya reaches a decision. What does she do?",["conclude","wander","copy","delay"],0,"To conclude is to decide after considering information.","Look for a word about reaching a decision.")
 ]},
 {id:"builder",icon:"🧩",name:"Word builder",sub:"Put parts together",intro:"A prefix comes before a base word. Not every spelling chunk is a prefix, so check the meaning.",video:"wordParts",ixl:"roots",questions:[
 q("b1","Add the prefix re- to read. Which word means read again?",["reread","unread","reading","reader"],0,"Re- means again, so reread means read again.","Think: re = again."),
 q("b2","Which word means 'before a scheduled view or showing'?",["preview","review","misview","viewless"],0,"Pre- means before; a preview takes place before the main event.","Think: pre + view."),
 q("b3","Which word means 'under the water'?",["underwater","overwater","waterless","rewater"],0,"The prefix under- describes a position below something.","Which prefix means below?"),
 q("b4","To write something again is to…",["rewrite","unwrite","prewrite","writeful"],0,"The prefix re- adds the meaning again.","Which word begins with the prefix for again?"),
 q("b5","Which word means 'understand something incorrectly'?",["misunderstand","understandable","overstand","restand"],0,"Mis- can mean wrongly, so misunderstand means to understand incorrectly.","The prefix mis- signals wrong or incorrect.")
 ]},
 {id:"endings",icon:"🌿",name:"Word endings",sub:"Study suffixes",intro:"A suffix attaches to the end of a base word. It can change a word's meaning or how it works in a sentence.",ixl:"suffix",questions:[
 q("e1","Which word means 'full of hope'?",["hopeful","hopeless","hopement","hopeable"],0,"The suffix -ful means full of, making hopeful the best choice.","Think what -ful adds."),
 q("e2","Which word means 'without care'?",["careless","careful","caring","carement"],0,"-less means without, so careless means without enough care.","Find the suffix meaning without."),
 q("e3","Add -ment to enjoy. Which is spelled correctly?",["enjoyment","enjoymant","enjoymend","enjoymint"],0,"Enjoyment is correctly spelled with the suffix -ment.","Say en-joy-ment carefully."),
 q("e4","Which word names the act of protecting something?",["protection","protectful","protectless","protectable"],0,"Protection names the act or state of protecting.","Think of the noun formed with -ion."),
 q("e5","Which sentence uses prediction correctly?",["Her prediction about rain came true.","She predictioned the door.","They were predictionly late.","He predictful his friend."],0,"Prediction is a noun naming a forecast or informed guess.","Look for the word used as a noun.")
 ]},
 {id:"reading",icon:"🦉",name:"Reading detective",sub:"Find what the writer means",intro:"Read the passage, then look at each author's message and the supporting evidence.",passage:"reading",video:"purpose",ixl:"purpose",questions:[
 q("r1","What is Maya's main purpose in her poster?",["persuade classmates to volunteer","explain how plastic is made","tell a fantasy story","describe a textbook"],0,"Her poster asks classmates to join the cleanup and encourages action.","Notice 'Join us on Saturday!'"),
 q("r2","What is Rohan's main purpose in the fact sheet?",["inform readers about litter and recycling","make everyone laugh","sell reusable bags","announce a prize"],0,"He explains the problem with facts and definitions.","He provides information instead of an invitation."),
 q("r3","Which detail supports the idea that both approaches were helpful?",["Volunteers attended and checked recycling labels.","The posters were displayed on Monday.","Maya used bright letters.","The park had a gate."],0,"Students took action and also sorted materials carefully.","Find a result showing action plus knowledge."),
 q("r4","What can Aarav conclude from the two posters?",["Authors can write about one topic for different purposes.","Only colorful posters are useful.","All writers use the same tone.","Facts are never persuasive."],0,"One poster persuaded; the other informed readers about the same problem.","Compare why Maya and Rohan wrote."),
 q("r5","Which is the best objective summary of the passage?",["A class used an invitation and a fact sheet to organize a thoughtful park cleanup.","Maya made the world's best poster.","Rohan should never use facts.","The park had a wonderful gate."],0,"It covers the problem, differing approaches and outcome without opinion.","Include the action and key result, not a personal opinion.")
 ]},
 {id:"meaning",icon:"🌈",name:"Meaning match",sub:"Choose the best meaning",intro:"Look for context clues rather than guessing from a single familiar word.",ixl:"context",questions:[
 q("m1","The clues helped Neel conclude that rain was coming. Conclude means…",["reach a decision","begin a dance","give a gift","paint a picture"],0,"Neel reaches a decision using information.","Which meaning comes at the end of thinking?"),
 q("m2","Sam and Jo compare two versions of the story. Compare means…",["look for similarities and differences","erase both stories","write from memory","read only the titles"],0,"Comparing means examining what is alike and different.","Think about two stories side by side."),
 q("m3","Which word best completes the sentence: 'Use text _____ to support your answer'?",["evidence","sunlight","pavement","furniture"],0,"Text evidence supplies details that support an explanation.","Think: facts from the passage."),
 q("m4","The narrator's perspective affects which details she notices. Perspective means…",["a way of viewing a situation","a list of supplies","a type of flower","a spelling error"],0,"Point of view or perspective changes how events are interpreted.","Remember the two poster writers.")
 ]},
 {id:"sentence",icon:"✏️",name:"Sentence studio",sub:"Write with detail and clarity",intro:"Each question has a blue help box, answer checker and revision area. Write full sentences.",ixl:"transitions",writing:[
 w("s1","Write one complete sentence using predict.","(What is the question asking?) Use predict correctly to make a reasonable guess about a future event.","I predict that it will rain because dark clouds are moving in.",[["predict"],["because","will","tomorrow","next","soon"]]),
 w("s2","Compare Maya's poster and Rohan's fact sheet in TWO sentences.","(What is the question asking?) Explain one similarity and one difference between the two texts. Use evidence from the passage.","Both posters discuss litter in the park. Maya tries to persuade classmates to help, while Rohan informs them about its effects.",[["maya","poster"],["rohan","fact","sheet"],["persuad","inform","different","whereas","while"]]),
 w("s3","What can you conclude about how the class worked together? Explain your evidence.","(What is the question asking?) State a conclusion and support it with a detail from the final paragraph.","I conclude that the class cooperated well because students volunteered and sorted bottles by reading their recycling labels.",[["class","students","they"],["volunteer","sort","recycl","help"],["because","evidence","shows","paragraph"]]),
 w("s4","Write 3–4 sentences explaining why an author might present two perspectives on one topic.","(What is the question asking?) Explain how different viewpoints help readers understand an event. Give an example from the passage.","An author may show two perspectives to give readers a fuller understanding. Maya wanted people to act, while Rohan wanted them to learn facts. Seeing both helped the class understand how to solve the litter problem.",[["perspective","viewpoint","two"],["maya","rohan","poster"],["inform","persuad","different","understand"]])
 ]}
];
const homework=[
 {id:"hreading",icon:"📖",name:"Reading mission",sub:"Read the librarian story",intro:"Read this new passage carefully before answering.",passage:"homework",ixl:"purpose",questions:[
 q("hr1","What problem worried Dev?",["The library was closing temporarily for repairs.","He lost his shoes.","The teacher canceled a test.","His friend moved away."],0,"Dev was worried he would lose a quiet place to finish his book series.","Reread the first paragraph."),
 q("hr2","How did Nia view the repairs?",["as a chance to improve the library","as a punishment","as a school holiday","as a mystery"],0,"Nia imagined a brighter, more welcoming library.","Find how Nia felt."),
 q("hr3","Which pronoun shows the story's narrator is part of the events?",["I","she","they","it"],0,"The narrator says 'I watched' and 'I suggested,' showing first person.","Look for the narrator's own pronoun."),
 q("hr4","Which statement best compares Dev's and Nia's perspectives?",["Dev feared losing reading time, while Nia anticipated improvements.","Both thought repairs were terrible.","Dev wanted the library closed forever.","Nia didn't like books."],0,"Their different feelings show how one change can seem negative to one person and positive to another.","Compare paragraph 1."),
 q("hr5","What is a reasonable conclusion from the ending?",["Working together helped solve the reading problem.","Nobody wanted to read.","The library never reopened.","Dev became the librarian."],0,"A temporary reading corner solved the immediate problem while repairs continued.","What did their cooperation accomplish?")
 ]},
 {id:"hgrammar",icon:"🔤",name:"Grammar & word parts",sub:"Prefixes, suffixes and sentences",intro:"Review word building and accurate sentence use.",ixl:"roots",questions:[
 q("hg1","The prefix re- in rewrite means…",["again","without","before","under"],0,"Re- adds the meaning again.","Think of reread."),
 q("hg2","Which word is spelled correctly?",["hopeful","hopfull","hopful","hopefull"],0,"Hopeful keeps hope and adds -ful.","Check the base and suffix."),
 q("hg3","Which sentence has correct subject–verb agreement?",["The students compare the stories.","The students compares the stories.","The student compare the stories.","The student comparing stories."],0,"The plural subject students takes compare.","Check whether the subject is singular or plural."),
 q("hg4","Which sentence uses a comma correctly?",["After reading the text, Aarav wrote his answer.","After reading, the text Aarav wrote his answer.","After reading the text Aarav, wrote his answer.","After reading the, text Aarav wrote his answer."],0,"An introductory phrase is followed by a comma.","Find the introductory phrase."),
 q("hg5","Which word means 'full of care'?",["careful","careless","carement","careance"],0,"The suffix -ful means full of.","Care + ful.")
 ]},
 {id:"hwriting",icon:"📝",name:"Writing assignment",sub:"Explain, compare, support",intro:"Write a complete answer and revise it after checking.",writing:[
 w("hw1","Compare Dev's and Nia's reactions to the library closing. Use one detail for each.","(What is the question asking?) Explain how their feelings differ and support both with story details.","Dev felt disappointed because he would lose his usual reading place. Nia felt excited because she imagined a brighter library after the repairs.",[["dev"],["nia"],["worri","disappoint","sad","excite","hope"]]),
 w("hw2","Explain how the narrator helped solve the problem. Use text evidence.","(What is the question asking?) Describe the narrator's idea and explain how it helped the classmates.","The narrator suggested creating a temporary classroom reading area. The teacher agreed, and students borrowed books so they could keep reading.",[["narrator","i","student"],["classroom","temporary","reading area","shelf"],["teacher","books","help","solution"]]),
 w("hw3","Write a short persuasive paragraph asking your principal for one school improvement. Include two reasons and a conclusion.","(What is the question asking?) Persuade respectfully. Clearly state your request, give two reasons, and end with a concluding sentence.","Our school should add a quiet reading corner. First, it would help students focus during independent reading. Second, it would give everyone access to more books. I hope our principal will consider creating this space.",[["school","principal","should","please","request"],["first","because","reason","help","second"],["therefore","hope","consider","so","would"]])
 ]},
 {id:"hreview",icon:"🏆",name:"Homework mini-quiz",sub:"Five review questions",intro:"Finish with a mixed check of today's vocabulary and comprehension.",questions:[
 q("hq1","Which word means 'make an informed guess'?",["predict","compare","conclude","repeat"],0,"Predict suggests what may happen next.","Think about the future."),
 q("hq2","Which phrase best describes evidence?",["details that support an answer","a personal preference","a guess without clues","a story title only"],0,"Evidence is information used to support a claim.","Evidence helps prove a point."),
 q("hq3","A writer tries to convince readers to save water. The primary purpose is to…",["persuade","entertain","list facts only","describe a fictional wizard"],0,"Convincing readers to act is persuasion.","What does the writer want readers to do?"),
 q("hq4","Which pronoun most clearly signals first-person narration?",["I","he","she","they"],0,"The first-person narrator uses I and we.","Who is telling the story?"),
 q("hq5","The ending of the library story suggests that the classmates…",["solved a problem together","stopped reading forever","disliked every change","forgot about books"],0,"The temporary reading corner helped students keep reading.","Recall the useful solution.")
 ]}
];
window.AARAV_PORTAL_DATA={today:"20 December",todayFull:"20 December 2026",words:todayWords,reading,homeworkStory,ixl,videos,classwork,homework};
})();