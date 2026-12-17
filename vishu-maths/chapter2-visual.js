
(function(){
"use strict";
function esc(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ruler(q){
 var start=q.start||0,end=q.end||0,ticks="",labels="";
 for(var i=0;i<=12;i++){var x=43+i*49;ticks+='<line x1="'+x+'" y1="105" x2="'+x+'" y2="'+(i%2?137:150)+'" stroke="#90704d" stroke-width="3"/>';labels+='<text x="'+x+'" y="177" font-size="17" fill="#675341" text-anchor="middle" font-weight="900">'+i+'</text>'}
 return '<svg viewBox="0 0 700 210" role="img" aria-label="Ruler reading from '+start+' to '+end+' inches"><rect x="20" y="103" width="647" height="87" rx="11" fill="#ffe8ae" stroke="#cdad70" stroke-width="4"/>'+ticks+labels+
 '<rect x="'+(43+start*49)+'" y="47" width="'+((end-start)*49)+'" height="36" rx="9" fill="#e7659a" stroke="#ba5083" stroke-width="3"/>'+
 '<line x1="'+(43+start*49)+'" y1="83" x2="'+(43+start*49)+'" y2="104" stroke="#bd4c84" stroke-width="4"/>'+
 '<line x1="'+(43+end*49)+'" y1="83" x2="'+(43+end*49)+'" y2="104" stroke="#bd4c84" stroke-width="4"/>'+
 '<text x="346" y="30" font-weight="900" font-size="17" text-anchor="middle" fill="#70819c">Count the spaces, not the marks!</text></svg>';
}
function pair(q){
 var a=q.lengths[0],b=q.lengths[1],ticks="",lab="";
 for(var i=0;i<=12;i++){var x=132+i*40;ticks+='<line x1="'+x+'" y1="33" x2="'+x+'" y2="175" stroke="#d5e6f1" stroke-width="2" stroke-dasharray="3 7"/>';lab+='<text x="'+x+'" y="203" font-size="14" text-anchor="middle" fill="#8094a5">'+i+'</text>'}
 return '<svg viewBox="0 0 690 233" role="img" aria-label="Pink ribbon '+a+' inches, blue ribbon '+b+' inches">'+ticks+lab+'<text x="18" y="68" font-size="18" font-weight="900" fill="#ae5786">Pink</text><text x="18" y="142" font-size="18" font-weight="900" fill="#478bb0">Blue</text>'+
 '<rect x="132" y="42" width="'+a*40+'" height="33" rx="8" fill="#e7659a" stroke="#b85283" stroke-width="3"/>'+
 '<rect x="132" y="117" width="'+b*40+'" height="33" rx="8" fill="#7ed0ee" stroke="#4e9fbd" stroke-width="3"/>'+
 '<text x="342" y="229" fill="#859aac" font-size="12" text-anchor="middle">Each space is 1 inch</text></svg>';
}
function object(q){
 var emoji=esc(q.emoji||"🧸"),title=esc(q.object||"measurement object");
 return '<svg viewBox="0 0 690 242" role="img" aria-label="'+title+'"><rect width="690" height="242" rx="18" fill="#e9f9ff"/><ellipse cx="345" cy="176" rx="166" ry="25" fill="#cee8f4"/><text x="345" y="144" font-size="108" text-anchor="middle">'+emoji+'</text><text x="345" y="226" font-size="18" font-weight="900" fill="#68859f" text-anchor="middle">'+title+'</text><circle cx="102" cy="64" r="24" fill="#ffe7aa"/><text x="550" y="75" font-size="31" fill="#edb2d2">✦</text></svg>';
}
function convert(){
 return '<svg viewBox="0 0 690 232" role="img" aria-label="Inches feet and yards have different lengths"><rect width="690" height="232" rx="18" fill="#f1faff"/><text x="345" y="37" text-anchor="middle" font-size="17" font-weight="900" fill="#66859f">A yard is longer than a foot; a foot is longer than an inch.</text>'+
 '<rect x="74" y="57" width="102" height="36" rx="9" fill="#ffd3a6"/><rect x="74" y="112" width="237" height="36" rx="9" fill="#b4ead2"/><rect x="74" y="169" width="528" height="36" rx="9" fill="#b8dafa"/>'+
 '<g font-size="19" font-weight="900" fill="#405a76"><text x="126" y="82" text-anchor="middle">INCH</text><text x="191" y="137" text-anchor="middle">FOOT</text><text x="338" y="194" text-anchor="middle">YARD</text></g></svg>';
}
function story(q){
 var a=q.lengths?q.lengths[0]:"?",b=q.lengths?q.lengths[1]:"?";
 return '<svg viewBox="0 0 690 228" role="img" aria-label="Story measurement with two numbers"><rect width="690" height="228" rx="18" fill="#f5faff"/><text x="91" y="127" font-size="64" text-anchor="middle">'+esc(q.emoji||"🎀")+'</text>'+
 '<rect x="175" y="52" width="139" height="104" rx="18" fill="#ffdeed" stroke="#eab6cc" stroke-width="3"/><text x="244" y="119" font-size="38" font-weight="900" text-anchor="middle" fill="#b65385">'+a+'</text>'+
 '<text x="358" y="123" font-size="38" font-weight="900" text-anchor="middle" fill="#8d80a6">'+esc(q.op||"?")+'</text>'+
 '<rect x="402" y="52" width="139" height="104" rx="18" fill="#dff5fc" stroke="#b9e2f1" stroke-width="3"/><text x="471" y="119" font-size="38" font-weight="900" text-anchor="middle" fill="#4c98b3">'+b+'</text>'+
 '<text x="344" y="204" font-size="15" font-weight="900" text-anchor="middle" fill="#8598a8">Measurements in '+esc(q.unit||"inches")+'</text></svg>';
}
function hero(){
 var marks="",labels="";for(var i=0;i<=12;i++){var x=95+i*31;marks+='<line x1="'+x+'" y1="251" x2="'+x+'" y2="'+(i%2?273:285)+'" stroke="#a77c4f" stroke-width="2"/>';labels+='<text x="'+x+'" y="309" text-anchor="middle" font-size="12" font-weight="900" fill="#795f49">'+i+'</text>'}
 return '<svg class="hero-svg" viewBox="0 0 620 370" role="img" aria-label="Magical castle, dragon and a golden ruler"><defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ccefff"/><stop offset="1" stop-color="#f9fbff"/></linearGradient></defs><rect width="620" height="370" rx="28" fill="url(#sky2)"/><circle cx="522" cy="63" r="35" fill="#ffe7a1"/><path d="M0 305Q80 253 165 287T366 277T620 297V370H0Z" fill="#c4e9d8"/><path d="M0 340Q94 288 215 325T430 309T620 330V370H0Z" fill="#a8dec7"/>'+
 '<rect x="301" y="126" width="194" height="184" rx="14" fill="#f3e6ff" stroke="#aa83bc" stroke-width="5"/><rect x="274" y="154" width="61" height="151" rx="9" fill="#e8d5ff" stroke="#b78ec9" stroke-width="4"/><rect x="466" y="149" width="61" height="151" rx="9" fill="#e8d5ff" stroke="#b78ec9" stroke-width="4"/>'+
 '<path d="M263 154L302 73L342 154Z" fill="#eea0c1" stroke="#af7fa9" stroke-width="4"/><path d="M456 149L497 66L539 149Z" fill="#eea0c1" stroke="#af7fa9" stroke-width="4"/><path d="M335 126L396 37L458 126Z" fill="#eea0c1" stroke="#af7fa9" stroke-width="5"/>'+
 '<path d="M364 307V235A31 31 0 0 1 426 235V307Z" fill="#82a3c5"/><rect x="317" y="181" width="27" height="52" rx="13" fill="#addef4"/><rect x="458" y="178" width="27" height="52" rx="13" fill="#addef4"/>'+
 '<g transform="translate(85 241)"><rect width="409" height="88" rx="15" fill="#fff5d2" stroke="#cfa965" stroke-width="5"/>'+marks+labels+'</g>'+
 '<g transform="translate(160 97)"><ellipse cx="23" cy="125" rx="52" ry="52" fill="#8fd7ad" stroke="#529a78" stroke-width="5"/><ellipse cx="17" cy="38" rx="57" ry="58" fill="#90d9b0" stroke="#4b9977" stroke-width="5"/><path d="M-24 -15L-21 -54L2 -22L19 -60L32 -13Z" fill="#f2a4c3"/><ellipse cx="-6" cy="37" rx="11" ry="15" fill="#fff"/><ellipse cx="34" cy="37" rx="11" ry="15" fill="#fff"/><circle cx="-4" cy="39" r="5" fill="#2e435a"/><circle cx="35" cy="39" r="5" fill="#2e435a"/><path d="M-7 76Q18 98 48 75" fill="none" stroke="#ab5881" stroke-width="5"/></g>'+
 '<text x="525" y="239" font-size="34" fill="#ecc16c">✦</text><text x="50" y="180" font-size="23" fill="#ecc16c">✦</text></svg>';
}
window.MEASURE_VISUAL={render:function(q){return '<div class="visual"><span class="visual-tag">'+esc(q.kind==="pair"?"COMPARE":q.kind==="ruler"?"INCH RULER":q.kind==="story"?"MEASUREMENT STORY":"MEASUREMENT CLUE")+'</span>'+(q.kind==="ruler"?ruler(q):q.kind==="pair"?pair(q):q.kind==="convert"?convert():q.kind==="story"?story(q):object(q))+'</div>'},hero:hero};
})();
