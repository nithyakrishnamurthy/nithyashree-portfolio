const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
const nav=$('nav'),menu=$('#menu');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.onclick=()=>toggle(!nav.classList.contains('open'));$$('nav a').forEach(a=>a.onclick=()=>toggle(false));
const onScroll=()=>{$('#bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)})`;
 let id='home';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)id=s.id});
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(window.gsap&&!calm){
 gsap.registerPlugin(ScrollTrigger);
 const intro=gsap.timeline().timeScale(2.2);
 intro.from('h1 i',{yPercent:110,rotationX:-90,opacity:0,stagger:.09,duration:.9,ease:'back.out(1.7)'})
  .fromTo('.spot',{xPercent:-45,opacity:0},{xPercent:0,opacity:1,duration:1.8,ease:'power2.inOut'},0)
  .fromTo('.sweep',{xPercent:-100,opacity:1},{xPercent:100,duration:1.4,ease:'power2.inOut'},.5)
  .set('.sweep',{opacity:0})
  .from('.me',{opacity:0,duration:1},.9);
 gsap.from('.hi>*,.side',{y:40,opacity:0,stagger:.06,duration:.35,delay:.25});
 gsap.to('h1',{yPercent:45,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
 $$('article.panel').forEach((p,i)=>{
  const wide=innerWidth>860,side=i%2?-1:1,st={trigger:p,start:'top 85%',toggleActions:'play none none reverse'};
  gsap.from(p.querySelectorAll('.type,h3,p,.btn'),{x:wide?-90*side:0,y:wide?0:50,opacity:0,stagger:.04,duration:.35,ease:'power3.out',scrollTrigger:st});
  gsap.from(p.querySelector('.mock'),{x:wide?160*side:0,y:80,rotationY:-35*side,transformPerspective:900,opacity:0,duration:.45,ease:'power3.out',scrollTrigger:st});
  gsap.from(p.querySelector('.shot img'),{clipPath:'inset(0 100% 0 0)',duration:.5,delay:.1,ease:'power4.inOut',scrollTrigger:st});
 });
 $$('#about,#contact').forEach(e=>gsap.from(e,{rotationX:22,scale:.88,transformPerspective:1200,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'top 30%',scrub:true}}));
}
if(fine&&!calm){
 const dot=$('#dot');addEventListener('pointermove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';dot.classList.toggle('big',!!e.target.closest('a,button,.mock'))});
 const hover=(sel,move)=>$$(sel).forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect();move(el,(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)};el.onpointerleave=()=>el.style.transform=''});
 hover('.mag',(el,x,y)=>el.style.transform=`translate(${x*14}px,${y*10}px)`);
 hover('.mock',(el,x,y)=>el.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`);
}
if(!calm){
 const c=$('#fx'),g=c.getContext('2d');let w,h,d;
 const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;d=Array.from({length:w<700?30:70},()=>[Math.random()*w,Math.random()*h,Math.random()*2+.5,Math.random()*.4+.1])};
 addEventListener('resize',size);size();
 (function draw(){g.clearRect(0,0,w,h);g.fillStyle='#6bebff88';for(const p of d){p[1]=(p[1]-p[3]+h)%h;g.beginPath();g.arc(p[0],p[1],p[2],0,7);g.fill()}requestAnimationFrame(draw)})();
}
if(fine&&!calm){
 $('#home').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  $('.stage').style.transform=`perspective(1100px) rotateY(${x*9}deg) rotateX(${-y*7}deg)`;
  $('h1').style.translate=`${x*-36}px ${y*-22}px`;$('.spot').style.marginLeft=x*120+'px';$('#fx').style.translate=`${x*44}px ${y*30}px`});
}
const pill=document.createElement('span');pill.className='pill';pill.setAttribute('aria-hidden','true');nav.append(pill);
const movePill=el=>{el=el||$('nav a.on');if(!el)return;pill.style.width=el.offsetWidth+'px';pill.style.translate=el.offsetLeft+'px'};
$$('nav a').forEach(a=>{a.addEventListener('pointerenter',()=>movePill(a));a.addEventListener('focus',()=>movePill(a))});
nav.addEventListener('pointerleave',()=>movePill());
addEventListener('scroll',()=>{if(!nav.matches(':hover'))movePill()},{passive:true});
addEventListener('resize',()=>movePill());document.fonts.ready.then(()=>movePill());movePill();
addEventListener('pointermove',e=>$('#dot').classList.toggle('hide',!!e.target.closest('nav,a,button')));

// resume section
if(window.gsap&&!calm){
 gsap.fromTo('.line',{'--p':0},{'--p':1,ease:'none',scrollTrigger:{trigger:'.line',start:'top 80%',end:'bottom 60%',scrub:true}});
}
$$('.line>li').forEach(li=>li.addEventListener('pointermove',e=>{const r=li.getBoundingClientRect();li.style.setProperty('--x',e.clientX-r.left+'px');li.style.setProperty('--y',e.clientY-r.top+'px')}));
// typing line in the hero
const words=['Aspiring frontend developer','I build websites and web apps'],out=$('#type');
if(calm)out.textContent=words[0];else{let w=0,n=0,dir=1;(function tick(){out.textContent=words[w].slice(0,n+=dir);let t=dir>0?70:35;if(n===words[w].length){dir=-1;t=1600}else if(n===0){dir=1;w=(w+1)%words.length}setTimeout(tick,t)})()}


// resume viewer and download
$('#view').addEventListener('click',e=>{const d=$('#cv');if(d.showModal){e.preventDefault();d.showModal()}});
if(window.claude&&window.claude.use)window.claude.use('downloads').then(api=>{if(!api)return;
 $('#dl').addEventListener('click',async e=>{e.preventDefault();try{const data=await(await fetch('Nithyashree_K_Resume.pdf')).blob();await api.save({filename:'Nithyashree_K_Resume.pdf',data})}catch(err){console.warn(err)}})});

// section entrances (replay on every visit), 3D card tilt, click burst
if(!calm){
 const rise=[{opacity:0,translate:'0 60px',filter:'blur(8px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}];
 const kinds=[
  ['h2',[{clipPath:'inset(0 100% 0 0)',translate:'-60px 0'},{clipPath:'inset(0 -5% 0 0)',translate:'0 0'}],800],
  ['.line>li:nth-child(odd)',[{opacity:0,translate:'-120px 0',rotate:'-4deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],700],
  ['.line>li:nth-child(even)',[{opacity:0,translate:'120px 0',rotate:'4deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],700],
  ['.chips li,.cta .btn,#contact .btn',[{opacity:0,scale:0},{opacity:1,scale:1.2,offset:.7},{opacity:1,scale:1}],600],
  ['.rv>p,.rv>blockquote,.rv>.edu,.rv>small,.intro p,footer .name',rise,800]];
 kinds.forEach(([sel,frames,duration])=>$$(sel).forEach(el=>{
  const delay=([...el.parentNode.children].indexOf(el)%6)*110;let ready=true;
  new IntersectionObserver(([en])=>{
   if(en.isIntersecting&&ready){ready=false;el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.9,.3,1)',fill:'backwards'})}
   else if(!en.isIntersecting&&en.boundingClientRect.top>0)ready=true}).observe(el.tagName==='H2'?el.parentNode:el)}));
 $$('section,footer').forEach(sec=>new IntersectionObserver(([en])=>sec.classList.toggle('in',en.isIntersecting),{rootMargin:'-35% 0px'}).observe(sec));
 if(fine)$$('.line>li').forEach(li=>{
  li.addEventListener('pointermove',e=>{const r=li.getBoundingClientRect();li.style.transform=`perspective(800px) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg)`});
  li.addEventListener('pointerleave',()=>li.style.transform='')});
 addEventListener('click',e=>{if(!e.target.closest('a,button,.chips li,.line>li'))return;
  for(let i=0;i<12;i++){const p=document.createElement('b');p.className='spark';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.append(p);
   const a=i*Math.PI/6;p.animate([{translate:'0 0',opacity:1},{translate:`${Math.cos(a)*60}px ${Math.sin(a)*60}px`,opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>p.remove()}});
}
