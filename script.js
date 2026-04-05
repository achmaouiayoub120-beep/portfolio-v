/* ═══════════════════════════════════════════════════════
   AYOUB ACHMAOUI — NUIT À MARRAKECH, CODE À PARIS
   Script · Tous les systèmes d'animation
   ═══════════════════════════════════════════════════════ */
(function(){
'use strict';
var mouseX=innerWidth/2,mouseY=innerHeight/2,lenis;

/* ═══ 1. ZELLIGE PARTICLES ═══ */
(function(){
  var SHAPES=['◆','◇','▲','△','■','□','⬡'];
  var COLORS=['rgba(212,175,55,0.12)','rgba(212,175,55,0.08)','rgba(212,175,55,0.06)','rgba(184,115,51,0.06)','rgba(27,58,107,0.05)'];
  for(var i=0;i<25;i++){
    var el=document.createElement('div');
    el.textContent=SHAPES[Math.floor(Math.random()*SHAPES.length)];
    el.className='zellige-particle';
    el.style.cssText='font-size:'+(12+Math.random()*20)+'px;color:'+COLORS[Math.floor(Math.random()*COLORS.length)]+';left:'+Math.random()*100+'vw;top:'+Math.random()*100+'vh;animation:zelligeFloat '+(6+Math.random()*8)+'s ease-in-out infinite alternate;animation-delay:'+(- Math.random()*8)+'s;transform:rotate('+Math.random()*45+'deg);';
    document.body.appendChild(el);
  }
})();

/* ═══ 2. PRELOADER ═══ */
function initPreloader(){
  var ad=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function toAr(n){return String(n).split('').map(function(d){return ad[parseInt(d)]}).join('')}
  var counter=document.getElementById('preloader-counter');
  var preloader=document.getElementById('preloader');
  if(!preloader)return;
  var svgs=preloader.querySelectorAll('polygon,line,circle');
  svgs.forEach(function(el){var l=200;try{if(el.getTotalLength)l=el.getTotalLength()}catch(e){}el.setAttribute('stroke-dasharray',l);el.setAttribute('stroke-dashoffset',l)});
  function hide(){if(preloader.classList.contains('done'))return;preloader.classList.add('done');preloader.style.transition='opacity .5s';preloader.style.opacity='0';setTimeout(function(){preloader.style.display='none'},500)}
  if(typeof gsap!=='undefined'){
    gsap.to(svgs,{attr:{'stroke-dashoffset':0},duration:1.8,stagger:.04,ease:'power2.inOut'});
    gsap.to({v:0},{v:100,duration:2,ease:'power2.inOut',onUpdate:function(){if(counter)counter.textContent=toAr(Math.round(this.targets()[0].v))}});
    gsap.delayedCall(2.2,hide);
  }else{
    svgs.forEach(function(el){el.style.transition='stroke-dashoffset 1.8s';el.setAttribute('stroke-dashoffset','0')});
    var s=Date.now();(function t(){var p=Math.min((Date.now()-s)/2000,1);if(counter)counter.textContent=toAr(Math.round(p*100));if(p<1)requestAnimationFrame(t)})();
  }
  setTimeout(hide,2500);
}

/* ═══ 3. PROGRESS BAR ═══ */
function initProgress(){
  var bar=document.getElementById('progress-bar');
  if(!bar)return;
  window.addEventListener('scroll',function(){
    var p=window.scrollY/(document.documentElement.scrollHeight-innerHeight);
    bar.style.transform='scaleX('+p+')';
  },{passive:true});
}

/* ═══ 4. CURSOR ═══ */
function initCursor(){
  var dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring'),spot=document.getElementById('spotlight');
  var dx=mouseX,dy=mouseY,rx=mouseX,ry=mouseY,sx=mouseX,sy=mouseY;
  document.addEventListener('mousemove',function(e){mouseX=e.clientX;mouseY=e.clientY});
  document.addEventListener('mousedown',function(){document.body.classList.add('clicking')});
  document.addEventListener('mouseup',function(){document.body.classList.remove('clicking')});
  var hoverSel='a,button,.toggle-track,.project-item,.service-row,.lab-card,.contact-link,.cta-primary,.cta-secondary,.btn-talk,.contact-email';
  document.querySelectorAll(hoverSel).forEach(function(el){
    el.addEventListener('mouseenter',function(){document.body.classList.add('hovering')});
    el.addEventListener('mouseleave',function(){document.body.classList.remove('hovering')});
  });
  document.querySelectorAll('.magnetic').forEach(function(el){
    el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();var rx=e.clientX-r.left-r.width/2,ry2=e.clientY-r.top-r.height/2;if(typeof gsap!=='undefined')gsap.to(el,{x:rx*.2,y:ry2*.2,duration:.3,ease:'power2.out'})});
    el.addEventListener('mouseleave',function(){if(typeof gsap!=='undefined')gsap.to(el,{x:0,y:0,duration:.6,ease:'elastic.out(1,0.4)'})});
  });
  document.addEventListener('click',function(e){var r=document.createElement('div');r.className='cursor-ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);if(typeof gsap!=='undefined')gsap.to(r,{scale:4,opacity:0,duration:.6,ease:'power2.out',onComplete:function(){r.remove()}});else setTimeout(function(){r.remove()},600)});
  (function upd(){dx+=(mouseX-dx)*.25;dy+=(mouseY-dy)*.25;rx+=(mouseX-rx)*.12;ry+=(mouseY-ry)*.12;sx+=(mouseX-sx)*.06;sy+=(mouseY-sy)*.06;if(dot){dot.style.left=dx+'px';dot.style.top=dy+'px'}if(ring){ring.style.left=rx+'px';ring.style.top=ry+'px'}if(spot){spot.style.left=sx+'px';spot.style.top=sy+'px'}requestAnimationFrame(upd)})();
}

/* ═══ 5. EYE TRACKING ═══ */
function initEyes(){
  var pupils=document.querySelectorAll('.eye-pupil'),wrap=document.getElementById('portrait-wrap');
  if(!wrap||!pupils.length)return;
  window.addEventListener('mousemove',function(e){
    pupils.forEach(function(p){var s=p.closest('.eye-socket'),cx=+s.dataset.cx,cy=+s.dataset.cy,r=wrap.getBoundingClientRect(),sx=r.width/400,sy=r.height/500;
    var ex=r.left+cx*sx,ey=r.top+cy*sy,a=Math.atan2(e.clientY-ey,e.clientX-ex),d=Math.min(4,Math.hypot(e.clientX-ex,e.clientY-ey)*.02);
    p.setAttribute('cx',cx+Math.cos(a)*d);p.setAttribute('cy',cy+Math.sin(a)*d)})});
}

/* ═══ 6. PORTRAIT TILT ═══ */
function initTilt(){
  var w=document.getElementById('portrait-wrap');if(!w)return;
  window.addEventListener('mousemove',function(){
    var cx=innerWidth/2,cy=innerHeight/2,ry=((mouseX-cx)/cx)*8,rx=((mouseY-cy)/cy)*-5;
    if(typeof gsap!=='undefined')gsap.to(w,{rotateX:rx,rotateY:ry,x:((mouseX-cx)/cx)*12,y:((mouseY-cy)/cy)*8,duration:.8,ease:'power2.out'});
  });
}

/* ═══ 7. PARALLAX ═══ */
function initParallax(){
  window.addEventListener('mousemove',function(e){
    var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
    var ar=document.querySelector('.hero-arabic-bg');if(ar)ar.style.transform='translateY(-50%) translateX('+(x*-20)+'px)';
    var ci=document.querySelector('.portrait-circles');if(ci)ci.style.transform='rotate('+(Date.now()/100%360)+'deg) translate('+(x*10)+'px,'+(y*10)+'px)';
    var ba=document.querySelector('.portrait-badge');if(ba)ba.style.transform='translateY('+(-6+y*-15)+'px) translateX('+(x*8)+'px)';
  });
}

/* ═══ 8. LENIS ═══ */
function initLenis(){
  if(typeof Lenis==='undefined')return;
  try{lenis=new Lenis({lerp:.075,duration:1.4,smoothWheel:true});
  if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){lenis.on('scroll',function(){ScrollTrigger.update()});gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
  else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})()}}catch(e){}
}

/* ═══ 9. SCROLL REVEALS ═══ */
function initReveals(){
  if(typeof gsap==='undefined')return;
  // Section labels, titles, subs
  gsap.utils.toArray('.section-label,.section-title,.section-sub,.hero-eyebrow,.about-text p,.timeline-node,.cert-pill,.about-visual-card,.stat-box,.service-row,.project-item,.lab-card,.contact-label,.contact-title,.contact-sub,.contact-email,.contact-links,.dl-cv-btn').forEach(function(el){
    gsap.from(el,{opacity:0,y:40,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}});
  });
  // Project images parallax
  gsap.utils.toArray('.project-visual img').forEach(function(img){
    gsap.to(img,{yPercent:-10,ease:'none',scrollTrigger:{trigger:img.closest('.project-item'),start:'top bottom',end:'bottom top',scrub:1.5}});
  });
  // Lang bars
  var lo=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){en.target.querySelectorAll('.lang-fill').forEach(function(b){b.style.width=b.dataset.width+'%'});lo.unobserve(en.target)}})},{threshold:.3});
  document.querySelectorAll('.lang-bars').forEach(function(el){lo.observe(el)});
}

/* ═══ 10. HERO TITLE ANIMATION ═══ */
function initHeroTitle(){
  if(typeof SplitType==='undefined'||typeof gsap==='undefined')return;
  var lines=document.querySelectorAll('.title-line-1,.title-line-2,.title-name');
  lines.forEach(function(line,i){
    var split=new SplitType(line,{types:'chars'});
    split.chars.forEach(function(ch,j){
      ch.style.display='inline-block';ch.style.opacity='0';ch.style.transform='translateY(60px) rotateX(-40deg)';
      ch.style.animation='charReveal .7s cubic-bezier(.19,1,.22,1) '+(2.8+i*.15+j*.04)+'s forwards';
    });
  });
  // Animate counters
  document.querySelectorAll('.stat-n[data-target]').forEach(function(el){
    var target=parseInt(el.dataset.target),current=0;
    setTimeout(function(){
      var step=target/40,timer=setInterval(function(){current=Math.min(current+step,target);el.textContent=Math.round(current);if(current>=target)clearInterval(timer)},40);
    },3000);
  });
  // Fade in tagline, eyebrow, CTAs
  gsap.from('.hero-eyebrow',{opacity:0,y:20,duration:.6,delay:2.6,ease:'power3.out'});
  gsap.from('.hero-tagline',{opacity:0,y:20,duration:.6,delay:3.4,ease:'power3.out'});
  gsap.from('.hero-ctas',{opacity:0,y:20,duration:.5,delay:3.6,ease:'power3.out'});
  gsap.from('.hero-stats',{opacity:0,y:20,duration:.5,delay:3.8,ease:'power3.out'});
}

/* ═══ 11. NAV HIDE/SHOW ═══ */
function initNav(){
  if(typeof gsap==='undefined')return;
  ScrollTrigger.create({onUpdate:function(s){gsap.to('#main-nav',{y:(s.direction===1&&s.progress>.05)?-80:0,duration:.4,ease:'power2.out'})}});
}

/* ═══ 12. NAV ACTIVE ═══ */
function initNavActive(){
  var secs=document.querySelectorAll('section[id]'),links=document.querySelectorAll('.nav-links a');
  var obs=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.remove('active')});var l=document.querySelector('.nav-links a[href="#'+en.target.id+'"]');if(l)l.classList.add('active')}})},{threshold:.3});
  secs.forEach(function(s){obs.observe(s)});
}

/* ═══ 13. DERB MODE ═══ */
function initDerb(){
  var t=document.getElementById('derb-toggle'),active=false,si=null;
  function star(){var s=document.createElement('div');s.className='shooting-star';s.style.top=Math.random()*40+'%';s.style.left=(Math.random()*60+20)+'%';s.style.width=(60+Math.random()*80)+'px';document.body.appendChild(s);if(typeof gsap!=='undefined'){gsap.fromTo(s,{opacity:0,x:0,rotation:-35},{opacity:.8,x:200,duration:.8,ease:'power2.in',onComplete:function(){s.remove()}});gsap.to(s,{opacity:0,duration:.3,delay:.5})}else setTimeout(function(){s.remove()},1000)}
  if(t)t.addEventListener('click',function(){active=!active;document.documentElement.classList.toggle('derb-mode',active);if(active)si=setInterval(star,2000+Math.random()*3000);else if(si)clearInterval(si)});
}

/* ═══ 14. ZELLIGE BUILDER ═══ */
function initZelligeBuilder(){
  var c=document.getElementById('zellige-mini');if(!c)return;
  var ctx=c.getContext('2d'),cols=['#D4AF37','#C1440E','#1B3A6B','#1A4A3A','#E8C84A'],tiles=[];
  function resize(){var r=c.parentElement.getBoundingClientRect();c.width=r.width;c.height=r.height*.65}resize();
  function drawTile(x,y,sz,col,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col+'99';ctx.strokeStyle=col;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(sz*.7,0);ctx.lineTo(0,sz);ctx.lineTo(-sz*.7,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  function render(){ctx.clearRect(0,0,c.width,c.height);tiles.forEach(function(t){drawTile(t.x,t.y,t.s,t.c,t.r);t.r+=.002});requestAnimationFrame(render)}
  c.addEventListener('click',function(e){var r=c.getBoundingClientRect();tiles.push({x:e.clientX-r.left,y:e.clientY-r.top,s:15+Math.random()*20,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*Math.PI})});
  for(var i=0;i<8;i++)tiles.push({x:Math.random()*300,y:Math.random()*200,s:10+Math.random()*15,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*Math.PI});
  render();
  // Hint
  var h=document.createElement('p');h.style.cssText='position:absolute;bottom:60px;left:20px;font-size:10px;color:rgba(212,175,55,.5);font-family:monospace;pointer-events:none';h.textContent='↑ Cliquez pour créer';c.closest('.lab-card').appendChild(h);
}

/* ═══ 15. PHYSICS BALLS ═══ */
function initPhysics(){
  var c=document.getElementById('physics-canvas');if(!c||typeof Matter==='undefined')return;
  var r=c.parentElement.getBoundingClientRect();c.width=r.width;c.height=r.height*.65;
  var eng=Matter.Engine.create(),w=c.width,h=c.height,ctx=c.getContext('2d'),balls=[],colors=['#C1440E','#1A4A3A','#D4AF37'];
  Matter.Composite.add(eng.world,[Matter.Bodies.rectangle(w/2,h+25,w,50,{isStatic:true}),Matter.Bodies.rectangle(-25,h/2,50,h,{isStatic:true}),Matter.Bodies.rectangle(w+25,h/2,50,h,{isStatic:true})]);
  for(var i=0;i<15;i++){var b=Matter.Bodies.circle(Math.random()*w*.8+w*.1,Math.random()*h*.4,5+Math.random()*7,{restitution:.7});b.render={c:colors[Math.floor(Math.random()*colors.length)]};Matter.Composite.add(eng.world,b);balls.push(b)}
  c.addEventListener('click',function(e){var rc=c.getBoundingClientRect(),b=Matter.Bodies.circle(e.clientX-rc.left,e.clientY-rc.top,6+Math.random()*4,{restitution:.7});b.render={c:colors[Math.floor(Math.random()*colors.length)]};Matter.Composite.add(eng.world,b);balls.push(b)});
  (function ren(){Matter.Engine.update(eng,16);ctx.clearRect(0,0,w,h);balls.forEach(function(b){ctx.beginPath();ctx.arc(b.position.x,b.position.y,b.circleRadius,0,Math.PI*2);ctx.fillStyle=b.render.c;ctx.fill()});requestAnimationFrame(ren)})();
}

/* ═══ 16. CALLIGRAPHY WAVE ═══ */
function initCalli(){
  var txt=document.getElementById('calli-text');if(!txt)return;
  var t=0;(function w(){t+=.05;txt.setAttribute('y',80+Math.sin(t)*8);txt.setAttribute('transform','rotate('+Math.sin(t*.7)*2+' 100 80)');requestAnimationFrame(w)})();
}

/* ═══ 17. KONAMI ═══ */
function initKonami(){
  var code=[38,38,40,40,37,39,37,39,66,65],pos=0,ee=document.getElementById('easter-egg');
  document.addEventListener('keydown',function(e){if(e.keyCode===code[pos]){pos++;if(pos===code.length){pos=0;if(!ee)return;ee.classList.add('active');
    var sc=document.getElementById('ee-stars');if(sc){sc.width=innerWidth;sc.height=innerHeight;var sx=sc.getContext('2d');for(var i=0;i<200;i++){sx.fillStyle='rgba(255,255,255,'+(Math.random()*.8+.2)+')';sx.beginPath();sx.arc(Math.random()*sc.width,Math.random()*sc.height,Math.random()*2,0,Math.PI*2);sx.fill()}}
    try{var ac=new(window.AudioContext||window.webkitAudioContext)(),o1=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o1.type='sine';o1.frequency.setValueAtTime(220,ac.currentTime);o2.type='triangle';o2.frequency.setValueAtTime(330,ac.currentTime);o1.frequency.exponentialRampToValueAtTime(440,ac.currentTime+1);g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+2);o1.connect(g);o2.connect(g);g.connect(ac.destination);o1.start();o2.start();o1.stop(ac.currentTime+2);o2.stop(ac.currentTime+2)}catch(er){}
    setTimeout(function(){if(typeof gsap!=='undefined')gsap.to(ee,{opacity:0,duration:.8,onComplete:function(){ee.classList.remove('active');ee.style.opacity=''}});else{ee.style.opacity='0';setTimeout(function(){ee.classList.remove('active');ee.style.opacity=''},800)}},4000)}}else pos=0});
}

/* ═══ 18. MOBILE NAV ═══ */
function initMobile(){
  var ham=document.querySelector('.hamburger'),draw=document.querySelector('.mobile-drawer'),ov=document.querySelector('.drawer-overlay');
  if(ham)ham.addEventListener('click',function(){ham.classList.toggle('active');draw.classList.toggle('open');ov.classList.toggle('open')});
  if(ov)ov.addEventListener('click',function(){ham.classList.remove('active');draw.classList.remove('open');ov.classList.remove('open')});
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(this.getAttribute('href'));if(t){if(lenis)lenis.scrollTo(t);else t.scrollIntoView({behavior:'smooth'});if(draw)draw.classList.remove('open');if(ov)ov.classList.remove('open');if(ham)ham.classList.remove('active')}})});
}

/* ═══ INIT ═══ */
function init(){
  if(typeof gsap!=='undefined'){if(typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);if(typeof Draggable!=='undefined')gsap.registerPlugin(Draggable)}
  initPreloader();initProgress();initCursor();initEyes();initTilt();initParallax();initLenis();initMobile();initDerb();initKonami();initNavActive();
  if(typeof gsap!=='undefined'){initReveals();initHeroTitle();initNav()}
  initZelligeBuilder();initCalli();
  if(typeof Matter!=='undefined')initPhysics();
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
