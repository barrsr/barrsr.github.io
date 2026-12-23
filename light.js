// Shows the wall as the light stands in Miami now, from pictures rendered at half-hour steps.
const $=s=>document.querySelector(s),T=[...Array.from({length:22},(_,i)=>420+i*30),1065,1260],hour=$('#hour'),view=$('.view'),src=$('source'),small=matchMedia('(max-width:700px)');
const pick=m=>m<405||m>=1080?1260:T.slice(0,-1).reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);
const miami=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour12:false,hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));return p.hour%24*60+p.minute};
const say=m=>`${(Math.floor(m/60)+11)%12+1}:${String(m%60).padStart(2,'0')} ${m<720?'am':'pm'}`,url=t=>`light/${small.matches?'tall':'wide'}-${t}.webp`,cache={};
const load=u=>cache[u]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>i.decode().then(()=>ok(u),()=>ok(u));i.onerror=no;i.src=u});
let set=new URLSearchParams(location.search).get('t'),want='';if(set!=null)set=+set;
const show=async u=>{if(u==want)return;want=u;try{await load(u)}catch{return}if(u!=want)return;const old=view.querySelector('img:last-of-type'),i=new Image;i.src=u;i.alt='';i.className='over';view.append(i);requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add('on')));setTimeout(()=>{const o=[...view.querySelectorAll('.over')];o.slice(0,o.indexOf(i)).forEach(x=>x.remove())},420)};
const draw=()=>{const m=set??miami();hour.value=m;const t=set==null?`Light over Miami now, ${say(m)}`:`Light over Miami at ${say(m)}`;$('#when').textContent=t;hour.setAttribute('aria-valuetext',say(m));$('#live').hidden=set==null;show(url(pick(m)))};
let warmed=0;const warm=()=>{if(!warmed++)T.forEach(t=>load(url(t)).catch(()=>{}))};
for(const e of['pointerenter','focus','touchstart'])hour.addEventListener(e,warm,{passive:true});
hour.addEventListener('input',()=>{set=+hour.value;draw()});$('#live').addEventListener('click',()=>{set=null;draw();hour.focus()});small.addEventListener('change',()=>{warmed=0;draw()});setInterval(()=>set==null&&draw(),60000);draw();
const links=[...document.querySelectorAll('nav a')],secs=links.map(l=>$(l.hash));const mark=()=>{let c=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)c=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)c=secs.length-1;links.forEach((l,i)=>i==c?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))};addEventListener('scroll',mark,{passive:true});mark();
