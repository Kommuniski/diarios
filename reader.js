const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const ico=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>'
const save=(k,v)=>{try{localStorage.setItem('df-'+k,v)}catch{}}
const pref=k=>{try{return localStorage.getItem('df-'+k)}catch{return ''}}
let lang=(new URLSearchParams(location.search).get('lang')||pref('lang'))==='en'?1:0
let person=0,track=0,bookmark=entries.findIndex(e=>e.id===pref('page')),current=0
const get=p=>typeof p==='string'?p:p[lang],t=x=>x.split('|')[lang]
const outline=points=>'<ul>'+points.map(p=>'<li>'+get(p)+'</li>').join('')+'</ul>'
const pad=n=>String(n).padStart(2,'0')
const reader=$('#reader'),zoomed=$('#zoomed'),music=$('#music')
function refresh(){
 const code=lang?'en':'es'
 document.documentElement.lang=code
 document.title=(lang?'My Revolutionary Diaries':'Mis diarios revolucionarios')+' — Diego Andrés Ferraro'
 $('meta[name=description]').content=t('El diario de campaña de Diego Andrés Ferraro. Coaltown, Wendover, diciembre de 2064.|The field diary of Diego Andrés Ferraro. Coaltown, Wendover, December 2064.')
 all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
 all('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)))
 all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===code))
 $('#speech').textContent='“'+get(opening)+'”'
 $('#names').innerHTML=relations.map((r,i)=>'<button data-person="'+i+'" aria-controls="memo"><span>'+r.name+'</span><span>'+get(r.role)+'</span></button>').join('')
 all('[data-person]').forEach((el,i)=>el.onclick=()=>showPerson(i))
 showPerson(person);index()
 $('#shelf').innerHTML=books.map((b,i)=>'<article><button class="jacket" data-book="'+i+'" aria-label="'+t('Ampliar|Enlarge')+' · '+get(b.title)+'"><img src="img/'+b.image+'" alt="'+get(b.title)+'" loading="lazy"></button><h3>'+get(b.title)+'</h3><div class="mono">'+get(b.by)+'</div>'+outline(b.points)+'</article>').join('')
 all('[data-book]').forEach((el,i)=>el.onclick=()=>photo([{file:books[i].image,alt:get(books[i].title)+' · '+get(books[i].by)}]))
 $('#tracks').innerHTML=songs.map((s,i)=>'<button data-song="'+i+'"><span class="mono">'+pad(i+1)+'</span><span>'+s.name+'</span><small>'+s.by+'</small><i></i></button>').join('')
 all('[data-song]').forEach((el,i)=>el.onclick=()=>track===i?toggle():selectSong(i))
 updatePlayer()
 if(reader.open)chapter(current)
 section()
}
function index(){
 $('#rows').innerHTML=entries.map((e,i)=>'<button class="row" data-entry="'+i+'"><span class="type">'+get(e.kind)+'</span><span class="entry-name">'+get(e.title)+(bookmark===i?ico('mark'):'')+'</span><span class="date">'+get(e.date)+'</span><span class="open">'+ico('plus')+'</span></button>').join('')
 all('.row').forEach((el,i)=>el.onclick=()=>chapter(i))
 $('#resume').hidden=bookmark<0
 if(bookmark>=0)$('#resume').innerHTML=ico('mark')+t('Mi marcador|My bookmark')
}
function chapter(i){
 const e=entries[i];current=i
 const atEnd=i===entries.length-1
 reader.innerHTML='<div class="leaf"><div class="leaftop"><span class="mono">'+get(e.kind)+'</span><div class="leaf-tools"><button id="inLang" aria-label="'+t('English|Español')+'">'+t('EN|ES')+'</button><button id="bookmark">'+ico('mark')+'<span></span></button><button data-close aria-label="'+t('Cerrar|Close')+'">'+ico('close')+'</button></div></div>'+
 '<div class="writing"><div class="place mono">'+get(e.date)+' &nbsp; / &nbsp; '+get(e.place)+'</div><h2 id="chapterTitle" tabindex="-1">'+get(e.title)+'</h2>'+
 (e.prose?'<div class="prose">'+e.prose.map(v=>'<p>'+get(v)+'</p>').join('')+'</div>':outline(e.points))+
 (e.note?'<aside class="excerpt"><div class="mono">'+get(e.note)+'</div>'+get(e.detail)+'</aside>':'')+
 (e.image?'<figure><img src="img/'+e.image+'" alt="'+get(e.cap)+'"><figcaption>'+get(e.cap)+'</figcaption></figure>':'')+'</div>'+
 '<div class="turn"><button id="prevPage">'+t(i===0?'Volver al índice|Back to contents':'Anterior|Previous')+'</button><span class="mono">'+pad(i+1)+' / '+pad(entries.length)+'</span><button id="nextPage">'+t(atEnd?'Volver al índice|Back to contents':'Siguiente|Next')+'</button></div></div>'
 if(!reader.open)reader.showModal()
 reader.scrollTop=0
 $('#chapterTitle').focus({preventScroll:true})
 $('#inLang').onclick=()=>{const y=reader.scrollTop;useLang(lang?'es':'en');reader.scrollTop=y;$('#inLang').focus({preventScroll:true})}
 function mark(){
  let label=t(bookmark===i?'Página marcada|Bookmarked':'Marcar página|Bookmark')
  $('#bookmark span').textContent=label;$('#bookmark').setAttribute('aria-label',label);$('#bookmark').setAttribute('aria-pressed',bookmark===i)
 }
 mark()
 $('#bookmark').onclick=()=>{bookmark=bookmark===i?-1:i;save('page',bookmark>=0?entries[i].id:'');index();mark()}
 function back(){reader.close();$('#diary').scrollIntoView();all('.row')[i].focus({preventScroll:true})}
 $('#prevPage').onclick=i===0?back:()=>chapter(i-1)
 $('#nextPage').onclick=atEnd?back:()=>chapter(i+1)
}
function showPerson(i){
 person=i
 all('[data-person]').forEach((el,n)=>el.setAttribute('aria-pressed',n===i))
 let p=relations[i]
 $('#memo').innerHTML='<div class="meta mono">'+t('Apuntes personales|Personal notes')+' &nbsp; / &nbsp; '+get(p.role)+'</div><h3>'+p.name+'</h3>'+(p.image?'<button class="mini" aria-label="'+t('Ampliar fotografía|Enlarge photograph')+'"><img src="img/'+p.image+'" alt="'+p.name+'"></button>':'')+outline(p.points)
 if(p.image)$('#memo .mini').onclick=()=>photo([{file:p.image,alt:p.name}])
}
function photo(list,i=0){
 let shot=list[i]
 zoomed.innerHTML='<button class="closephoto" data-close aria-label="'+t('Cerrar|Close')+'">'+ico('close')+'</button><img class="enlarged" src="img/'+shot.file+'" alt="'+shot.alt+'"><div class="credit"><span>'+shot.alt+'</span>'+(list.length>1?'<button id="other">'+t('Ver otra foto|Other photograph')+'</button>':'')+'</div>'
 if(!zoomed.open)zoomed.showModal()
 if($('#other'))$('#other').onclick=()=>{photo(list,(i+1)%list.length);$('#other').focus()}
}
$('#photo').onclick=()=>{const alt='Diego Andrés Ferraro · '+t('Pionero · Ala de Campo|Pioneer · Field Wing');photo([{file:'escena.webp',alt},{file:'retrato.png',alt:alt+' · CAM-02'}])}
for(const d of [reader,zoomed])d.onclick=e=>{if(e.target.closest('[data-close]')||e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()}
$('#read').onclick=()=>chapter(0)
$('#resume').onclick=()=>chapter(bookmark)
all('[data-lang]').forEach(btn=>btn.onclick=()=>useLang(btn.dataset.lang))
function useLang(code){
 lang=code==='en'?1:0;save('lang',code)
 try{const url=new URL(location.href);url.searchParams.set('lang',code);history.replaceState(null,'',url)}catch{}
 refresh()
}
function menu(b){
 $('.burger').setAttribute('aria-expanded',b);$('.burger use').setAttribute('href',b?'#close':'#menu');$('.burger').setAttribute('aria-label',t(b?'Cerrar|Close':'Menú|Menu'));$('header').classList.toggle('spread',b)
}
$('.burger').onclick=()=>menu(!$('header').classList.contains('spread'))
all('header a').forEach(a=>a.addEventListener('click',()=>menu(false)))
window.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 if(reader.open){
  if(e.key==='ArrowRight'&&current<entries.length-1)chapter(current+1)
  if(e.key==='ArrowLeft'&&current>0)chapter(current-1)
 }
})
const sample='Fragmento de Apple Music|Apple Music preview',fail='Audio no disponible. Escuchar en|Preview unavailable. Listen on'
let aud=sample
function updatePlayer(){
 const s=songs[track],on=!music.paused,action=t('Reproducir fragmento|Play preview'),pause=t('Pausar|Pause')
 $('#coverArt').src='img/'+s.image;$('#coverArt').alt=s.by+' · '+s.name
 $('#listen').href=s.url;$('#audstatus').textContent=t(aud)
 $('#toggle').innerHTML=ico(on?'pause':'play');$('#toggle').setAttribute('aria-label',on?pause:action)
 $('.album').classList.toggle('spinning',on);$('.sound').classList.toggle('sounding',on)
 all('[data-song]').forEach((el,i)=>{
 el.setAttribute('aria-pressed',track===i);el.querySelector('i').innerHTML=ico(track===i&&on?'pause':'play')
 el.setAttribute('aria-label',(track===i&&on?pause:action)+' · '+songs[i].name+' · '+songs[i].by)
 })
}
function selectSong(i){
 music.pause();track=(i+songs.length)%songs.length
 music.src=songs[track].preview;$('#scrub').value=0;$('#clock').textContent='0:00';toggle()
}
async function toggle(){
 if(!music.paused){music.pause();return}
 if(!music.hasAttribute('src')||music.error)music.src=songs[track].preview
 aud='Cargando audio…|Loading audio…';updatePlayer()
 try{await music.play();aud=sample}catch(e){if(e.name!=='AbortError')aud=fail}updatePlayer()
}
for(const name of ['pause','play','ended','error'])music.addEventListener(name,()=>{if(name==='error')aud=fail;if(name==='pause'&&aud!==fail)aud=sample;updatePlayer()})
music.ontimeupdate=()=>{
 let pos=music.currentTime||0
 $('#clock').textContent=Math.floor(pos/60)+':'+pad(Math.floor(pos%60))
 $('#scrub').value=music.duration?pos/music.duration*100:0
}
$('#scrub').oninput=e=>{if(music.duration)music.currentTime=e.target.value*music.duration/100;else e.target.value=0}
$('#toggle').onclick=toggle
$('#nextSong').onclick=()=>selectSong(track+1)
$('#prevSong').onclick=()=>selectSong(track-1)
function section(){
 let active='#cover'
 for(let el of all('#nav a'))if($(el.hash).getBoundingClientRect().top<innerHeight*.33)active=el.hash
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-5)active='#books'
 for(let el of all('#nav a')){if(el.hash===active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')}
}
window.addEventListener('scroll',section,{passive:true});refresh();section()
