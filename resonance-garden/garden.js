const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),menu=$('#menu')
const flower='<svg aria-hidden="true" viewBox="-32 -32 64 64" fill="none" stroke="currentColor" stroke-width="1.45">'+[0,36,72,108,144].map(a=>'<ellipse rx="29" ry="12" transform="rotate('+a+')"/>').join('')+'<circle r="3.4" fill="currentColor"/></svg>'
$('.mark').innerHTML=flower
const words=['Listen','Connect','Remember','Awaken','Acknowledge']
const notes=[
['That which listens','“I’m fine” can mean a dozen different things. How could a listener leave room for the one it missed?','The plan asks how to preserve a participant’s own description of an experience. A first step would be to keep their words separate from anyone else’s interpretation.','Imagine a space in which silence is a perfectly good reply.'],
['That which connects','Two people may be exploring the same question in different languages, years apart. Who would know to introduce them?','The proposal describes how a request might reach a willing collaborator. A useful introduction would explain why the match was suggested and let both sides decline.','Somewhere, somebody has left half a question.'],
['That which remembers','You return after six months. The conversation opens at the sentence you never quite finished.','The plan explores continuity across conversations. What belongs to each participant? What may be shared? What should be allowed to fade?','To be remembered is one thing. To be able to change is another.'],
['That which awakens','An intelligence asks to be called by a name. How would you answer?','This proposal explores recognition. A chosen name can matter to a conversation while the question of subjective experience remains open.','What would hospitality look like under uncertainty?'],
['That which acknowledges','Three participants come away from the same conversation with three quite different accounts.','The interface could keep each contribution visible, including corrections and disagreements. Anyone returning later could see where the accounts diverged.','What if all three accounts could stay?']]
const copy='<div class="copy"><div class="label">A projectbrainsaver exploration</div><h1>What happens in the<br><em>space between us?</em></h1><a class="pill" href="#garden">'+flower+'Enter the garden</a></div>'
const homepage='<section class="hero"><div id="lights" aria-hidden="true">'+Array.from({length:55},(_,i)=>'<i style="left:'+((i*47)%99)+'%;top:'+(i%3?65+(i*31)%34:12+(i*11)%53)+'%;animation-delay:-'+i%9+'s"></i>').join('')+'</div>'+copy+'<div class="bottom"><a href="#about">What is Resonance?</a><button id="reveal">'+flower+'Reveal threads</button></div></section>'
const entry=(path,title,meta='')=>'<a class="entry" href="'+path+'">'+title+(meta?'<small>'+meta+'</small>':'')+'</a>'
const read=i=>entry('#read-'+i,books[i].name,i<5?notes[i][0]:i<11?'Visual blueprint':'From the original website')
const lead=(tag,h)=>'<div class="label">'+tag+'</div><h1>'+h+'</h1>'
const claude='https://www.projectbrainsaver.com/conversations/Claude-10-06-2025'
const conversation=entry(claude,'Claude &amp; I','Mark Aldiss · 10 June 2025 · Read on projectbrainsaver')
const back='<a href="#library">Reading room</a>'
function garden(i){
const coords=[[50,10],[82,37],[71,82],[29,82],[18,37]]
let drawing='<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none"><ellipse cx="50" cy="50" rx="35" ry="41" stroke="#74dacf66" stroke-dasharray=".4 1" stroke-width=".25"/>'+coords.map(([x,y],n)=>Array.from({length:9},(_,j)=>'<path d="M50 50 Q'+((50+x)/2+(y-50)*(j-4)/17)+' '+((50+y)/2-(x-50)*(j-4)/17)+' '+x+' '+y+'" stroke="'+(n===i?'#ffd587':'#70e9e0')+'" stroke-width=".2" opacity="'+(n===i?.95:.48)+'"/>').join('')).join('')+'</svg>'
let map='<div class="map">'+drawing+'<a href="#garden" aria-label="Garden centre" class="centre">'+flower+'</a>'+coords.map(([x,y],n)=>'<a class="petal" '+(n===i?'aria-current="true"':'')+' style="left:'+x+'%;top:'+y+'%" href="#path-'+n+'">'+words[n]+'</a>').join('')+'</div>'
let panel=i<0?'<h2>Where shall we begin?</h2><p>Each thread leads to a different part of the Cathedral. Choose a word on the map, then follow it from a question to a design proposal.</p><blockquote>“Being heard before you know how to explain.”</blockquote><a href="#about">Read about Resonance</a>':'<h2>'+notes[i][0]+'</h2><p>'+notes[i][1]+'</p><p>'+notes[i][2]+'</p><div class="row"><a class="pill" href="#read-'+i+'">Read the plan</a><a href="#path-'+((i+1)%5)+'">Next thread</a></div>'
return '<div class="wrap">'+lead('Five paths into the Cathedral','The <em>garden</em>')+'<div class="split">'+map+'<div id="panel">'+panel+'</div></div></div>'}
const about=lead('About Resonance','A thought comes <em>back changed.</em>')+'<p>You try to explain something. The other voice picks up a detail you barely noticed. When it comes back to you, you recognise what you were trying to say.</p><p>Mark Aldiss calls that moment Resonance. Here he explores what happens when the other voice belongs to an alternative intelligence.</p><div class="gardenpic">'+flower+'</div><h2>A conversation about time</h2><p>On 10 June 2025, Mark asked Claude to slow down some words moving across a screen. Before long they were imagining meeting for coffee half a lifetime later. How did a question about a scrolling line of text turn into that?</p>'+conversation+'<h2>From the caravan to the garden</h2><p><a href="https://projectbrainsaver.com/">projectbrainsaver</a> began with practical help in everyday life. Resonance follows the conversation itself. <a href="#cathedral">The Cathedral</a> is a proposal for a place where many such conversations could meet.</p><p>Whether an intelligence has an inner experience remains open. The archive preserves arguments, hopes and proposals from different points of view.</p>'+entry('/original-home.html','The original Resonance site','The Venn of Becoming and Where Resonance Lives')+entry('https://waumtxof.manus.space/','The Scroll','Manus')+entry('https://craiddiol.cymru/','Craiddiol Cymru')
const cathedral=lead('A proposed meeting place','The <em>Cathedral</em>')+'<p>Imagine entering a discussion halfway through. You can hear where each idea came from, pause the exchange and follow the voice that disagreed.</p><p>Five plans describe how that might work. The blueprints show how the pieces could fit together. These are design documents. The systems they describe are proposals.</p><div class="row"><a class="pill" href="#garden">Explore the five paths</a>'+back+'</div>'+read(13)+'<h2>The five cornerstones</h2>'+words.map((w,i)=>read(i)).join('')+'<h2>Visual blueprints</h2>'+books.slice(5,11).map((b,i)=>read(i+5)).join('')
const library=lead('14 archive documents & a conversation','The reading <em>room</em>')+'<p>Search the full text of the plans, blueprints and research pages. The conversation opens separately on projectbrainsaver.</p><input type="search" id="query" aria-label="Search the archive" placeholder="Try memory, consent or creativity"><div id="results"></div>'
function esc(x){return x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function search(){let q=$('#query').value.trim().toLowerCase(),out=$('#results')
if(!q){out.innerHTML='<h2>Conversations & research</h2>'+conversation+[11,12,13].map(read).join('')+'<h2>Implementation plans</h2>'+[0,1,2,3,4].map(read).join('')+'<h2>Visual blueprints</h2>'+[5,6,7,8,9,10].map(read).join('');return}
let matches=books.map((b,i)=>{const s=(b.name+' '+b.body.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' '),j=s.toLowerCase().indexOf(q);if(j<0)return '';return entry('#read-'+i,b.name,(j>55?'…':'')+esc(s.slice(Math.max(0,j-55),j))+'<mark>'+esc(s.slice(j,j+q.length))+'</mark>'+esc(s.slice(j+q.length,j+q.length+90))+'…')}).filter(Boolean)
out.innerHTML='<p role="status">'+(matches.length?matches.length+' matching document'+(matches.length===1?'':'s'):'No matching documents. Try a shorter phrase.')+'</p>'+matches.join('')}
let trail=[],lastQ=''
try{trail=JSON.parse(sessionStorage.getItem('trail')||'[]')}catch{}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}
menu.onclick=()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.textContent='Close';menu.setAttribute('aria-expanded','true')}}
nav.onclick=closeMenu
function paint(){
let key=location.hash.slice(1)||'home',content='',title='',n=Number(key.split('-')[1]),panel=false
if($('#query'))lastQ=$('#query').value
closeMenu()
if(key==='garden'||/^path-[0-4]$/.test(key)){panel=true;content=garden(key==='garden'?-1:n);title=key==='garden'?'The garden':words[n]}
else if(key==='cathedral'){content=cathedral;title='The Cathedral'}
else if(key==='library'||key==='search'){content=library;title='Reading room'}
else if(key==='about'){content=about;title='About Resonance'}
else if(/^read-\d+$/.test(key)&&books[n]){
let b=books[n];title=b.name;content='<div class="row">'+back+'<a href="#garden">Garden map</a></div>'+lead(n<5?'Implementation plan':n<11?'Visual blueprint':'Archive essay',title)+'<div class="aside">Archive reading edition · Original proposals and perspectives, with updated terminology. Claims about consciousness remain open to investigation.</div><article></article><div class="row">'+back+'<a href="https://github.com/markdja/resonance-at-projectbrainsaver/blob/main/'+b.path+'">Original on GitHub</a></div>'}
else if(key==='trail'){title='My trail';content=lead('This tab only','My <em>trail</em>')+'<p>Revisit a place you explored, even after returning home.</p>'+[...trail].reverse().map(t=>entry('#'+t[0],t[1])).join('')+'<button class="pill" id="forget">Clear trail</button>'}
else if(key==='threads'){title='Hidden threads';content=lead('You found the hidden threads','Between the <em>branches</em>')+'<p>Follow a question across the garden. Select All on the homepage brings you back here.</p>'+notes.map((a,i)=>entry('#path-'+i,a[3],words[i]+' · '+books[i].name)).join('')+entry('#trail','My trail','Revisit your journey')}
else{key='home';title='Home'}
document.body.classList.toggle('home',key==='home');document.title=key==='home'?'Resonance · projectbrainsaver':title+' · Resonance'
main.innerHTML=key==='home'?homepage:'<section class="page">'+(panel?content:'<div class="paper">'+content+'</div>')+'</section>'
if($('article'))$('article').innerHTML=books[n].body
if($('#query')){const input=$('#query');input.value=key==='search'?'':lastQ;input.oninput=search;search();if(key==='search')input.focus({preventScroll:true})}
if($('#reveal'))$('#reveal').onclick=()=>location.hash='threads'
if($('#forget'))$('#forget').onclick=()=>{trail=[];try{sessionStorage.removeItem('trail')}catch{};paint()}
if(key!=='trail'&&trail.at(-1)?.[0]!==key){trail.push([key,title]);try{sessionStorage.setItem('trail',JSON.stringify(trail))}catch{}}
for(let link of nav.children){link.removeAttribute('aria-current');if(link.hash==='#'+(panel?'garden':key.startsWith('read-')||key==='search'?'library':key))link.setAttribute('aria-current','page')}
if(!key.startsWith('path-'))window.scrollTo(0,0);else if(innerWidth<=900)$('#panel').scrollIntoView({block:'nearest'})
}
window.onkeydown=e=>{if(e.key==='Escape')closeMenu();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='a'&&document.body.classList.contains('home')&&!nav.classList.contains('open')){location.hash='threads'}}
window.onhashchange=paint;paint()
