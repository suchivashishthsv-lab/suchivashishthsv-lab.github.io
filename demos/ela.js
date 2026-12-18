"use strict";
function highlight(id) {
  const phrase=byId(id);
  const mark=document.createElement("mark");
  mark.textContent=phrase.textContent;
  phrase.replaceChildren(mark);
}
choose({
  index:1,name:"Read",title:"What starts the chain of events in this passage?",
  help:"Find the first change that leads to bleaching. Choose the cause, then look for the highlighted sentence in the passage.",
  options:[
    ["Fish lose their shelter.", "That is a possible later effect. Look earlier in the passage for what first stresses the corals."],
    ["The ocean stays unusually warm.", "Yes. Paragraph 2 connects prolonged warmth to stress. The word “when” introduces the condition that starts the chain."],
    ["The corals turn white.", "Pale color is what the author is trying to explain. What changes before the coral loses color?"]
  ],
  right:1,onCorrect:()=>highlight("evidence-heat"),
  nextLabel:"Find the evidence",next:evidence
});
function evidence() {
  choose({
    index:2,name:"Find evidence",title:"Which detail connects coral stress to the loss of color?",
    help:"Look for the missing step between warmer water and paler coral.",
    options:[
      ["“The stress may cause them to expel the algae that help feed them.”","Exactly. The coral loses the algae that give it color. The phrase “may cause” signals the link between the events."],
      ["“Tiny animals called corals build reefs.”","This explains what a reef is. Look for a detail about what corals lose when stressed."],
      ["“Repeated heat events make recovery harder.”","This describes what can happen after bleaching. Find a sentence that explains the color change itself."]
    ],
    right:0,onCorrect:()=>highlight("evidence-loss"),nextLabel:"Write an explanation",next:explain
  });
}
function explain(){
  reflection({
    title:"Why does the author use cause and effect?",
    help:"Link the warmer water, the algae and the coral’s color. Then explain what this order helps the reader understand.",
    starter:"The author starts with warmer water because…",
    sample:"The author follows a chain of events so we can see how warming water changes a reef. Heat can stress corals and cause them to lose the algae that provide much of their color. This explains why they look pale and why fish might eventually lose shelter if the reef breaks down.",
    checks:["Did you connect the cause to at least two effects?","Did you use a detail from the passage?","Did you explain what this structure helps the reader understand?"],
    finish:()=>complete("You traced the evidence.","A cause-and-effect structure helps a reader follow the steps from an initial change to its consequences. Words such as “when” and “cause” point to those links.","math","Math Quest")
  });
}
