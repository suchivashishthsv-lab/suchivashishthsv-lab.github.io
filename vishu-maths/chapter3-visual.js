
(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
function dial(hour,minute,settings={}){
 const x=130,y=130,r=116;
 const ha=((hour%12)+minute/60)*Math.PI/6,ma=(minute/60)*2*Math.PI;
 const hand=(theta,len)=>({x:x+Math.sin(theta)*len,y:y-Math.cos(theta)*len});
 const h=hand(ha,65),m=hand(ma,91);
 let labels="",ticks="";
 for(let i=1;i<=12;i++){let a=i*Math.PI/6;labels+='<text x="'+(x+Math.sin(a)*93).toFixed(2)+'" y="'+(y-Math.cos(a)*93+7).toFixed(2)+'" text-anchor="middle" font-size="20" fill="#405976" font-weight="900">'+i+'</text>';}
 for(let i=0;i<60;i++){let a=i*Math.PI/30,start=110-(i%5?0:5);ticks+='<line x1="'+(x+Math.sin(a)*start).toFixed(1)+'" y1="'+(y-Math.cos(a)*start).toFixed(1)+'" x2="'+(x+Math.sin(a)*114).toFixed(1)+'" y2="'+(y-Math.cos(a)*114).toFixed(1)+'" stroke="'+(i%5?"#a9c8de":"#a584b2")+'" stroke-width="'+(i%5?1.4:3)+'" stroke-linecap="round"/>';}
 const id=settings.id||"clock";
 const colorH=settings.highlight==="hour"?"#e86d9d":"#3d6d99",colorM=settings.highlight==="minute"?"#e86d9d":"#65abc6";
 return '<svg class="'+(settings.small?"clockmini":"clock-svg")+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" role="img" aria-label="Analog clock showing '+hour+':'+pad(minute)+'" data-clock-svg="'+esc(id)+'">'+
 '<circle cx="130" cy="130" r="124" fill="#fff" stroke="#d8e6ef" stroke-width="7"/><circle cx="130" cy="130" r="115" fill="#fff9fe" stroke="#e9d5e4" stroke-width="3"/>'+
 ticks+labels+
 '<line data-clock-hand="hour" x1="130" y1="130" x2="'+h.x.toFixed(1)+'" y2="'+h.y.toFixed(1)+'" stroke="'+colorH+'" stroke-width="11" stroke-linecap="round"/>'+
 '<line data-clock-hand="minute" x1="130" y1="130" x2="'+m.x.toFixed(1)+'" y2="'+m.y.toFixed(1)+'" stroke="'+colorM+'" stroke-width="7" stroke-linecap="round"/>'+
 '<line data-clock-drag="hour" x1="130" y1="130" x2="'+h.x.toFixed(1)+'" y2="'+h.y.toFixed(1)+'" stroke="transparent" stroke-width="26" stroke-linecap="round" style="'+(settings.interactive?"cursor:grab;touch-action:none":"pointer-events:none")+'"/>'+
 '<line data-clock-drag="minute" x1="130" y1="130" x2="'+m.x.toFixed(1)+'" y2="'+m.y.toFixed(1)+'" stroke="transparent" stroke-width="24" stroke-linecap="round" style="'+(settings.interactive?"cursor:grab;touch-action:none":"pointer-events:none")+'"/>'+
 '<circle cx="130" cy="130" r="11" fill="#e0acbd" stroke="#a66e95" stroke-width="3"/>'+
 (settings.interactive?'<title>Move the clock hands by dragging or use the plus and minus buttons</title>':'')+'</svg>';
}
const coinNames={1:"PENNY",5:"NICKEL",10:"DIME",25:"QUARTER"};
function coin(value,settings={}){
 const name=coinNames[value]||"COIN",copper=value===1;
 const outer=copper?"#b57851":"#a2bac6",inner=copper?"#d89d70":"#d9e3e8",ink=copper?"#81513e":"#576b7a";
 const label=settings.hideValue?name:settings.hideName?value+"¢":value+"¢";
 return '<svg class="coin-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110" role="img" aria-label="'+(settings.hideName?value+" cent US coin":name+" coin")+'">'+
 '<circle cx="55" cy="55" r="50" fill="'+outer+'" stroke="'+ink+'" stroke-width="4"/><circle cx="55" cy="55" r="43" fill="'+inner+'" stroke="'+outer+'" stroke-width="3" stroke-dasharray="2 3"/>'+
 '<path d="M44 33Q32 28 34 46Q27 61 41 67L39 80H70Q65 70 67 63Q76 54 69 45Q61 33 44 33Z" fill="'+outer+'" opacity=".48"/>'+
 '<path d="M27 84Q55 95 83 84" fill="none" stroke="'+ink+'" opacity=".55" stroke-width="2"/>'+
 '<circle cx="31" cy="31" r="3" fill="#fff" opacity=".75"/><circle cx="79" cy="31" r="3" fill="#fff" opacity=".75"/>'+
 '<rect x="15" y="71" width="80" height="23" rx="11" fill="'+(copper?"#9b634b":"#8299a7")+'" opacity=".95"/>'+
 '<text x="55" y="87" text-anchor="middle" font-weight="900" fill="#fff" font-size="'+(label.length>5?11:label.length>3?16:20)+'">'+label+'</text></svg>';
}
function clockView(q){
 return '<div class="clock-card"><div class="clock-and-label">'+dial(q.hour||12,q.minute||0,{highlight:q.highlight||null,id:q.id})+'</div>'+
 '<div class="clock-caption">Short hand = hours · Long hand = minutes</div></div>';
}
function matchView(q){
 return '<div class="digital-wrap"><span class="question-label">DIGITAL CLOCK</span><div class="digital-display">'+esc(q.hour+":"+pad(q.minute))+'</div><small>Find the same time on an analog clock below.</small></div>';
}
function elapsedView(q){
 const start=q.hour+":"+pad(q.minute);
 return '<div class="digital-wrap"><div class="time-line"><div class="time-stamp"><span>START</span><strong>'+esc(start)+'</strong></div><div class="time-arrow">➜</div><div class="time-stamp"><span>'+ (q.mode==="end"?"LATER":"FINISH")+'</span><strong>'+ (q.mode==="end"?"?":esc(q.endHour+":"+pad(q.endMinute)))+'</strong></div></div>'+
 '<div class="coin-info">'+(q.mode==="end"?q.duration+" minutes later":"Count minutes between the clocks")+'</div></div>';
}
function ampmView(q){
 const e=q.event||"the day";
 return '<div class="digital-wrap"><div style="font-size:58px" aria-hidden="true">☀️ 🌙</div><div class="digital-display">'+esc(q.hour+":"+pad(q.minute))+'</div><div class="clock-caption">Think about when people usually '+esc(e)+'.</div></div>';
}
function coinsView(q){
 const coins=q.coins||[];
 let opt=q.kind==="coin-id"?{hideValue:q.answer.includes("¢"),hideName:!q.answer.includes("¢")}:{hideName:false};
 return '<div class="clock-card"><div class="coin-rack '+(q.kind==="coin-id"?"large":"")+'">'+coins.map(v=>coin(v,opt)).join("")+'</div><div class="coin-caption">'+(q.kind==="coin-id"?"Look at the coin: its shape, color and label.":"Count all the cents to find the total.")+'</div></div>';
}
function dollarView(q){
 return '<div class="clock-card"><div class="coin-ledger"><b>Treasure saved</b><strong>'+q.cents+'¢</strong><span style="font-size:26px">💰</span></div><div class="money-progress" style="margin:23px 5px 10px"><div style="width:'+q.cents+'%"></div></div><div class="coin-caption">Your goal is 100¢ = $1. How much is missing?</div></div>';
}
function shopView(q){
 return '<div class="digital-wrap"><div style="font-size:63px" aria-hidden="true">🛍️ 🧸 ✏️</div><div class="coin-ledger" style="width:min(100%,480px)"><div><b>PRICE TAG</b><strong style="display:block;font-size:30px">'+q.price+'¢</strong></div>'+
 (q.other?'<div><b>AND '+esc(q.other.name)+'</b><strong style="display:block;font-size:30px">'+q.other.price+'¢</strong></div>':'<div><b>PAID</b><strong style="display:block;font-size:30px">'+(q.pay===100?"$1":q.pay+"¢")+'</strong></div>')+'</div><small>Read the money clues carefully.</small></div>';
}
function stage(q){
 let html;
 if(q.kind==="hands"||q.kind==="clock")html=clockView(q);
 else if(q.kind==="match")html=matchView(q);
 else if(q.kind==="elapsed")html=elapsedView(q);
 else if(q.kind==="ampm")html=ampmView(q);
 else if(q.kind==="coin-id"||q.kind==="coins")html=coinsView(q);
 else if(q.kind==="dollar")html=dollarView(q);
 else if(q.kind==="shop")html=shopView(q);
 else html='<p>Look carefully at the clues.</p>';
 return '<div class="visual clock-play-visual">'+html+'</div>';
}
function option(q,v){
 if(q.kind!=="match")return esc(v);
 const parts=v.split(":").map(Number);
 return '<span class="clock-option">'+dial(parts[0],parts[1],{small:true})+'<span>Choose this clock</span></span>';
}
function hero(){
 return '<svg class="hero-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 460" aria-label="Storybook clock tower with a pink train and golden treasure coins" role="img">'+
 '<defs><linearGradient id="sky" x1="0" x2="0.7" y1="0" y2="1"><stop stop-color="#d4f4ff"/><stop offset="1" stop-color="#fff2f9"/></linearGradient><linearGradient id="grass" x1="0" x2="0.4" y1="0" y2="1"><stop stop-color="#c5efdf"/><stop offset="1" stop-color="#8fd1b0"/></linearGradient></defs>'+
 '<rect width="650" height="460" rx="35" fill="url(#sky)"/><circle cx="530" cy="80" r="36" fill="#ffe39d"/>'+
 '<g fill="#fff" opacity=".9"><ellipse cx="114" cy="90" rx="62" ry="23"/><ellipse cx="154" cy="82" rx="52" ry="25"/><ellipse cx="490" cy="160" rx="66" ry="22"/></g>'+
 '<path d="M0 365Q115 303 216 345T437 333T650 356V460H0Z" fill="url(#grass)"/>'+
 '<rect x="315" y="137" width="210" height="245" rx="24" fill="#f6e6fc" stroke="#b194bd" stroke-width="6"/>'+
 '<path d="M291 150L420 42L549 150Z" fill="#eda9c9" stroke="#ac82ad" stroke-width="6"/>'+
 '<rect x="388" y="298" width="70" height="86" rx="33" fill="#96afd1"/><rect x="337" y="248" width="33" height="65" rx="14" fill="#c0e5f7"/><rect x="468" y="248" width="33" height="65" rx="14" fill="#c0e5f7"/>'+
 '<circle cx="420" cy="184" r="87" fill="#fff" stroke="#d3bacb" stroke-width="8"/><circle cx="420" cy="184" r="77" fill="#fff8fc" stroke="#f4d6e7" stroke-width="3"/>'+
 '<g fill="#647b99" font-size="20" font-weight="900" text-anchor="middle"><text x="420" y="126">12</text><text x="474" y="191">3</text><text x="420" y="249">6</text><text x="366" y="191">9</text></g>'+
 '<line x1="420" y1="184" x2="420" y2="132" stroke="#e56b9e" stroke-width="11" stroke-linecap="round"/><line x1="420" y1="184" x2="477" y2="184" stroke="#73b6d6" stroke-width="7" stroke-linecap="round"/><circle cx="420" cy="184" r="9" fill="#ad80a0"/>'+
 '<g transform="translate(96 251)"><path d="M36 58Q-37 12 -44 58L-30 70L15 72Z" fill="#bfa0df"/><ellipse cx="51" cy="84" rx="50" ry="58" fill="#8ed2b1" stroke="#559b7b" stroke-width="6"/><ellipse cx="45" cy="20" rx="63" ry="66" fill="#8ed9b4" stroke="#559b7b" stroke-width="6"/><path d="M6 -11L-4 -65L28 -32L47 -75L69 -20" fill="#eeb5ce"/><ellipse cx="19" cy="11" rx="12" ry="16" fill="white"/><ellipse cx="66" cy="11" rx="12" ry="16" fill="white"/><circle cx="22" cy="14" r="5" fill="#344b67"/><circle cx="64" cy="14" r="5" fill="#344b67"/><path d="M28 60Q47 76 64 60" fill="none" stroke="#c27088" stroke-width="5" stroke-linecap="round"/></g>'+
 '<circle cx="234" cy="381" r="52" fill="#f7d187" stroke="#c79542" stroke-width="7"/><circle cx="235" cy="382" r="42" fill="#ffe6b1" stroke="#eac27f" stroke-width="4"/><text x="235" y="397" font-size="35" text-anchor="middle" fill="#a3783c" font-weight="900">25¢</text>'+
 '<circle cx="310" cy="417" r="28" fill="#d5e2ec" stroke="#95b2c3" stroke-width="5"/><text x="310" y="425" text-anchor="middle" font-size="16" fill="#708799" font-weight="900">10¢</text>'+
 '<g fill="#f5c76e" font-size="30"><text x="235" y="125">✦</text><text x="590" y="220">✦</text></g></svg>';
}
window.TIME_MONEY_VISUAL={dial,coin,stage,option,hero};
})();
