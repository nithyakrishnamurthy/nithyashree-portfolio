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
 const intro=gsap.timeline();
 intro.from('h1 i',{yPercent:110,rotationX:-90,opacity:0,stagger:.09,duration:.9,ease:'back.out(1.7)'})
  .fromTo('.spot',{xPercent:-45,opacity:0},{xPercent:0,opacity:1,duration:1.8,ease:'power2.inOut'},0)
  .fromTo('.sweep',{xPercent:-100,opacity:1},{xPercent:100,duration:1.4,ease:'power2.inOut'},.5)
  .set('.sweep',{opacity:0})
  .from('.me',{opacity:0,duration:1},.9);
 gsap.from('.hi>*,.side',{y:40,opacity:0,stagger:.15,delay:.8});
 gsap.to('h1',{yPercent:45,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
 $$('article.panel').forEach((p,i)=>{
  const wide=innerWidth>860,side=i%2?-1:1,st={trigger:p,start:'top 70%',toggleActions:'play none none reverse'};
  gsap.from(p.querySelectorAll('.type,h3,p,.btn'),{x:wide?-90*side:0,y:wide?0:50,opacity:0,stagger:.12,duration:.8,ease:'power3.out',scrollTrigger:st});
  gsap.from(p.querySelector('.mock'),{x:wide?160*side:0,y:80,rotationY:-35*side,transformPerspective:900,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:st});
  gsap.from(p.querySelector('.shot img'),{clipPath:'inset(0 100% 0 0)',duration:1.3,delay:.35,ease:'power4.inOut',scrollTrigger:st});
 });
 $$('#about,#contact').forEach(e=>gsap.from(e,{rotationX:22,scale:.88,transformPerspective:1200,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'top 30%',scrub:.5}}));
 $$('h2').forEach(e=>gsap.from(e,{skewX:-18,letterSpacing:'.08em',duration:1,scrollTrigger:{trigger:e.closest('section'),start:'top 70%'}}));
 $$('.rv,.intro').forEach(e=>gsap.from(e.children,{y:60,opacity:0,stagger:.12,scrollTrigger:{trigger:e,start:'top 85%'}}));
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
 (function draw(){g.clearRect(0,0,w,h);g.fillStyle='#ff6b9d88';for(const p of d){p[1]=(p[1]-p[3]+h)%h;g.beginPath();g.arc(p[0],p[1],p[2],0,7);g.fill()}requestAnimationFrame(draw)})();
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
