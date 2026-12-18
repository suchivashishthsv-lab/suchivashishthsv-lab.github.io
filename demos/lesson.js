"use strict";
const byId = id => document.getElementById(id);
const task = byId("task");
function putFocus(element) {
  element.focus({preventScroll:true});
  const box = element.getBoundingClientRect();
  if (box.top < 15 || box.bottom > innerHeight - 80) {
    element.scrollIntoView({block:"start"});
  }
}

function step(index, name, title, body, total=3) {
  task.innerHTML = `
    <div class="progress" aria-hidden="true">${Array.from({length:total},(_,i)=>`<span class="${i<index?"filled":""}"></span>`).join("")}</div>
    <p class="label">${name} · ${index} of ${total}</p>
    <h2 id="question" tabindex="-1">${title}</h2>
    ${body}
    <div id="feedback" role="status" class="feedback"></div>
    <div class="tools steps" hidden><button id="next" class="btn" type="button"></button></div>`;
  if (index > 1) putFocus(byId("question"));
}

function feedback(message, tone="") {
  const box = byId("feedback");
  box.className = "feedback " + tone;
  box.textContent = message;
}
function advance(label, handler) {
  const button = byId("next");
  button.parentElement.hidden = false;
  button.textContent = label;
  button.onclick = handler;
  const box = button.getBoundingClientRect();
  if (box.bottom > innerHeight-12) button.scrollIntoView({block:"nearest"});
}
function choose({index, name, title, help, options, right, nextLabel, next, onCorrect}) {
  step(index,name,title,`<p>${help}</p>
    <div class="choices" role="group" aria-labelledby="question">
      ${options.map(([label],i)=>`<button type="button" class="option" aria-pressed="false"><span aria-hidden="true">${String.fromCharCode(65+i)}</span>${label}</button>`).join("")}
    </div>`);
  const optionsUI = task.querySelectorAll(".option");
  optionsUI.forEach((button,i)=>{
    button.addEventListener("click",()=>{
      optionsUI.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      const ok = right == null || i === right;
      feedback(options[i][1],right == null ? "" : ok ? "correct" : "retry");
      if(!ok) {
        if(byId("feedback").getBoundingClientRect().bottom > innerHeight-8) byId("feedback").scrollIntoView({block:"nearest"});
        return;
      }
      if(right != null) {
        button.classList.add("right");
        optionsUI.forEach(b=>b.disabled=true);
      }
      if(onCorrect) onCorrect(i);
      advance(nextLabel,()=>next(i));
    });
  });
}
function reflection({title,help,starter,sample,checks,finish}) {
  step(3,"Explain",title,`
    <div class="tip"><strong>What is the question asking?</strong>${help}</div>
    <label for="answer">Your explanation</label>
    <textarea id="answer" maxlength="1200" placeholder="${starter}" rows="4" autocomplete="off"></textarea>
    <div class="tools">
      <button class="btn" type="button" id="compare">Compare my answer</button>
      <button class="link" type="button" id="example">Show a model answer</button>
    </div>
    <div class="sample" id="model" hidden>
      <strong>One possible answer</strong>
      <p>${sample}</p>
      <strong>Check your reasoning</strong>
      <ul>${checks.map(check=>`<li>${check}</li>`).join("")}</ul>
      <p>Keep your own wording. You can revise your answer above.</p>
    </div>`);
  function reveal() {
    feedback("");
    byId("model").hidden=false;
    byId("example").hidden=true;
    byId("compare").textContent="Revise my answer";
    byId("compare").onclick=()=>{byId("answer").focus()};
    advance("Finish lesson",finish);
    byId("model").scrollIntoView({block:"nearest"});
  }
  byId("answer").oninput=()=>{ if(byId("answer").value.trim()) feedback("") };
  byId("compare").onclick=()=>{
    if(!byId("answer").value.trim()) {
      feedback("Write an explanation first, or choose “Show a model answer” to read one.","retry");
      byId("answer").focus();
      return;
    }
    reveal();
  };
  byId("example").onclick=reveal;
}
function complete(title,message,other,otherTitle) {
  task.innerHTML=`<div class="result"><p class="label">Lesson complete</p>
    <h2 id="question" tabindex="-1">${title}</h2>
    <p>${message}</p>
    <div class="tools"><a class="btn" href="${other}.html">Try ${otherTitle}</a>
    <button type="button" id="retry" class="btn soft">Start again</button>
    <a class="link" href="../#demos">Back to all demos</a></div></div>`;
  byId("retry").onclick=()=>{window.location.reload()};
  putFocus(byId("question"));
}
