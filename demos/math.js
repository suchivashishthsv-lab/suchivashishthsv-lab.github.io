"use strict";
// The coordinate grid and practice pair come from the Math Quest slope lessons.
function slopeGrid(g,selected=[]){
 const pts=g.interactive?selected:g.points, u=n=>190+n*26, v=n=>190-n*26;
 let grid='',marks='',segment='',rise='',dots='';
 for(let t=-6;t<=6;t++){
  grid+=`<path d="M${u(t)} 34V346M34 ${v(t)}H346" stroke="${t===0?'#414767':'#dce3f0'}" stroke-width="${t===0?1.8:1}"/>`;
  marks+=`<text x="${u(t)}" y="365" text-anchor="middle">${t}</text><text x="24" y="${v(t)+5}" text-anchor="end">${t}</text>`;
 }
 if(pts.length===2){
  let [[x,y],[X,Y]]=pts,dx=X-x,dy=Y-y;
  if((dx||dy)&&(g.line||g.interactive))segment=`<line x1="${u(x-30*dx)}" y1="${v(y-30*dy)}" x2="${u(x+30*dx)}" y2="${v(y+30*dy)}" stroke="#6642ce" stroke-width="3" clip-path="url(#gridClip)"/>`;
  if(g.triangle&&dx&&dy)rise=`<path d="M${u(x)} ${v(y)}H${u(X)}V${v(Y)}" fill="none" stroke="#078979" stroke-width="2.5" stroke-dasharray="6 4"/>`;
 }
 const label=k=>g.single?'P':k?'B':'A';
 pts.forEach(([x,y],k)=>{
   let shift=pts.length===2&&(pts[0][0]-pts[1][0])*(pts[0][1]-pts[1][1])>0?-1:1;
   if(y===6||x>5&&shift===1||x< -5&&shift===-1)shift=-shift;
   dots+=`<circle cx="${u(x)}" cy="${v(y)}" r="5.7" fill="#ed602b" stroke="white" stroke-width="1.6"/><text x="${u(x)+shift*12}" y="${v(y)+(y===6?19:-9)}" text-anchor="middle" font-size="15" font-weight="bold" stroke="white" stroke-width="3.5" paint-order="stroke" fill="#35295b">${label(k)}</text>`;
 });
 return `<svg class="slopegrid" ${g.interactive?'id="clickGrid"':''} viewBox="0 0 380 380" role="img" aria-label="Coordinate grid, each square is one unit. ${pts.map((p,i)=>label(i)+' at ('+p.join(', ')+')').join('. ')}"><defs><clipPath id="gridClip"><rect x="34" y="34" width="312" height="312"/></clipPath></defs>${grid}${rise}${segment}<g fill="#454966" font-size="13.5">${marks}<text x="357" y="194" font-weight="bold">x</text><text x="186" y="22" font-weight="bold">y</text></g>${dots}</svg>`;
}


const grid=byId("diagram");
const readLine={points:[[-4,-1],[4,3]],line:true};
grid.innerHTML=slopeGrid(readLine);
choose({
  index:1,name:"Read",title:"What kind of slope does this line have?",
  help:"Follow the purple line from left to right, starting at A and moving toward B.",
  options:[
    ["Negative","A negative slope goes down as you move to the right. Compare the heights of A and B."],
    ["Zero","A zero slope is horizontal. Check whether the two points sit at the same height."],
    ["Positive","Correct. As x increases, the line rises from A to B."],
    ["Undefined","An undefined slope belongs to a vertical line. Here the two points have different x-coordinates."]
  ],
  right:2,nextLabel:"Measure the slope",next:measure
});
function asNumber(raw) {
  const value=raw.trim().replaceAll("−","-").replaceAll("⁄","/").replaceAll("½","1/2");
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(value))return NaN;
  const [num,den=1]=value.split("/").map(Number);
  return Number.isFinite(num)&&Number.isFinite(den)&&den!==0 ? num/den : NaN;
}
function measure() {
  grid.innerHTML=slopeGrid({...readLine,triangle:true});
  byId("graph-key").hidden=false;
  byId("source-title").textContent="A (−4, −1) and B (4, 3)";
  step(2,"Measure","Find the rise, run and slope.",`
    <p>Follow the dashed path from A (−4, −1) to B (4, 3). Count the change along each axis.</p>
    <form id="numbers" autocomplete="off">
      <div class="row">
        <label>Rise (change in y)<input id="rise" type="text" inputmode="decimal" maxlength="14" required></label>
        <label>Run (change in x)<input id="run" type="text" inputmode="decimal" maxlength="14" required></label>
      </div>
      <div style="margin-top:14px"><label>Slope (rise ÷ run)<input id="slope" type="text" placeholder="Fraction or decimal" maxlength="22" required></label></div>
      <div class="tools"><button class="btn">Check my answer</button></div>
    </form>
    <details><summary>Give me a hint</summary><p>Start at A. The vertical change is 3 − (−1). The horizontal change is 4 − (−4). Divide the vertical change by the horizontal one.</p></details>`);
  byId("numbers").addEventListener("submit",event=>{
    event.preventDefault();
    const checks=[
      ["rise",4,"For rise, compare the heights. From −1 to 0 is one unit, then count up to 3."],
      ["run",8,"For run, go from −4 to zero and then from zero to 4. Add both distances."],
      ["slope",.5,"Your rise and run are right. Divide the rise by the run, in that order. A fraction is fine."]
    ];
    for(const [key,value,clue] of checks) {
      const input=byId(key);
      const answer=asNumber(input.value);
      if(!Number.isFinite(answer)||Math.abs(answer-value)>1e-9) {
        feedback(Number.isFinite(answer)?clue:"Use a number or a fraction with a nonzero denominator.","retry");
        input.setAttribute("aria-invalid","true");
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
    }
    feedback("Correct. Rise = 4 and run = 8, so the slope is 4/8 or 1/2. The line goes up one unit for every two units to the right.","correct");
    advance("Build a new line",build);
  });
  byId("numbers").oninput=e=>{
    e.target.removeAttribute("aria-invalid");
    byId("next").parentElement.hidden=true;
    feedback("");
  };
}
function build() {
  byId("graph-key").hidden=true;
  byId("source-title").textContent="Plot two points";
  byId("grid-help").textContent="Tap two grid intersections or use the coordinate menus. A third tap starts a new pair.";
  const values=Array.from({length:13},(_,i)=>i-6);
  const fields=["A","B"].map((label,i)=>`
    <div class="row">${["x","y"].map(axis=>`<label>${label} · ${axis}-coordinate
      <select id="${axis}${i}"><option value="">Choose</option>
      ${values.map(n=>`<option value="${n}">${n}</option>`).join("")}</select></label>`).join("")}</div>`).join("");
  step(3,"Graph","Draw a line with slope 1/2.",`
    <p>The new line must pass through <strong>(0, 2)</strong>. Plot any two different points on it. Use the grid or the menus.</p>
    ${fields}
    <div class="tools"><button class="btn" id="verify">Check my line</button>
      <button class="link" id="clear">Clear points</button></div>
    <details><summary>Show a starting point</summary>
      <p>Use (0, 2) for A. For a slope of 1/2, move right 2 units and up 1 unit to place B.</p>
    </details>`);
  const coordinates=byId("coordinates");
  coordinates.hidden=false;
  const readPair=i=>[byId("x"+i).value,byId("y"+i).value];
  const setPair=(i,p)=>{byId("x"+i).value=p[0];byId("y"+i).value=p[1]};
  const getPoints=()=>[readPair(0),readPair(1)].filter(p=>p.every(c=>c!=="")).map(p=>p.map(Number));
  function redraw(){
    const pts=getPoints();
    grid.innerHTML=slopeGrid({interactive:true},pts);
    if(pts.length===1 && readPair(0).includes("")) {
      grid.querySelector("text:last-child").textContent="B";
      grid.querySelector("svg").setAttribute("aria-label","Coordinate grid. B at ("+pts[0].join(", ")+")");
    }
    if(pts.length<2) {
      coordinates.textContent=pts.length ? "One point placed. Choose a second point." : "Choose your first point.";
    } else {
      const [[x,y],[X,Y]]=pts, dx=X-x,dy=Y-y;
      coordinates.textContent=dx===0 ? dy===0?"The two points overlap.":"Vertical line · Undefined slope" :
        `Rise ${dy}  ·  Run ${dx}  ·  Slope ${Number((dy/dx).toFixed(3))}`;
    }
    byId("next").parentElement.hidden=true;
    feedback("");
  }
  grid.onclick=event=>{
    const svg=byId("clickGrid");
    const local=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const x=Math.round((local.x-190)/26), y=Math.round((190-local.y)/26);
    if(Math.abs(x)>6||Math.abs(y)>6)return;
    if(getPoints().length===2)setPair(1,["",""]);
    else if(!readPair(0).includes("")) {
      setPair(1,[x,y]);redraw();return;
    }
    setPair(0,[x,y]);redraw();
  };
  task.querySelectorAll("select").forEach(s=>s.onchange=redraw);
  byId("clear").onclick=()=>{setPair(0,["",""]);setPair(1,["",""]);redraw()};
  byId("verify").onclick=()=>{
    const pts=getPoints();
    if(pts.length<2)return feedback("Choose both x and y for two points before checking.","retry");
    const [[x,y],[X,Y]]=pts;
    if(X===x)return feedback(Y===y?"Both points are in the same place. Move one point.":"A vertical line has zero run. Move the second point sideways.","retry");
    if(2*(Y-y)!==X-x)return feedback("Compare the two changes. Move two units right for every one unit up, or two left for every one down.","retry");
    if(2*y!==x+4)return feedback("Your slope is right. Move the line so it crosses the y-axis at 2. Try starting with (0, 2).","retry");
    feedback("You got it. Your line rises one unit for every two units to the right, and it crosses the y-axis at 2.","correct");
    advance("Finish lesson",()=>{
      grid.onclick=null;
      grid.innerHTML=slopeGrid({points:pts,line:true,triangle:true});
      byId("source-title").textContent="Your line";
      byId("grid-help").textContent="Your two points lie on the line y = ½x + 2.";
      complete("Same slope, new line","You read a slope of 1/2 and built another line with the same slope. Its starting height changed, so the two lines are parallel.","science","Science Lab");
    });
  };
  redraw();
  if(matchMedia("(max-width:790px)").matches) {
    byId("grid-help").textContent="Draw a line through (0, 2) with slope 1/2. Tap two grid points or use the menus. A third tap starts over.";
    document.querySelector(".source").scrollIntoView({block:"start"});
  }
}

