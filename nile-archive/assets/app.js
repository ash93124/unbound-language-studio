"use strict";
const root=document.body.dataset.depth==="1"?"../":"";
const page=document.body.dataset.page;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const url=id=>root+"classrooms/"+id+".html";
const res=id=>resources.find(r=>r[0]===id);
const link=id=>{const r=res(id);return r?'<a href="'+esc(r[3])+'">'+esc(r[1])+'</a>':''};
const refs=ids=>ids.map(link).join(" · ");
const html=(s,v)=>$(s).innerHTML=v;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key="unbound-nile-archive-v01";
let stored={}; let storageOK=true;
try{stored=JSON.parse(localStorage.getItem(key)||"{}")||{};if(typeof stored!=="object"||Array.isArray(stored))stored={}}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(stored))}catch{storageOK=false}if($("#storage-status"))$("#storage-status").textContent=storageOK?"Saved on this browser only.":"Storage unavailable; progress lasts until reload."}
function quiz(box,question,answers,correct,onAnswer){box.innerHTML="<p>"+esc(question)+"</p><div class='buttons'></div><p aria-live='polite' class='feedback'></p>";let b=box.querySelector(".buttons"),f=box.querySelector(".feedback");shuffle([...new Set(answers)]).forEach(a=>{let el=document.createElement("button");el.textContent=a;el.onclick=()=>{f.textContent=a===correct?"Correct!":"Not quite. Answer: "+correct;b.querySelectorAll("button").forEach(x=>x.disabled=true);onAnswer(a===correct)};b.append(el)})}
if(page==="home"){
 html("#departments",departments.map(d=>'<article class="tile"><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><a href="'+d[2]+'">'+esc(d[3])+' →</a></article>').join(""));
}
if(page==="academy"){
 const groups=[...new Set(tracks.map(t=>t.group))];
 html("#classes",groups.map(g=>'<h2>'+esc(g)+'</h2><div class="grid">'+tracks.filter(t=>t.group===g).map(t=>'<article class="tile"><div class="large-script" lang="'+t.lang+'" dir="'+(t.rtl?'rtl':'ltr')+'">'+esc(t.sample)+'</div><h3>'+esc(t.name)+'</h3><p>'+esc(t.note)+'</p><small>'+ (t.words?t.words.length+' starter vocabulary cards':'Orientation and evidence quiz')+'</small><a href="'+url(t.id)+'">Open classroom →</a></article>').join("")+'</div>').join(""));
}
if(page==="classroom"){
 const t=tracks.find(t=>t.id===document.body.dataset.track);
 if(!t)throw Error("Classroom missing");
 const p=stored[t.id]??(stored[t.id]={learned:[],correct:0,attempts:0,notes:""});
 if(!Array.isArray(p.learned))p.learned=[];
 p.correct=Number(p.correct)||0;p.attempts=Number(p.attempts)||0;
 $("#track-name").textContent=t.name;$("#track-note").textContent=t.note;$("#lesson").textContent=t.lesson;
 html("#track-choice",tracks.map(x=>'<option value="'+x.id+'" '+(x===t?'selected':'')+'>'+esc(x.name)+'</option>').join(""));
 $("#track-choice").onchange=e=>location.href=url(e.target.value);
 html("#track-refs",refs(t.refs));
 const notes=$("#notes");notes.value=p.notes||"";notes.oninput=()=>{p.notes=notes.value;save()};
 function progress(){let total=t.words?.length||0;$("#progress-text").textContent=(total?p.learned.length+" of "+total+" words marked learned · ":"")+p.correct+" correct of "+p.attempts+" quiz answers";$("#progress").max=total||1;$("#progress").value=total?p.learned.length:0;$("#progress").hidden=!total;save()}
 $("#reset").onclick=()=>{if(confirm("Reset progress and notes for this classroom?")){p.learned=[];p.correct=p.attempts=0;p.notes="";notes.value="";if(t.words)drawCard();progress()}};
 const q=$("#quiz-box");let newQuestion;
 if(t.words){
  const cats=["All topics",...new Set(t.words.map(w=>w[3]))];html("#topic",cats.map(c=>'<option>'+esc(c)+'</option>').join(""));
  let deck=t.words,idx=0,reveal=true;
  function drawCard(){const w=deck[idx];$("#category").textContent=w[3]+" · "+(idx+1)+" / "+deck.length;$("#word").textContent=w[0];$("#word").lang=t.lang;$("#word").dir=t.rtl?"rtl":"ltr";$("#pronunciation").textContent=w[1];$("#meaning").textContent=w[2];$("#details").hidden=!reveal;$("#reveal").textContent=reveal?"Hide meaning":"Reveal meaning";$("#learned").checked=p.learned.includes(w[0])}
  newQuestion=()=>{const w=deck[Math.floor(Math.random()*deck.length)];const others=shuffle(t.words.filter(a=>a[2]!==w[2])).slice(0,3).map(a=>a[2]);quiz(q,"What does “"+w[0]+"” mean?",[w[2],...others],w[2],correct=>{p.attempts++;p.correct+=Number(correct);progress()})};
  $("#topic").onchange=e=>{deck=e.target.value==="All topics"?t.words:t.words.filter(w=>w[3]===e.target.value);idx=0;drawCard();newQuestion()};
  $("#prev").onclick=()=>{idx=(idx+deck.length-1)%deck.length;drawCard()};$("#next").onclick=()=>{idx=(idx+1)%deck.length;drawCard()};$("#shuffle").onclick=()=>{deck=shuffle(deck);idx=0;drawCard()};$("#reveal").onclick=()=>{reveal=!reveal;drawCard()};$("#learned").onchange=e=>{const word=deck[idx][0];p.learned=e.target.checked?[...new Set([...p.learned,word])]:p.learned.filter(x=>x!==word);progress()};drawCard();
  html("#vocabulary",t.words.map(w=>'<tr><td lang="'+t.lang+'" dir="'+(t.rtl?'rtl':'ltr')+'">'+esc(w[0])+'</td><td>'+esc(w[1])+'</td><td>'+esc(w[2])+'</td></tr>').join(""));
 }else{
  $("#flash-section").hidden=true;$("#vocabulary-section").hidden=true;
  newQuestion=()=>{const fact=t.facts[Math.floor(Math.random()*t.facts.length)];const other=fact===t.facts[0]?["Germanic","Romance","Indo-Aryan"].filter(x=>x!==fact[1]):["Assume every variety is identical","Invent words from neighboring languages","Ignore community guidance"];quiz(q,fact[0],[fact[1],...other],fact[1],correct=>{p.attempts++;p.correct+=Number(correct);progress()})}
 }
 $("#new-question").onclick=newQuestion;newQuestion();progress();
 if(t.alphabet){
 const a=alphabetSets[t.alphabet];let active=0;
 const grid=$("#letters"),canvas=$("#canvas"),ctx=canvas.getContext("2d");
 function clear(){ctx.clearRect(0,0,canvas.width,canvas.height)}
 function choose(i){active=i;grid.querySelectorAll("button").forEach((b,n)=>b.setAttribute("aria-pressed",n===i?"true":"false"));$("#glyph").textContent=a[i][0];$("#letter-name").textContent=a[i][1];clear()}
 a.forEach((l,i)=>{const b=document.createElement("button");b.type="button";b.textContent=l[0];b.setAttribute("aria-label",l[1]);b.onclick=()=>choose(i);grid.append(b)});
 $("#alphabet-note").textContent=t.alphabet==="egyptian"?"A selection of one-consonant signs, not the complete hieroglyphic system.":t.alphabet==="arabic"?"Isolated letters; connected forms and sound differences are taught in the linked textbook.": "Letter shapes are rendered in your device font; manuscript handwriting varies.";
 let drawing=false;function xy(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}
 canvas.onpointerdown=e=>{drawing=true;canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...xy(e));ctx.strokeStyle="#154c42";ctx.lineWidth=4;ctx.lineCap="round"};canvas.onpointermove=e=>{if(drawing){ctx.lineTo(...xy(e));ctx.stroke()}};canvas.onpointerup=canvas.onpointercancel=()=>drawing=false;$("#clear").onclick=clear;$("#print").onclick=()=>window.print();choose(active);
 }else{$("#alphabet-section").hidden=true;$("#regional-guide").hidden=false}
}
if(page==="compare"){
 const choices=[["water","Water"],["sun","Sun"],["house","House"],["name","Name"],["heart","Heart"],["land","Land"]];
 html("#concept",choices.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join(""));
 function render(){const v=$("#concept").value;html("#comparison",tracks.filter(t=>t.words).map(t=>{const w=t.words.find(w=>w[2]===v||w[2].split(" / ").includes(v)|| (v==="land"&&w[2].includes("land")));return '<tr><td><a href="'+url(t.id)+'">'+esc(t.name)+'</a></td><td lang="'+t.lang+'" dir="'+(t.rtl?"rtl":"ltr")+'">'+esc(w?.[0]||"—")+'</td><td>'+esc(w?.[1]||"Not in starter set")+'</td></tr>'}).join(""))}
 $("#concept").onchange=render;render();
}
if(page==="resources"){
 const topics=["All topics",...new Set(resources.map(r=>r[2]))];html("#resource-topic",topics.map(t=>'<option>'+esc(t)+'</option>').join(""));
 function render(){const q=$("#search").value.toLowerCase().trim(),topic=$("#resource-topic").value,status=$("#status").value;const rows=resources.filter(r=>(topic==="All topics"||r[2]===topic)&&(status==="All statuses"||r[6]===status)&&r.slice(1).join(" ").toLowerCase().includes(q));$("#count").textContent=rows.length+" matching resources";html("#results",rows.map(r=>'<article class="tile" id="nile-'+resources.indexOf(r)+'"><span><small class="badge '+(r[6]==="Candidate"?"candidate":"")+'">'+esc(r[6])+'</small> <small>'+esc(r[2])+'</small></span><h3><a href="'+esc(r[3])+'">'+esc(r[1])+'</a></h3><p>'+esc(r[4])+'</p><p><strong>Access and reuse:</strong> '+esc(r[5])+'</p><small>'+(r[6]==="Candidate"?"Unverified research lead":'Reviewed 27 Dec 2026 via '+(r[7]?'<a href="'+esc(r[7])+'">supporting page</a>':'source listing'))+'</small></article>').join("")||"<p>No matches. Try another search.</p>")}
 ["#search","#resource-topic","#status"].forEach(s=>$(s).addEventListener("input",render));render();
}
if(page==="timeline"){
 html("#periods",periods.map(p=>'<option>'+esc(p[0])+'</option>').join(""));
 html("#event-topic",["All topics",...new Set(events.map(e=>e[4]))].sort((a,b)=>a==="All topics"?-1:b==="All topics"?1:a.localeCompare(b)).map(t=>'<option>'+esc(t)+'</option>').join(""));
 function render(){const period=$("#periods").value,topic=$("#event-topic").value,q=$("#event-search").value.toLowerCase();const rows=events.filter(e=>(period==="All periods"||e[0]===period)&&(topic==="All topics"||e[4]===topic)&&e.join(" ").toLowerCase().includes(q));$("#event-count").textContent=rows.length+" events";html("#events",rows.map(e=>'<article class="panel" id="nile-'+events.indexOf(e)+'"><time>'+esc(e[1])+'</time><h3>'+esc(e[2])+'</h3><p>'+esc(e[3])+'</p><small>'+esc(e[0])+' · '+esc(e[4])+' · <a href="'+(periods.findIndex(p=>p[0]===e[0])<=10?ancientSrc:modernSrc)+'">General reference</a> · User timeline; detailed fact review pending</small></article>').join("")||"<p>No matching events.</p>")}
 $("#periods").insertAdjacentHTML("afterbegin","<option selected>All periods</option>");["#periods","#event-topic","#event-search"].forEach(s=>$(s).addEventListener("input",render));render();
 html("#overview",periods.map(p=>'<article class="tile"><small>'+esc(p[1])+'</small><h3>'+esc(p[0])+'</h3><p>'+esc(p[2])+'</p></article>').join(""));
}
if(page==="manuscripts"){
 html("#manuscript-list",manuscripts.map(m=>'<article class="tile" id="nile-'+manuscripts.indexOf(m)+'"><h3>'+esc(m[0])+'</h3><small>'+esc(m[1])+'</small><p>'+esc(m[2])+'</p>'+(m[5]?'<p><small>CTS URN: <code style="overflow-wrap:anywhere">'+esc(m[5])+'</code></small></p><p><a href="../">Return to Unbound Library</a> · <a href="../scriptorium/index.html#reader">Existing Unbound Scriptorium reader</a> · <a href="https://www.trismegistos.org/text/107301">TM record</a></p>':'')+'<p>'+refs(m.slice(3,5))+'</p></article>').join(""));
}
if(page==="topics"){
 html("#topics",topicContent.map(x=>'<article class="panel" id="'+x[0]+'"><h2>'+esc(x[1])+'</h2><h3>'+esc(x[2])+'</h3><p>'+esc(x[3])+'</p><p><strong>Inquiry activity:</strong> '+esc(x[4])+'</p><p>'+refs(x.slice(5))+'</p></article>').join(""));
 const n=$("#days");function calc(){$("#drift").textContent=(Number(n.value)*.2422).toFixed(2)+" days of approximate drift"}n.oninput=calc;calc();
}
const places=[
["Ancient","Giza","Old Kingdom","30.0,31.13","Ancient pyramid complexes and associated cemeteries. Compare physical evidence and reconstructions.","pr","house (Middle Egyptian transliteration)","giza","29.94,29.99,31.10,31.17"],
["Ancient","Saqqara","Old Kingdom","29.87,31.22","Step Pyramid complex associated with Djoser and Imhotep.","rn","name (Middle Egyptian transliteration)","ucla","29.78,29.91,31.13,31.29"],
["Ancient","Luxor / Thebes","New Kingdom","25.70,32.64","Temple and royal tomb landscapes along the Nile.","rꜥ","sun (Middle Egyptian transliteration)","ucla","25.62,25.77,32.52,32.73"],
["Ancient","Alexandria","Ptolemaic","31.20,29.92","Center of interaction between Greek and Egyptian cultures.","ὄνομα","name (Ancient Greek)","perseus","31.13,31.29,29.82,30.02"],
["Ancient","Elephantine","Late Period","24.09,32.89","Island with long history; fifth-century BCE Aramaic records precede Roman rule.","מַלְכָּא","king (Biblical Aramaic comparison)","cal","24.02,24.15,32.81,32.95"],
["Today","Cairo","Republic and contemporary Egypt","30.04,31.24","Living capital with diverse neighborhoods, museums, institutions and cultural production.","أهلاً","hello / welcome (Egyptian Arabic)","bibalex","29.92,30.16,31.1,31.43"],
["Today","Alexandria","Republic and contemporary Egypt","31.20,29.92","Mediterranean city and home of Bibliotheca Alexandrina.","بحر","sea (Arabic)","bibalex","31.13,31.29,29.82,30.02"],
["Today","Aswan","Republic and contemporary Egypt","24.09,32.90","Southern Nile city; Nubian community heritage and dam history.","ميّة","water (Egyptian Arabic)","glotto","23.95,24.18,32.80,33.04"],
["Today","Siwa Oasis","Republic and contemporary Egypt","29.20,25.52","Western Desert oasis where Siwi is spoken; modern communities preserve varied traditions.","Siwi","community language name","glotto","29.05,29.37,25.36,25.68"]
];
if(page==="journey"){
 let active;
 function drawPlaces(){let mode=$("#era").value,period=$("#journey-period").value;let rows=places.filter(p=>p[0]===mode&&(period==="All periods"||p[2]===period));html("#places",rows.map(p=>'<button data-place="'+places.indexOf(p)+'">'+esc(p[1])+'</button>').join("")||"<p>No place for this period yet. Choose another period.</p>");$("#places").querySelectorAll("button").forEach(b=>b.onclick=()=>choose(places[Number(b.dataset.place)]));if(rows.length)choose(rows[0]);else{$("#place-detail").hidden=true;$("#journey-map").hidden=true;$("#map-note").textContent="Choose another period to load a map.";$("#journey-quiz").replaceChildren()}}
 function populate(){const mode=$("#era").value;html("#journey-period",["All periods",...new Set(places.filter(p=>p[0]===mode).map(p=>p[2]))].map(p=>'<option>'+esc(p)+'</option>').join(""));drawPlaces()}
 function choose(p){active=p;$("#place-detail").hidden=false;$("#journey-map").hidden=false;$("#place-name").textContent=p[1];$("#place-text").textContent=p[3+1];$("#place-period").textContent=p[2];$("#place-word").textContent=p[5]+" — "+p[6];html("#place-ref",link(p[7]));let [s,n,w,e]=p[8].split(",");$("#journey-map").src="https://www.openstreetmap.org/export/embed.html?bbox="+[w,s,e,n].join("%2C")+"&layer=mapnik&marker="+p[3].replace(",","%2C");$("#map-note").textContent="Modern geographic reference, not reconstructed ancient borders.";let answers=shuffle(places.filter(x=>x[1]!==p[1]).map(x=>x[1])).slice(0,3);quiz($("#journey-quiz"),"Which place did you just explore?",[p[1],...answers],p[1],()=>{})}
 $("#era").onchange=populate;$("#journey-period").onchange=drawPlaces;populate();
}
if(page==="motion"){
 const nile="https://www.nature.com/articles/s41561-024-01451-z",nasa="https://science.nasa.gov/climate-change/climate-interactives/",earth="https://www.biointeractive.org/classroom-resources/earthviewer",loc="https://www.loc.gov/item/99446219/";
 const groups={
 human:[
 ["Ancient Egypt","Cities and settlements developed in relation to Nile landscapes; Giza is a documented archaeological complex.","Pharaonic Egypt had successive dynasties; avoid treating borders as fixed.","The Turin map documents a particular quarry region, not a national trade network.","Research on sediment cores near Luxor reconstructs changes in local Nile landscapes over millennia.","Ancient river conditions varied; the present river channel is not an ancient reconstruction.","Coastal change requires dated sediment or sea-level evidence; modern coastline is a reference only."],
 ["Roman Egypt","Alexandria and other urban centers were linked with documentary and papyrological culture.","Egypt became a Roman province in 30 BCE.","Trade and taxation can be explored through papyri rather than hypothetical route lines.","This slider does not reconstruct Roman climate; consult regional environmental research.","River histories require local evidence; Nile study spans much longer than Roman rule.","Historical coastlines cannot be inferred from the modern map."],
 ["Medieval Egypt","Cairo grew into a major political and cultural center.","Fatimid, Ayyubid and Mamluk rule followed one another.","Investigate connections between Cairo, the Mediterranean and Red Sea through dated records.","Environmental change and political change should not be conflated.","Medieval water management requires period-specific sources.","Use dated maps and archaeology to assess port and coastline shifts."],
 ["1800s Egypt","Compare an 1800 printed map with the contemporary map, noting mapmaker choices.","Egypt's political relationship to the Ottoman Empire and British occupation changed during this century.","The Suez Canal opened in 1869; shipping routes changed.","Historical maps do not measure climate; investigate recorded data separately.","Compare historical maps with modern geographic evidence.","The Library of Congress map is a historical artifact, not a precise satellite coastline."],
 ["Egypt today","Explore contemporary settlements in the modern map; use dated population data for analysis.","Modern borders are human-made; the map is continuously edited.","Suez Canal links the Mediterranean and Red Sea.","NASA offers observations and global climate visualizations, not an Egypt-specific reconstruction on this page.","Aswan High Dam changed the regulation of Nile water; impacts include displacement.","Compare contemporary coastal imagery and dated evidence using NASA resources."]],
 environment:[
 ["About 11,500 years ago","Investigate early Holocene landscapes without assuming a direct settlement response.","Political boundaries cannot be inferred from sediment.","Ancient trade routes are not documented at this time by this study.","Sediment cores near Luxor support reconstruction of Holocene Nile dynamics.","Nile channel history is reconstructed using sediments and dating, not modern imagery alone.","Separate sea-level evidence from river-channel evidence."],
 ["About 4,000 years ago","Nile valley landscape change may have affected land use; specific responses require archaeological evidence.","River shifts alone do not show political boundaries.","Sediments do not identify trade routes.","A 2024 study documents a change in Nile behavior near Luxor around this time.","Researchers reconstruct a transition away from river incision near Luxor.","Local Nile sediment evidence is not a complete coastal reconstruction."],
 ["Recent centuries","Compare historical maps with modern settlement observations.","Political changes need historical sources independent of climate.","Historical maps may document routes; verify their dates.","Historical and modern climate observations operate at a different scale from the Holocene.","Compare historic maps with modern maps; avoid attributing changes to one cause.","Compare dated coast maps, accounting for mapping methods."],
 ["Present day","Earth observations can document land cover and settlements.","Modern borders are not environmental data.","Transport maps are distinct from geological observations.","NASA climate interactives visualize observed global change.","Modern river mapping is not a historical reconstruction.","Satellite imagery can help compare coastal changes at specified dates."]],
 deep:[
 ["250 million years ago","Human settlements did not exist at this timescale.","No human political borders existed.","Human trade did not exist.","Explore paleoclimate models independently of recent climate observations.","Modern Nile geography cannot be projected back to this time.","Pangaea-era continents differ from the modern arrangement."],
 ["100 million years ago","Human settlement history is much more recent.","Human political borders did not exist.","Human trade did not exist.","Climate reconstruction uses geological evidence and models.","Do not use the present Nile as a proxy for deep-time drainage.","Explore how continents and oceans shifted during geological time."],
 ["Present day","Current cities exist on a continually changing planet.","Modern borders belong to human history, not plate geology.","Trade is a human phenomenon.","NASA observations cover recent changes; geological records span much longer.","The present Nile is a modern geographic reference.","EarthViewer compares continental positions across geological time."]]};
 const topics=["people","politics","trade","climate","rivers","coast"];const titles=["Settlements and people","Political history","Trade routes","Climate and environment","Rivers","Land and coastlines"];
 function update(reset=false){let scale=$("#scale").value,rows=groups[scale];let slider=$("#time");slider.max=rows.length-1;if(reset)slider.value=0;let i=Math.min(Number(slider.value),rows.length-1);let j=topics.indexOf($("#motion-topic").value);let p=rows[i];$("#date-label").textContent=p[0];slider.setAttribute("aria-valuetext",p[0]);$("#motion-title").textContent=p[0]+" · "+titles[j];$("#motion-description").textContent=p[j+1];let source=scale==="deep"?earth:scale==="environment"?(i===3?nasa:i===2?loc:nile):i===3?loc:j===3||j===5?nasa:j===4?nile:i===0&&j===2?"https://collezionepapiri.museoegizio.it/en-GB/document/9/":i===0?"https://giza.fas.harvard.edu/":i===1?"https://papyri.info/":modernSrc;$("#motion-source").href=source}
 $("#scale").onchange=()=>update(true);$("#time").oninput=()=>update();$("#motion-topic").onchange=()=>update();update();
}

if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
