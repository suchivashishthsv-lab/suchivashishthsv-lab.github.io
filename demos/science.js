"use strict";
choose({
  index:1, name:"Predict", title:"Which bag will collect more droplets?",
  help:"Choose a hypothesis before you watch. You can change your prediction.",
  options:[
    ["The bag around the leaves", "You expect the leaves to add moisture. Look for a difference between the bags after an hour."],
    ["The bag around the bare twig", "You expect more droplets without leaves. Compare the inside of each bag at the end."],
    ["Both bags will collect the same amount", "You expect the leaves to make no difference. Compare the droplets in both bags."]
  ],
  nextLabel:"See the experiment", next:observe
});
function observe(prediction) {
  byId("setup").hidden=true;
  byId("visual-label").textContent="Watch and compare";
  byId("experiment").hidden=false;
  const video=document.querySelector("video");
  video.play().catch(()=>{ /* Native controls and the transcript remain available. */ });
  choose({
    index:2,name:"Observe",title:"Why include a bag around a bare twig?",
    help:"Watch the simulation or read the result. Think about what would be harder to tell with only one bag.",
    options:[
      ["To keep the leafy branch dry", "The bags are separate. How could you tell whether the air alone could have produced those droplets?"],
      ["To compare moisture with and without leaves", "Exactly. The bare twig gives us a comparison. The extra droplets in the leafy bag support the idea that leaves release water. " + (prediction===0?"That matches your prediction.":"You can now revise your prediction using evidence.")],
      ["To give the twig less light", "Both bags get the same light. Keeping that condition equal helps us test the effect of leaves."]
    ],
    right:1, nextLabel:"Explain the result", next:explain
  });
  if(matchMedia("(max-width:790px)").matches) {
    document.querySelector(".source").scrollIntoView({block:"start"});
  }
}
function explain() {
  reflection({
    title:"How did the droplets get inside the bag?",
    help:"Trace the water from the plant into the air. Explain how it became liquid again and use the bare twig as evidence.",
    starter:"The bag around the leaves collected more droplets because…",
    sample:"The roots take up water, which travels through the stem to the leaves. The leaves release water vapor through tiny openings in a process called transpiration. Some vapor cools and condenses into droplets on the bag. The bag around the bare twig has fewer drops, so the leaves likely supplied the extra moisture.",
    checks:["Did you explain how water left the plant?","Did you distinguish transpiration from condensation?","Did you compare both bags?"],
    finish:()=>{
      document.querySelector("video").pause();
      complete("Two changes, one clue","Transpiration moves water from the leaves into the air. Condensation makes the water visible as droplets. The second bag helps us work out where the extra water came from.","ela","Story Studio");
    }
  });
}
