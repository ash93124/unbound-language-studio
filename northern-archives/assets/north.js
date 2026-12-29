'use strict';
const $=id=>document.getElementById(id), room=document.body.dataset.room,tool=$('tool'),all=[...document.querySelectorAll('article')];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('þ','th').replaceAll('ð','d').replaceAll('æ','ae').replaceAll('ø','o');
const mount=h=>{tool.innerHTML=h;tool.hidden=false};
const options=a=>a.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');
const key='unbound-northern-v015';
let state={notes:{},learned:[],score:0,attempts:0,runes:0};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));$('notice').textContent='Saved on this device.'}catch{$('notice').textContent='Storage unavailable. Export your notes before leaving.'}}
if($('find')){
 document.querySelector('.filters').hidden=false;
 function filter(){let n=0;for(const a of all){a.hidden=!norm(a.textContent).includes(norm($('find').value))||!!$('kind').value&&a.querySelector('small').textContent!==$('kind').value;if(!a.hidden)n++}$('matches').textContent=n+' entries'}
 $('find').oninput=$('kind').onchange=filter;filter();
}
if(room==='academy'){
 mount('<h2>Vocabulary practice</h2><label>Language <select id="language">'+options(vocabulary.map(x=>x[0]))+'</select></label> <label>Compare <select id="pair">'+options(vocabulary.map(x=>x[0]))+'</select></label><p>Use the listed form for each card. Old Norse heill addresses one male and þǫkk is the noun “thanks”. Modern speech depends on installed voices.</p><form id="quiz"><span id="lesson"></span><input id="answer" aria-label="Your translation" required autocomplete="off"><button id="grade">Check</button></form><output id="feedback"></output><button id="reveal">Reveal</button> <button id="hear">Listen</button> <button id="next">Next card →</button><output id="score"></output><details><summary>Compare all twelve words</summary><pre id="pairs"></pre></details>');
 $('pair').value=4;
 let pos=0,row=[],deck=[],done;
 function show(){
 if(!deck.length){deck=meanings.map((_,i)=>i);for(let j=11;j;j--){let z=Math.floor(Math.random()*(j+1));[deck[j],deck[z]]=[deck[z],deck[j]]}}
 pos=deck.pop();done=false;row=vocabulary[$('language').value];$('lesson').textContent=meanings[pos];$('feedback').textContent=$('answer').value='';$('grade').disabled=false;
 $('score').textContent=state.score+' correct in '+state.attempts+' attempts · '+state.learned.length+' different cards learned';
 compare()}
 function compare(){let other=vocabulary[$('pair').value];$('pairs').textContent=meanings.map((m,i)=>m+'   ·   '+row[i+2]+'   /   '+other[i+2]).join('\n')}
 $('pair').onchange=compare;$('language').onchange=()=>{deck=[];show()};$('next').onclick=show;
 function check(reveal){if(done)return;done=true;let a=row[pos+2],ok=!reveal&&$('answer').value.trim().normalize().toLowerCase()===a.normalize().toLowerCase();$('feedback').textContent=(ok?'Correct! ':'Review · ')+a;$('grade').disabled=true;
 if(!reveal){state.attempts++;if(ok){state.score++;state.learned=[...new Set([...state.learned,row[1]+pos])]}save();$('score').textContent=state.score+' correct in '+state.attempts+' attempts · '+state.learned.length+' different cards learned'}}
 $('quiz').onsubmit=e=>{e.preventDefault();check(false)};$('reveal').onclick=()=>check(true);
 $('hear').onclick=()=>{const voice=window.speechSynthesis?.getVoices().find(v=>v.lang.split(/[-_]/)[0]===row[1]);if(!voice||row[1]==='non'){$('feedback').textContent='No matching voice available. See the pronunciation lessons below.';return}let u=new SpeechSynthesisUtterance(row[pos+2]);u.voice=voice;u.lang=voice.lang;speechSynthesis.speak(u)};show()
}
if(room==='runes'){
 const sets=[
 ['Elder Futhark','ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ','fuþarkgwhnijïpzstbemlŋdo','Early Germanic row · 24 signs. ï is a conventional label.'],
 ['Younger Futhark','ᚠᚢᚦᚬᚱᚴᚼᚾᛁᛅᛋᛏᛒᛘᛚᛦ','fuþąrkhniastbmlʀ','Viking Age long-branch row · 16 signs. k may also represent g.'],
 ['Medieval Scandinavian','ᛆᛒᛍᛑᛂᚠᚵᚼᛁᚴᛚᛘᚿᚮᛔᚱᛋᛏᚢᚡᛦᚦᛅᚯ','abcdefghiklmnoprstuvyþæø','Selected medieval forms. Dots can distinguish voiced sounds. Local inventories vary.'],
 ['Dalecarlian','ᛆᛒᛑᛂᚠᚵᚼᛁᚴᛚᛘᚿᚮᛔᚱᛋᛏᚢᚡᛦᛅᚯ','abdefghiklmnoprstuvyäö','Dalarna, early modern into recent centuries. Shared Unicode approximations only. Local variants and Latin mixtures need a dated facsimile.']];
 mount('<h2>Writing laboratory</h2><label>Alphabet <select id="alphabet">'+options(sets.map(x=>x[0]))+'</select></label><p id="context"></p><div id="pad"></div><label for="writing">Your reading</label><textarea id="writing" spellcheck="false"></textarea><output id="latin"></output><button id="erase">Backspace</button> <button id="clear">Clear</button> <button id="copy">Copy runes</button> <button id="print">Print worksheet</button><p>Character transliteration only. Switching rows changes the reading key. Use ? for uncertainty and – for an unreadable sign.</p><h2>Recognize a rune</h2><form id="recognize"><span class="rune" id="glyph"></span><input id="guess" required aria-label="Transliteration"><button>Check rune</button></form><output id="result"></output><h2>Handwriting</h2><p>Draw with a finger or pointer. Use the keyboard above for text entry. Save a sketch before leaving.</p><canvas id="ink" aria-label="Rune sketch pad" width="1120" height="400"></canvas><button id="reset">Clear sketch</button> <button id="png">Save sketch</button><div id="sheet"></div>');
 let chars,letters,i;const w=$('writing');
 function render(){ $('latin').textContent=Array.from(w.value,c=>letters[chars.indexOf(c)]||c).join('')}
 function ask(){i=Math.floor(Math.random()*chars.length);$('glyph').textContent=chars[i];$('guess').value=''}
 function keys(){let [title,c,l,d]=sets[$('alphabet').value];chars=c;letters=l;$('context').textContent=d;$('pad').replaceChildren();
 for(const r of c+'᛫?–[] '){let b=document.createElement('button');b.textContent=r;let sub=document.createElement('small');sub.textContent=l[c.indexOf(r)]||(r===' '?'space':r);b.append(sub);b.onclick=()=>{w.setRangeText(r,w.selectionStart,w.selectionEnd,'end');render()};$('pad').append(b)}
 $('result').textContent='';render();ask()}
 $('alphabet').onchange=keys;w.oninput=render;keys();
 $('erase').onclick=()=>{w.setRangeText('',w.selectionStart===w.selectionEnd?Math.max(0,w.selectionStart-1):w.selectionStart,w.selectionEnd,'end');render()};$('clear').onclick=()=>{w.value='';render()};
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(w.value);$('notice').textContent='Copied.'}catch{w.select();$('notice').textContent='Use your device’s Copy command.'}};
 $('recognize').onsubmit=e=>{e.preventDefault();let ok=$('guess').value.trim()===letters[i];if(ok){state.runes++;save()}$('result').textContent=(ok?'Correct · ':'Review · ')+chars[i]+' = '+letters[i]+' · '+state.runes+' correct';ask()};
 $('print').onclick=()=>{$('sheet').innerText=sets[$('alphabet').value][0]+'\n'+w.value+'\n'+Array.from(chars,(r,j)=>r+'  '+letters[j]+'   _____________________').join('\n');print()};
 const canvas=$('ink'),ctx=canvas.getContext('2d');ctx.lineWidth=7;ctx.lineCap='round';ctx.strokeStyle='#142627';
 function point(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))};canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}};
 $('reset').onclick=()=>ctx.clearRect(0,0,1120,400);$('png').onclick=()=>{let a=document.createElement('a');a.download='runes.png';a.href=canvas.toDataURL();a.click()}
}
if(room==='genealogy'){
 const ties=['Búri|father of|Borr','Borr|father of|Óðinn','Bestla|mother of|Óðinn','Borr|father of|Vili','Borr|father of|Vé','Óðinn|spouse of|Frigg','Óðinn|father of|Þórr','Jörð|mother of|Þórr','Þórr|spouse of|Sif','Sif|mother of|Ullr','Óðinn|father of|Baldr','Frigg|mother of|Baldr','Baldr|spouse of|Nanna','Nanna|mother of|Forseti','Baldr|father of|Forseti','Óðinn|father of|Víðarr','Óðinn|father of|Váli','Njörðr|father of|Freyr','Njörðr|father of|Freyja','Njörðr|spouse of|Skaði','Freyr|spouse of|Gerðr','Freyja|spouse of|Óðr','Bragi|spouse of|Iðunn','Laufey|mother of|Loki','Fárbauti|father of|Loki','Loki|mother of|Sleipnir','Svaðilfari|father of|Sleipnir','Óðinn|father of (Snorri)|Týr','Hymir|father of (Hymiskviða reading)|Týr'];
 for(const c of ['Fenrir','Hel','Jörmungandr'])ties.push('Loki|father of|'+c,'Angrboða|mother of|'+c);
 const edges=ties.map(t=>t.split('|')),names=[...new Set(edges.flatMap(([a,,b])=>[a,b]))].sort();
 mount('<h2>Follow a family line</h2><p>Based on the Prose Edda unless specified. Select a relative to follow their other connections.</p><label>Figure <select id="who">'+options(names)+'</select></label><div id="family"></div>');
 function trace(n){$('who').value=names.indexOf(n);$('family').replaceChildren();for(const [a,r,b] of edges)if(n===a||n===b){let p=document.createElement('p'),btn=document.createElement('button'),x=n===a?b:a;btn.textContent=x;btn.onclick=()=>trace(x);p.append(n===a?n:btn,' → '+r+' → ',n===a?btn:n);$('family').append(p)}}
 $('who').onchange=()=>trace(names[$('who').value]);trace('Óðinn')
}
if(room==='manuscripts'){
 const excerpts=[
 ['Völuspá 1','Hljóðs bið ek allar / helgar kindir','I ask all sacred kindreds for a hearing.','The seer first asks for attention. Compare ek with later Icelandic ég. Who is addressed?'],
 ['Hávamál 1','Gáttir allar / áðr gangi fram','All entrances, before one goes forward…','The sentence continues beyond this fragment. Mark the missing predicate before translating.'],
 ['Völuspá 19','Ask veit ek standa / heitir Yggdrasill','I know an ash standing, called Yggdrasill.','Ask is the object form of askr. Compare the name in a manuscript image.'],
 ['Gylfaginning · opening','Gylfi konungr réð þar löndum er nú heitir Svíþjóð.','King Gylfi ruled the lands now called Sweden.','Notice nú. The narrator describes the past using a place name familiar to the audience.']];
 mount('<h2>Parallel reader</h2><p>Short normalized Old Norse study passages, with original English glosses. Slashes mark verse lines. Consult an edition for variants or diplomatic readings.</p><label>Passage <select id="passage">'+options(excerpts.map(x=>x[0]))+'</select></label> <button id="bigger">Larger text</button><div id="reading"><p lang="non" id="original"></p><details id="translation"><summary>Translation and reading note</summary><p id="gloss"></p></details></div><p><a id="transcribe">Transcribe in your notebook →</a></p><a href="../resources/">Find editions and manuscript images</a>');
 function read(){const [t,s,g,n]=excerpts[$('passage').value];$('original').textContent=s;$('gloss').textContent=g+' '+n;$('translation').open=false;$('transcribe').href='../student-scriptorium/?record='+encodeURIComponent(t)+'&sample='+encodeURIComponent(s)}
 $('passage').onchange=read;$('bigger').onclick=()=>{const big=$('reading').style.fontSize==='30px';$('reading').style.fontSize=big?'22px':'30px';$('bigger').textContent=big?'Larger text':'Standard text'};read()
}
if(room==='symbols'){
 mount('<h2>Identify a possible parallel</h2><label>Observed feature <select id="feature">'+options(['Hammer pendant','Eight arms with different ends','Three interlocked triangles','Repeated radial forks','Insufficient detail'])+'</select></label><output id="lead"></output>');
 function match(){let a=all[$('feature').value];$('lead').textContent=a?'Compare '+a.querySelector('h2').textContent+'. '+a.querySelector('p').textContent:'Record the object number, material, find context and scale before identifying it.'}
 $('feature').onchange=match;match()
}
if(room==='calendars'){
 mount('<h2>Read a calendar row</h2><label>Year CE <input type="number" id="year" min="1" max="9999" value="1541"></label> <label>Day in seven-day cycle <select id="day">'+options(['1','2','3','4','5','6','7'])+'</select></label><output id="cycle"></output><p>Divide the year by 19, take the remainder and add one. This reconstructed row uses three additional signs after the sixteen Younger Futhark runes. The weekday row repeats independently from a chosen start day. Historical staffs vary.</p>');
 function cycle(){let y=Number($('year').value);$('cycle').textContent=Number.isInteger(y)&&y>0&&y<=9999?'Golden number '+(y%19+1)+' · '+'ᚠᚢᚦᚬᚱᚴᚼᚾᛁᛅᛋᛏᛒᛘᛚᛦᛮᛯᛰ'[y%19]+'　 Weekday sign '+'ᚠᚢᚦᚬᚱᚴᚼ'[$('day').value]:'Enter a year from 1 through 9999.'}
 $('year').oninput=$('day').onchange=cycle;cycle()
}
if(room==='student-scriptorium'){
 mount('<h2>Study record</h2><p id="stats"></p><label>Notebook page <select id="pages"></select></label> <button id="new">New page</button><p id="sample" lang="non"></p><label>Title <input id="title" maxlength="180"></label><label for="source">Source, shelfmark and folio</label><textarea id="source"></textarea><label for="trans">Transcription</label><textarea id="trans"></textarea><label for="notes">Observations and uncertainties</label><textarea id="notes"></textarea><button id="store">Save page</button> <button id="backup">Export notebook and progress</button><output id="message"></output>');
 $('stats').textContent=state.learned.length+' of 108 cards learned · '+state.score+' correct in '+state.attempts+' attempts · '+state.runes+' runes recognized';
 const q=new URLSearchParams(location.search),fields=['title','source','trans','notes'];let id=null,dirty=false;
 function openPage(i,initial=false){if(dirty&&!confirm('Discard unsaved changes?')){$('pages').value=id||'';return}id=i;dirty=false;let obj=state.notes[i]||{};for(const f of fields)$(f).value=obj[f]||'';$('sample').textContent=obj.sample||'';if(initial&&!i){$('title').value=(q.get('record')||'').slice(0,180);$('sample').textContent=q.get('sample')||''}list()}
 function list(){$('pages').replaceChildren(new Option('New page',''));for(const [i,n] of Object.entries(state.notes))$('pages').add(new Option(n.title,i));$('pages').value=id||''}
 fields.forEach(f=>$(f).oninput=()=>{dirty=true;$('message').textContent='Unsaved changes'});$('pages').onchange=()=>openPage($('pages').value);$('new').onclick=()=>openPage(null);
 $('store').onclick=()=>{if(!$('title').value.trim()){$('message').textContent='Give this page a title.';return}id=id||String(Date.now());state.notes[id]={sample:$('sample').textContent,...Object.fromEntries(fields.map(f=>[f,$(f).value]))};dirty=false;save();list();$('message').textContent=$('notice').textContent};
 $('backup').onclick=()=>{if(dirty){$('store').click();if(dirty)return}let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='northern-notebook.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 openPage(Object.keys(state.notes).find(i=>state.notes[i].title===q.get('record')),true)
}
