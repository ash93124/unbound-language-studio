(()=>{'use strict';
const root=document.documentElement;
let preferences={};try{preferences=JSON.parse(localStorage.getItem('unbound-wayfinder-reading-v1')||'{}')||{}}catch{}
for(const [id,key,cls] of [['gw-large','large','gw-large'],['gw-contrast','contrast','gw-contrast']]){
 const c=document.getElementById(id);if(!c)continue;c.checked=!!preferences[key];root.classList.toggle(cls,c.checked);
 c.addEventListener('change',()=>{root.classList.toggle(cls,c.checked);preferences[key]=c.checked;try{localStorage.setItem('unbound-wayfinder-reading-v1',JSON.stringify(preferences))}catch{}})
}
const routes={"collections": "library/#collections", "research-rooms": "research-rooms.html#research-rooms", "research-next": "research-rooms.html#research-next", "psychology": "psychology.html#psychology", "theosophy": "theosophy.html#theosophy", "trails": "trails.html#trails", "discoveries": "trails.html#discoveries", "manuscripts": "manuscripts.html#manuscripts", "thought": "thought.html#thought", "wings": "history.html#wings", "timeline": "history.html#timeline", "academy": "academy.html#academy", "study": "study.html#study", "scriptorium": "scriptorium/index.html", "infinite-archive": "infinite-archive/index.html", "home": "index.html"};
if(document.querySelector('.gw-hero')&&location.hash){let h;try{h=decodeURIComponent(location.hash.slice(1))}catch{};if(h&&routes[h]&&h!=='home'){location.replace(routes[h]);return}if(h?.startsWith('thinker-')){location.replace('thought.html#'+encodeURIComponent(h));return}if(h?.startsWith('trail-')){location.replace('trails.html#'+encodeURIComponent(h));return}}
const query=new URLSearchParams(location.search),field=query.get('field'),term=query.get('term');
if(field&&term&&['search','source-search','word-search','topic-search','psych-search','room-search'].includes(field)){
 const input=document.getElementById(field);if(input&&input.type==='search'){input.value=term;input.dispatchEvent(new Event('input',{bubbles:true}));}
}
if(location.hash){window.addEventListener('load',()=>{try{const n=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(n)n.scrollIntoView({block:'start',behavior:'instant'})}catch{}})}
})();
