(function(){
"use strict";
const c=(label,pattern,add)=>({label,pattern,add});
const r=(criteria,sample,options={})=>({criteria,sample,...options});
const R={
"portal:s1":r([
 c("a prediction about what may happen","predict|expect|foresee|think.*will","Use predict to describe a future event."),
 c("a future event or reason","tomorrow|next|soon|will|because|later|might|probably","Say what you predict will happen, ideally with a clue.")
],"I predict the school garden will bloom soon because it has received plenty of sunshine.",{minimum:8}),
"portal:s2":r([
 c("both texts concern litter in the park","park|litter|trash|rubbish|waste|clean","Explain what the two posters have in common."),
 c("Maya encourages people to act","maya.{0,100}(persuad|volunteer|join|help|clean|encourag|ask)|poster.{0,60}(invitation|join|volunteer)","Explain how Maya's invitation tries to persuade people."),
 c("Rohan explains facts about the problem","rohan.{0,100}(inform|fact|explain|recycl|harm|teach)|fact sheet.{0,100}(inform|explain|recycl|harm)","Explain how Rohan gives information about litter and recycling.")
],"Both Maya's poster and Rohan's fact sheet discuss litter at the park. Maya tries to persuade classmates to join the cleanup, while Rohan informs readers about how litter harms animals and how recycling helps.",{minimum:21}),
"portal:s3":r([
 c("the class worked cooperatively","together|cooperat|teamwork|collaborat|worked as a team|joined forces|helped one another","State your conclusion about how the students worked."),
 c("a supporting event from the ending","volunteer|sorted|bottles|labels|recycl|met at the park|reusable bags|joined the cleanup","Support your conclusion with an event from the final paragraph."),
 c("a link between evidence and conclusion","because|this shows|since|which proves|therefore|so|as a result","Explain how that evidence supports your conclusion.")
],"I conclude that the class worked together successfully because students volunteered to clean the park and sorted bottles by checking recycling labels.",{minimum:16}),
"portal:s4":r([
 c("different perspectives reveal more than one viewpoint","different (view|opinion|perspective)|two (view|side)|more complete|fuller understanding|understand.*(better|both)|see.*different","Explain why hearing different perspectives helps a reader."),
 c("Maya's purpose","maya|poster|persuad|volunteer|join","Mention Maya's approach."),
 c("Rohan's purpose","rohan|fact sheet|inform|explain|recycl|facts","Mention Rohan's approach.")
],"An author might include two perspectives so readers can understand the issue more fully. Maya's poster encourages students to join a cleanup. Rohan's fact sheet explains how litter affects animals and why recycling matters. Together, they show that action and information can both help solve a problem.",{minimum:30}),
"portal:hw1":r([
 c("Dev's disappointment or worry","dev.{0,110}(worri|concern|sad|disappoint|upset|los|quiet|series|close)|dev.*(no place|nowhere)","Explain why Dev disliked the temporary library closure."),
 c("Nia's excitement or optimism","nia.{0,110}(excit|hope|happy|bright|improv|new|chair|welcome)|nia.*(looking forward|positive)","Explain why Nia welcomed the repairs."),
 c("a contrast between the two reactions","but|while|whereas|however|unlike|in contrast|different","Make the difference between their feelings clear.")
],"Dev was disappointed because he would lose his quiet library reading place during the repairs. In contrast, Nia was excited because she imagined brighter spaces and more comfortable chairs when the library reopened.",{minimum:22}),
"portal:hw2":r([
 c("the temporary classroom reading area","classroom|reading corner|reading area|temporary shelf|book corner","State the narrator's solution."),
 c("books and teacher helped continue reading","borrow|books|teacher|classmates|reading|shelf","Give a story detail explaining how the solution worked.")
],"The narrator suggested making a temporary reading corner in the classroom. The teacher agreed, and the students borrowed books and made a small shelf, so they could keep reading while the library was repaired.",{minimum:21}),
"portal:hw3":r([
 c("a respectful request for a school improvement","should|please|could|recommend|request|consider|hope|suggest|would","Clearly ask the principal for one specific improvement."),
 c("one supporting reason","because|first|help|benefit|improve|safer|learn|focus","Give a first reason why your idea would help."),
 c("another supporting reason","second|also|another|additionally|moreover|furthermore|as well","Add a different second reason."),
 c("a closing appeal","therefore|hope|please consider|thank you|in conclusion|this would|for these reasons","End with a respectful conclusion.")
],"Dear Principal, I believe our school should add a quiet reading corner. First, it would help students concentrate during independent reading. Second, it would give everyone a comfortable place to enjoy books. The space could be created using a shelf and a few cushions. I hope you will consider this improvement because it would benefit many students.",{minimum:38}),
"chapter1:gw1":r([
 c("a shared garden improves its neighborhood","garden.{0,100}(neighbor|community|improv|help|bring|benefit)|community.{0,100}garden","State the central idea about the garden's impact."),
 c("a benefit for animals or the environment","pollinat|bees|butterfl|wildlife|birds|habitat|less water|conserv|native plant","Include one environmental benefit from the text."),
 c("a benefit for people","friend|famil|neighbor|team|share|recip|learn|food|volunteer|connection","Include a different detail about how people benefited.")
],"The passage explains how neighbors transformed an unused lot into a garden that helped the whole community. Native flowers gave bees and butterflies food, and families worked together, learned new skills, and shared fresh vegetables.",{minimum:27}),
"chapter1:gw2":r([
 c("an effect on people","neighbor|famil|people|friend|children|learn|shared|recipe|fresh food","Explain how the garden affected people."),
 c("an effect on wildlife","wildlife|birds|bees|butterfl|pollinat|habitat|insects","Explain how the garden helped animals."),
 c("comparison or distinction","while|whereas|in contrast|unlike|both|different|on the other hand|but","Compare the two effects."),
 c("details grounded in the passage","native flower|habitat|recipe|rainwater|compost|volunteer|harvest|garden","Use facts from the story rather than a guess.")
],"For people, the garden became a place to make friends, learn gardening, and share fresh food. In contrast, bees and butterflies gained a habitat and food from the native flowers. The passage says neighbors traded recipes and worked together, while the plants supported pollinators.",{minimum:32}),
"chapter1:ww1":r([
 c("water-saving methods at school","drip|irrigat|sprinkler|rain barrel|collect rain|conserv.*water","Identify the practical water-saving idea."),
 c("evidence about how methods worked","near.*root|pathway|healthy plants|used less water|rainwater|watering|root","Support that first idea with a text detail."),
 c("students share conservation lessons","poster|famil|community|other class|teach|share|students.*learn","Identify and support the second idea about sharing knowledge.")
],"One main idea is that students can conserve water with practical solutions: they used drip irrigation near plant roots and collected rainwater. A second main idea is that students can teach others to save water; they created posters with tips for families.",{minimum:29}),
"chapter1:ww2":r([
 c("the problem of wasted sprinkler water","sprinkler|wast|pathway|water landed|water problem","Explain the original problem."),
 c("drip irrigation or rain collection solved it","drip|irrigat|rain barrel|collect|water near.*root|watering system","Describe a solution tried by the students."),
 c("water saved and plants stayed healthy","less water|saved water|plants.*healthy|healthier|reduced.*water|conserv","Describe the result."),
 c("connection or evidence","because|as a result|then|so|therefore|paragraph|text|this showed","Explain how the solution addressed the problem.")
],"The school sprinklers wasted water by spraying pathways instead of roots. Students tested drip irrigation and a rain barrel to collect water. After the changes, the plants stayed healthy while the garden used less water.",{minimum:28}),
"chapter1:hw1":r([
 c("the mobile library improved access to books","mobile library|traveling library|van.*book|library.*famil|library.*access","Write a complete main idea about the traveling library."),
 c("how volunteers brought books to families","volunteer|donat|van|parks|stops|weekend|sat","Give one detail about how the mobile library worked."),
 c("a second distinct benefit","borrow|share|read|community|young|language|exchange|family|parent","Give another supporting detail about what families could do.")
],"A mobile library helped families reach books and reading opportunities without a long trip. Volunteers filled an old van with donated books and stopped near parks each Saturday. Children borrowed books while families shared their favorite stories.",{minimum:29}),
"chapter1:hw2":r([
 c("the distance problem","far|distance|long bus|difficult to reach|away from.*library|no nearby library","State why families needed help getting books."),
 c("the mobile van solution","van|mobile|travel|converted|stops|visits|park","Describe what volunteers created."),
 c("an actual detail about access","donat|borrow|books|community center|weekend|languages|shelf","Explain how families used the new library.")
],"Many families lived too far from the public library to visit easily. Volunteers converted an old van into a mobile library and filled it with donated books. Each Saturday, the van visited parks and community centers so children could borrow books nearby.",{minimum:28}),
"chapter1:evidencewrite":r([
 c("central idea about garden benefits","garden.{0,100}(help|improv|benefit|neighbor|community)|neighbor.*garden","State the garden passage's main idea."),
 c("specific evidence","pollinat|bees|native flower|water|recipe|volunteer|friends|harvest|rainwater","Cite one concrete detail from the garden passage."),
 c("why the evidence matters","because|this shows|so|therefore|which means|as a result|proves","Explain why that detail supports your answer.")
],"The garden helped the neighborhood by bringing people together and supporting nature. The passage describes neighbors sharing recipes and planting native flowers for pollinators. These details show that the project benefited people as well as wildlife.",{minimum:28}),
"chapter1:word_sentences":r([
 c("first vocabulary sentence","[a-z].{6,}[.!?]","Write a complete sentence using a new word."),
 c("more than one example","[.!?].{4,}[.!?]","Write additional sentences with different vocabulary."),
 c("three vocabulary words","initiative|transform|habitat|pollinator|conserve|sustainable|evidence|interpret|essential|resilient","Use words from the lesson vocabulary in appropriate contexts.")
],"The class began an initiative to plant flowers. Native plants provide a habitat for butterflies. We should conserve water by turning off the tap.",{minimum:19}),
"chapter1:hwvocab":r([
 c("initiative used as a plan or action","initiative|project|plan|started","Use initiative in a sentence about a new action."),
 c("essential used as necessary","essential|necessary|needed|important","Use essential to describe something necessary."),
 c("resourceful used as creative problem-solving","resourceful|creative|solution|solve|find a way","Use resourceful in a sentence about solving a problem.")
],"The student council started an initiative to save water. Clean water is essential for healthy plants. Our resourceful classmates used an old box to make a book shelf.",{minimum:22}),
"chapter2:wr1":r([
 c("purpose is to persuade","persuad|convinc|encourag|ask|urge|request|recommend","Identify the letter's primary purpose."),
 c("request for morning reading time","quiet read|reading break|read.*morning|fifteen minutes|15 minutes|trial|try.*schedule","Mention what the author asks the principal to do."),
 c("a reason the writer gives","busy evenings|help.*focus|settle|peaceful|everyone.*chance|books|access|before class","Give a second detail explaining why the proposal could help.")
],"The writer's main purpose is to persuade the principal to try a fifteen-minute quiet reading period before lessons. The letter directly asks for a one-month trial and explains that students with busy evenings would get a chance to read at school.",{minimum:30}),
"chapter2:wr2":r([
 c("a respectful request or suggestion","please|could|would|hope|consider|should|suggest|believe","Keep the tone respectful and persuasive."),
 c("a relevant new benefit or reason","read|focus|calm|learn|peaceful|improv|vocabular|time|enjoy|relax","Give a reason the reading break would help."),
 c("a complete persuasive sentence","because|so|allow|help|benefit|improve|would","Link the recommendation to the benefit.")
],"Please consider this reading break because it could help students improve their vocabulary and feel calmer before their first class.",{minimum:16}),
"chapter2:wr3":r([
 c("the letter tries to persuade","letter.{0,120}(persuad|ask|request|convinc|principal|reading break)|persuad.{0,100}letter","Explain why the reading-break letter was written."),
 c("the bee article informs","bee.{0,120}(inform|fact|explain|dance|communicat|teach)|article.{0,120}(inform|fact|explain)","Explain how the bee article teaches facts."),
 c("difference in language and tone","while|whereas|but|difference|in contrast|polite|request|factual|neutral|scientific","Compare the types of language the authors use.")
],"The reading-break letter tries to persuade the principal to change the schedule, using a polite request and reasons. In contrast, the bee article informs readers about how honeybees communicate, using factual explanations of the waggle dance.",{minimum:29}),
"chapter2:wr4":r([
 c("third-person narrator uses she or a character's name","riya|she|her|he|his","Use third-person pronouns or a character name."),
 c("Riya checks the case and the medal is missing","check|display|case|medal|missing|gone|absent","Keep the original situation and important events."),
 c("Riya's worry or memory","worr|nervous|stomach|remember|placed|shelf|rehears","Preserve the character's feelings or memory.")
],"Riya checked the display case one last time before the sports assembly. The silver medal her class had won was missing. Her stomach tightened because she remembered placing it on the middle shelf after yesterday's rehearsal.",{minimum:28}),
"chapter2:wr5":r([
 c("both versions share the same missing-medal events","medal|display case|search|found|art teacher|assembly","Describe an event that stays the same."),
 c("first person uses I and my","first person|uses i|uses my|the narrator|from inside|own feelings","Explain the first-person narration."),
 c("third person uses Riya/she/her","third person|riya|she|her|outside narrator|name","Explain the third-person narration."),
 c("comparison","while|but|different|same|unlike|in contrast|whereas","Make clear what changes and what stays the same.")
],"Both stories describe a student finding her class medal missing and then locating it in the art room. In the first version, the student narrates with I and my. In the second, an outside narrator calls her Riya and uses she and her, although the events are the same.",{minimum:34}),
"chapter2:hw1":r([
 c("the student council persuades","council.{0,120}(persuad|request|ask|convinc|longer recess|trial)|letter.{0,110}(persuad|request|ask)","Explain why the council writes its letter."),
 c("the newspaper informs","newspaper.{0,130}(inform|report|explain|facts|schedule|timetable|summar)|report.{0,110}(inform|facts)","Explain why the newspaper reports on the proposal."),
 c("supporting details from both sources","ten minute|10 minute|trial|two weeks|physical|teamwork|timetable|lunch|schedule|teacher","Give at least one specific detail from EACH source.")
],"The student council writes to persuade the principal to trial ten extra minutes of recess, explaining that outdoor play encourages physical activity and teamwork. The school newspaper instead informs readers about the proposal and notes that teachers must consider lunch and class timetables.",{minimum:33}),
"chapter2:hw2":r([
 c("a missing stakeholder or point of view","principal|teacher|playground|supervisor|parent|families|students|staff","Name one person whose own views are not directly quoted."),
 c("a specific question or concern","wonder|ask|know|how|whether|concern|schedule|time|safety|play|lunch|lesson|supervis","Explain what this person may want to know."),
 c("relationship to the recess decision","recess|break|longer|ten minutes|schedule|school|proposal","Connect their question to the proposal.")
],"The principal's perspective is missing because neither text quotes their own opinion. The principal might want to know whether adding ten minutes of recess would affect class timetables or whether enough adults could supervise students safely.",{minimum:26}),
"chapter2:hw3":r([
 c("states a clear position about recess","recess|break|longer|minutes|shorter|keep","State whether you support or oppose longer recess."),
 c("first supporting reason","because|first|benefit|health|play|exercise|focus|time","Give one reason for your position."),
 c("second distinct reason","second|another|also|furthermore|moreover|additionally|plus","Add a different supporting reason."),
 c("respectful conclusion","therefore|in conclusion|please|consider|hope|for these reasons|thank","Finish with a respectful request or conclusion.")
],"I believe our school should add ten minutes to recess. First, students would have more time to move and play after sitting in class. Second, a longer break could help classmates practice teamwork and return to lessons feeling refreshed. We could try the change for two weeks and see how it works. I hope our principal will consider this improvement.",{minimum:39}),
"chapter2:compare1":r([
 c("Lena interprets the comment as criticism","lena.{0,135}(hurt|critic|disappoint|upset|negative|stung|thought.*bad)","Explain how Lena felt about the comment."),
 c("Omar intends interest, not criticism","omar.{0,135}(interest|unusual|different|didn't mean|did not mean|positive|admire|curious)","Explain what Omar actually meant."),
 c("a comparison or evidence","but|while|whereas|however|in contrast|misunderstand|different|comment|sky","Show how the two accounts differ.")
],"Lena felt hurt because she thought Omar's comment about the dark blue sky was criticism. Omar, however, meant that the sky looked unusual and interesting. Reading both accounts shows how the same words can be understood differently.",{minimum:29}),
"chapter2:compare2":r([
 c("third person Riya or Lena/she","lena|she|her|omar|he|his","Use third-person names or pronouns."),
 c("the mural reveal or audience","mural|curtain|assembly|sky|audience|paint|stage","Keep an event from the original accounts."),
 c("accurate perspective on the comment","comment|unusual|hurt|interest|thought|whisper|criticism|spoke","Retell the comment or its effect without using I as narrator.")
],"Lena stood near the stage as the curtain opened and the audience admired the mural. She heard Omar call the dark blue sky unusual and felt hurt because she thought he was criticizing her art.",{minimum:23}),
"chapter2:guidewrite":r([
 c("persuasive example","please|should|join|help|try|consider|let's|we must","Write a sentence meant to convince or request."),
 c("informative example with a fact","is|are|can|needs|contains|helps|because|facts|scientists|water|plants","Write a sentence that gives a relevant fact."),
 c("entertaining example with an event","sudden|dragon|laughed|ran|smiled|danced|once|story|adventure|surprise|funny","Write a sentence that begins an interesting story or describes an enjoyable event.")
],"Persuade: Please help us plant trees in the schoolyard. Inform: Trees provide shade and absorb carbon dioxide. Entertain: A curious fox leapt into the garden and accidentally knocked over a bucket of paint!",{minimum:26}),
"chapter2:finalwrite":r([
 c("purpose means why the author writes","purpose|why.*writ|writer.*goal|persuad|inform|entertain","Explain the author's purpose."),
 c("point of view means who tells the story","point of view|narrator|who tells|first person|third person|perspective","Explain narrative point of view."),
 c("clear distinction or comparison","while|but|different|whereas|in contrast|not the same|on the other hand","Make the difference between the concepts clear.")
],"An author's purpose tells why the writer created the text, such as to persuade, inform, or entertain. A narrator's point of view tells who is telling the story. For example, a first-person narrator uses I, while a third-person narrator often uses she or he.",{minimum:34})
};
// December 28: flexible Grade 5 verb tense and evidence-based writing rubrics.
Object.assign(R,{
"dec28:d28s1w1":r([
 c("a clearly past action","yesterday|last|earlier|before|ago|walked|played|read|practiced|visited","Give one completed past action with a matching time clue."),
 c("a present habit or fact","every|usually|often|daily|each|now|currently|practice|read|play|walk","Write a present-tense habit or fact."),
 c("a future plan with an appropriate verb","tomorrow|next|will |going to|later|soon|future","Add one future action using will + the base verb or another correct future expression.")
],"Yesterday, I walked to the park with my sister. Every Sunday, we play football there. Tomorrow, we will visit the park again.",{minimum:19}),
"dec28:d28s2w1":r([
 c("a past-time context","yesterday|last night|last sunday|last friday|before|earlier|ago","Set your story in a past time."),
 c("one irregular past form","went|saw|ate|took|brought|wrote|found|ran|met|caught|bought|told|made|gave|came","Use an irregular past verb rather than a made-up -ed ending."),
 c("additional irregular past verbs","went.{2,}(saw|took|brought|wrote|found|ran|ate)|saw.{2,}(went|took|brought|made|gave)|took.{2,}(saw|went|brought|wrote)|\b(went|saw|took|brought|wrote|found|ran|ate|caught|bought|told|made|gave|came)\b.{10,}\b(went|saw|took|brought|wrote|found|ran|ate|caught|bought|told|made|gave|came)\b","Include at least three different irregular past verbs, not the same one repeated."),
 c("connected sentences about an event","then|after|later|first|finally|and|while|because","Link the events into a short story rather than a word list.")
],"Yesterday, I went to the zoo with my cousin. We saw a sleeping lion. My cousin brought a camera, and I took a photo. Later, we ate lunch together.",{minimum:26}),
"dec28:d28s3w1":r([
 c("an example of simple tense","every day|every week|usually|daily|i play|i read|i walk|simple","Show a completed action or a habit with a simple-tense verb."),
 c("an ongoing action using be and -ing","am \w+ing|is \w+ing|are \w+ing|was \w+ing|were \w+ing|will be \w+ing|progressive","Use am/is/are/was/were + an -ing form for an action in progress."),
 c("a comparison of the meaning","while|whereas|but|in contrast|habit|ongoing|happening now|in progress|different","Explain how a simple action differs from an ongoing action.")
],"Simple present describes a habit: I read every evening. Present progressive shows an action happening right now: I am reading a new mystery book.",{minimum:23}),
"dec28:d28s4w1":r([
 c("present perfect with have or has","have (finished|completed|written|done|read|eaten)|has (finished|completed|written|done|read|eaten)","Include have or has followed by a past participle."),
 c("past perfect with had","had (finished|completed|written|done|read|eaten|studied)","Include had followed by a past participle and a past-time reference."),
 c("future perfect with will have","will have (finished|completed|written|done|read|eaten|studied)","Include will have followed by a past participle with a future deadline."),
 c("appropriate reference times","before|by tomorrow|by next|when|yesterday|today|already|by friday|by monday","Show when each completion happened.")
],"I have finished today's reading assignment. Before the class began yesterday, I had completed my notes. By tomorrow evening, I will have finished my grammar homework.",{minimum:27}),
"dec28:d28s5w1":r([
 c("correct past tense for walked","walked|went to the library","Change walk to walked because the event happened last Sunday."),
 c("correct past tense for chose","chose|selected|picked","Change choose to chose (or a suitable past-tense synonym)."),
 c("correct past sequence for read","read it|was reading it","Describe the reading in a suitable past-tense form."),
 c("explanation of grammar changes","because|past|yesterday|last sunday|tense|completed","Explain why at least two tense changes fit the time clue.")
],"Corrected paragraph: Last Sunday, I walked to the library, chose a book, and read it on the way home. I changed walk to walked because all events happened last Sunday. I changed choose to chose because choose is an irregular verb whose past form is chose.",{minimum:33}),
"dec28:d28s6w1":r([
 c("a clear completed past event","last|yesterday|started|made|visited|collected|wrote|built|painted|prepared","Describe an event that already happened."),
 c("a correct ongoing action","was \w+ing|were \w+ing|am \w+ing|are \w+ing|while|progressive","Include a progressive-tense action with the correct helping verb."),
 c("a future plan","will |going to|tomorrow|next week|later|by friday","Describe something that has not happened yet."),
 c("an explanation of the tense shift","because|the time changes|past|future|happened|not yet|timeline","Explain why your verbs change tense when the time changes.")
],"Last week, our class began a science project about plants. We collected seeds and prepared small pots. While I was writing labels, my friend was adding soil. Tomorrow, we will put the pots near a window. Next week, we will measure the seedlings. The tense changes because I describe past actions and plans that have not happened yet.",{minimum:43}),
"dec28:d28hw1":r([
 c("past tense went","went to|travelled to|walked to|visited the library","Correct go to an appropriate past form."),
 c("past tense found","found a book|chose a book|selected a book","Correct find to found or an accurate past-tense equivalent."),
 c("reading in the past","read it|were reading|was reading","Describe reading as a past action."),
 c("reason for corrections","because|past|yesterday|time clue|consistent|tense","Explain why the verb forms were changed.")
],"Corrected paragraph: Yesterday, we went to the library, found a book, and read it together. I changed go to went and find to found because both actions happened yesterday. I also changed reading to read so the verb tenses agree.",{minimum:27}),
"dec28:d28hw2":r([
 c("present perfect have or has + participle","have (finished|completed|done|read|written|made)|has (finished|completed|done|read|written|made)","Describe one task completed today with have/has + the past participle."),
 c("future perfect will have + participle","will have (finished|completed|done|read|written|made)","Describe one task that will be complete by a future deadline using will have."),
 c("clear time clues","today|already|this morning|next week|by friday|by the end|tomorrow","Give the time frame for both actions.")
],"Today, I have completed my spelling practice. By the end of next week, I will have finished my reading challenge.",{minimum:19}),
"dec28:d28hw3":r([
 c("several past-tense events","last|yesterday|wrote|made|walked|started|collected|prepared|visited|checked","Describe a short series of finished events."),
 c("a future action with a time clue","tomorrow|next|will |going to|by friday|later","Include a future plan with a clear time reference."),
 c("a sensible tense-change explanation","because|time|future|past|not yet|shift|different","Explain that the tense changes because the event time changes."),
 c("a logical sequence","first|then|after|while|next|finally|and|when","Connect the sentences into a coherent story.")
],"Last Friday, our class prepared a display about animals. I wrote short captions, and my friends drew pictures. We checked the facts and arranged the posters. Tomorrow, we will show the display to our principal. This shift to future tense makes sense because the presentation will happen tomorrow.",{minimum:35})
});

window.SuchiRubrics=R;
})();