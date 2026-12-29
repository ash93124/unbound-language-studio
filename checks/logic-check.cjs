// Runs app logic with a small DOM fixture and native canvas, not a browser.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas');
const root=require('path').resolve(__dirname,'..'),html=fs.readFileSync(root+'/practice/index.html','utf8');
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.hidden=false;this.disabled=false;this.value='';this.attributes={};this.style={};this.files=[];this.checked=false;this.name='';this.type='';this.scrollHeight=0;this.className='';this.dataset={};if(tag==='canvas')this.native=createCanvas(660,330);}
 append(...els){this.children.push(...els);for(const el of els){el.parent=this;if(this.tag==='select'&&this.children.length===1)this.value=el.value;}}
 replaceChildren(...els){this.children=[];this.append(...els);}
 setAttribute(k,v){this.attributes[k]=v;}
 getAttribute(k){return this.attributes[k];}
 set width(v){if(this.native)this.native.width=v;else this._width=v;}
 get width(){return this.native?this.native.width:this._width;}
 set height(v){if(this.native)this.native.height=v;else this._height=v;}
 get height(){return this.native?this.native.height:this._height;}
 getContext(...a){return this.native.getContext(...a);}
 getBoundingClientRect(){return {left:0,top:0,x:0,y:0,width:600,height:300};}
 setPointerCapture(){}
 click(){if(this.onclick)this.onclick({target:this});}
 reset(){}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);}
 querySelector(s){return flatten(this).find(e=>s==='[type=submit]'?e.type==='submit':false);}
}
const flatten=e=>e.children.flatMap(c=>[c,...flatten(c)]);
const ids={};for(const m of html.matchAll(/<([a-z-]+)[^>]*\sid="([^"]+)"[^>]*>/g))ids[m[2]]=new Element(m[1]);
for(const id of ['resource-type','resource-language'])ids[id].value='all';ids['scenario'].value='cafe';ids['custom-dir'].value='ltr';
const nav=new Element('nav'),submit=new Element('button');submit.type='submit';ids['chat-form'].append(submit);
const doc={getElementById:id=>ids[id],createElement:tag=>new Element(tag),createTextNode:text=>Object.assign(new Element('text'),{textContent:text}),body:new Element('body'),querySelector:s=>{if(s==='nav')return nav;const m=s.match(/input\[name="q(\d+)"\]:checked/);if(m)return flatten(ids.questions).find(e=>e.tag==='input'&&e.name==='q'+m[1]&&e.checked);return null;},querySelectorAll:s=>s==='nav button'?nav.children:[]};
const storage=new Map(),events={};const sandbox={console,document:doc,window:null,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},navigator:{},location:{protocol:'file:',search:'',hash:'',href:'file:///studio/practice/index.html'},devicePixelRatio:2,requestAnimationFrame:fn=>fn(),Option:class extends Element{constructor(t,v){super('option');this.textContent=t;this.value=v;}},crypto:require('crypto').webcrypto,URL,URLSearchParams,Blob,Intl,Date,Math,Set,Map,JSON,Number,Error,Object,Array,String,Promise,confirm:()=>true,setTimeout:fn=>fn(),addEventListener:(k,fn)=>events[k]=fn,print:()=>{}};sandbox.window=sandbox;const context=vm.createContext(sandbox),run=s=>vm.runInContext(s,context);run(html.split('<script>')[1].split('</script>')[0]);const lines=[];async function test(name,fn){await fn();lines.push('PASS '+name);}
(async()=>{
await test('App initializes all eight stations with no syntax/runtime exception',()=>{assert.equal(nav.children.length,8);assert.match(ids.summary.textContent,/0 XP/);});
await test('Flashcard progression uses unique IDs and toggles XP deterministically',()=>{run('renderCards()');const card=ids['vocab-grid'].children[0],learn=card.children.at(-1).children[2];learn.click();assert.equal(run('xp()'),10);learn.click();assert.equal(run('xp()'),0);});
await test('Builder completion is awarded once',()=>{run("selected=[0,1,2,3]; $('check-builder').onclick(); $('check-builder').onclick()");assert.equal(run('xp()'),25);});
await test('Quiz rejects incomplete answers and awards only best-score delta',()=>{ids['submit-quiz'].click();assert.match(ids['quiz-feedback'].textContent,/each question/);const inputs=flatten(ids.questions).filter(e=>e.tag==='input');inputs[1].checked=true;inputs[4].checked=true;ids['submit-quiz'].click();ids['submit-quiz'].click();assert.equal(run('xp()'),55);});
await test('Resource filters hide six unverified free-access leads by default',()=>{run("$('resource-language').value='all'; $('resource-type').value='all'; renderResources()");assert.equal(ids['resource-grid'].children.length,30);ids['include-leads'].checked=true;run('renderResources()');assert.equal(ids['resource-grid'].children.length,36);ids['include-leads'].checked=false;run("$('resource-language').value='he'; $('resource-type').value='ref';renderResources()");assert.ok(ids['resource-grid'].children.some(c=>c.children.some(e=>e.textContent==='Pealim Hebrew verb tables')));assert.ok(!ids['resource-grid'].children.some(c=>c.children.some(e=>e.textContent==='Tofugu Hiragana guide')));});
await test('Strict schema rejects invalid versions, scores, locale tags and prototype IDs',()=>{for(const edit of ["s.version=99","s.traced={'es-1':{score:101,attempts:1,interval:1,nextReview:1}}","s.customItems=[{id:'constructor',text:'x',meaning:'x',reading:'',lang:'es',voice:'es-ES',dir:'ltr'}]","s.customItems=[{id:'cust-test',text:'x',meaning:'x',reading:'',lang:'bad_tag',voice:'',dir:'ltr'}]"]){assert.throws(()=>run('(function(){const s=empty();'+edit+';return validate(s);})()'));}});
await test('Export state round-trips and import is idempotent without XP inflation',()=>{const before=run('xp()');run('state=merge(validate(JSON.parse(JSON.stringify(state))))');assert.equal(run('xp()'),before);run('state=merge(validate(JSON.parse(JSON.stringify(state))))');assert.equal(run('xp()'),before);});
await test('Invalid file import leaves current state unchanged',async()=>{const before=run('JSON.stringify(state)');await ids['import-file'].onchange({target:{files:[{size:20,text:async()=>'{"version":99}'}],value:'x'}});assert.match(ids['bank-feedback'].textContent,/rejected/);assert.equal(run('JSON.stringify(state)'),before);});
await test('Custom cards preserve RTL, language and plain-text notes',()=>{ids['custom-text'].value='שלום';ids['custom-meaning'].value='<img src=x onerror=alert(1)>';ids['custom-reading'].value='shalom';ids['custom-lang'].value='he';ids['custom-voice'].value='he-IL';ids['custom-dir'].value='rtl';ids['custom-form'].onsubmit({preventDefault(){},target:{reset(){}}});assert.equal(ids.prompt.dir,'rtl');assert.match(ids.hint.textContent,/<img/);assert.equal(ids.hint.children.length,0);});
await test('Conflicting custom IDs reject import without mutating current state',()=>{assert.throws(()=>run('(function(){const s=validate(state);s.customItems[0].text="conflict";return merge(s);})()'));assert.equal(run('state.customItems[0].text'),'שלום');});
const ev=(id,type='mouse',x=150,y=150)=>({pointerId:id,pointerType:type,button:0,clientX:x,clientY:y,pressure:.5,preventDefault(){}});
await test('Pen filter, pointer ownership, cancellation and single-dot drawing',()=>{run("lang='ja';loadItem(0)");ids['pen-only'].checked=true;ids.pad.onpointerdown(ev(1));assert.equal(run('strokes.length'),0);ids['pen-only'].checked=false;ids.pad.onpointerdown(ev(1));ids.pad.onpointermove(ev(2,'touch',500,250));assert.equal(run('strokes[0].length'),1);ids.pad.onpointercancel(ev(1));assert.equal(run('activePointer'),null);assert.ok(run('ctx.getImageData(300,300,1,1).data[3]')>0);});
await test('Normalized stroke data survives canvas resize and undo',()=>{const before=run('JSON.stringify(strokes)');run('resize()');assert.equal(run('JSON.stringify(strokes)'),before);ids.undo.click();assert.equal(run('strokes.length'),0);});
await test('Guide mask excludes ruled guidelines, empty ink scores zero',()=>{assert.equal(run('overlap()'),0);assert.equal(run('(function(){const c=make("canvas");c.width=600;c.height=300;glyph(c.getContext("2d"),600,300,"#000");return c.getContext("2d").getImageData(0,150,1,1).data[3]})()'),0);});
await test('Writing attempts are saved and review timestamps set without false mastery',()=>{ids.pad.onpointerdown(ev(3));ids.pad.onpointerup(ev(3));ids['trace-save'].click();assert.equal(run("state.traced['ja-1'].attempts"),1);assert.ok(run("state.traced['ja-1'].nextReview")>Date.now());assert.match(ids['trace-feedback'].textContent,/does not assess stroke order/);});
await test('Roleplay adapter returns a scripted response without evaluating learner markup',async()=>{run("lang='es';renderChat();$('reply').value='<img onerror=alert(1)>'");await ids['chat-form'].onsubmit({preventDefault(){}});assert.equal(run("state.chats['es:cafe'].length"),3);const text=ids['chat-log'].children[1].children[1];assert.equal(text.textContent,'<img onerror=alert(1)>');assert.equal(text.children.length,0);});
await test('Storage write failure leaves in-session practice usable with a warning',()=>{sandbox.localStorage.setItem=()=>{throw Error('quota')};run("persist('test')");assert.equal(ids['storage-warning'].hidden,false);assert.match(ids['storage-warning'].textContent,/could not save/);});
console.log(lines.join('\n'));
})().catch(e=>{console.error(lines.join('\n'));console.error(e);process.exitCode=1});
