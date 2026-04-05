/* ═══════════════════════════════════════════════════════
   A T L A S   N O I R — Animation System
   Radical Premium Portfolio · Ayoub Achmaoui
   ═══════════════════════════════════════════════════════ */
(function(){
'use strict';

var mouseX = innerWidth/2, mouseY = innerHeight/2;
var lenis;
var isMobile = matchMedia('(max-width:768px)').matches || 'ontouchstart' in window;

/* ═══ 1. ZELLIGE PARTICLES (DOM) ═══ */
(function(){
  var S = ['◆','◇','▲','△','⬡','✦'];
  var C = ['rgba(184,115,51,0.08)','rgba(184,115,51,0.05)','rgba(212,175,55,0.04)'];
  var n = isMobile ? 8 : 18;
  for (var i=0;i<n;i++){
    var el = document.createElement('div');
    el.textContent = S[Math.floor(Math.random()*S.length)];
    el.className = 'zellige-particle';
    el.style.cssText = 'font-size:'+(8+Math.random()*16)+'px;color:'+C[Math.floor(Math.random()*C.length)]+
      ';left:'+Math.random()*100+'vw;top:'+Math.random()*100+'vh;'+
      'animation:particleDrift '+(8+Math.random()*10)+'s ease-in-out infinite alternate;'+
      'animation-delay:'+(-Math.random()*10)+'s;transform:rotate('+Math.random()*60+'deg);';
    document.body.appendChild(el);
  }
})();

/* ═══ 2. HERO PARTICLE CANVAS — Gold dust ═══ */
function initHeroParticles(){
  var canvas = document.getElementById('hero-particles');
  if(!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];
  var PCOUNT = isMobile ? 30 : 80;

  function resize(){
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for(var i=0;i<PCOUNT;i++){
    particles.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*1.5+0.3,
      vx: (Math.random()-0.5)*0.15,
      vy: -Math.random()*0.3-0.05,
      alpha: Math.random()*0.4+0.05,
      phase: Math.random()*Math.PI*2
    });
  }

  var t=0;
  function render(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    t += 0.008;
    particles.forEach(function(p){
      p.x += p.vx + Math.sin(t+p.phase)*0.1;
      p.y += p.vy;
      if(p.y < -10){ p.y = canvas.height+10; p.x = Math.random()*canvas.width; }
      if(p.x < -10) p.x = canvas.width+10;
      if(p.x > canvas.width+10) p.x = -10;

      var flicker = 0.5 + Math.sin(t*2+p.phase)*0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(184,115,51,'+(p.alpha*flicker)+')';
      ctx.fill();
    });
    requestAnimationFrame(render);
  }
  render();
}

/* ═══ 3. PRELOADER ═══ */
function initPreloader(){
  var ad=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function toAr(n){return String(n).split('').map(function(d){return ad[parseInt(d)]}).join('')}
  var counter=document.getElementById('preloader-counter');
  var preloader=document.getElementById('preloader');
  if(!preloader) return;
  var svgs=preloader.querySelectorAll('polygon,line,circle');
  svgs.forEach(function(el){var l=200;try{if(el.getTotalLength)l=el.getTotalLength()}catch(e){}el.setAttribute('stroke-dasharray',l);el.setAttribute('stroke-dashoffset',l)});
  function hide(){if(preloader.classList.contains('done'))return;preloader.classList.add('done');preloader.style.transition='opacity .6s';preloader.style.opacity='0';setTimeout(function(){preloader.style.display='none'},600)}
  if(typeof gsap!=='undefined'){
    gsap.to(svgs,{attr:{'stroke-dashoffset':0},duration:2,stagger:.04,ease:'power2.inOut'});
    gsap.to({v:0},{v:100,duration:2.2,ease:'power2.inOut',onUpdate:function(){if(counter)counter.textContent=toAr(Math.round(this.targets()[0].v))}});
    gsap.delayedCall(2.5,hide);
  }else{
    svgs.forEach(function(el){el.style.transition='stroke-dashoffset 2s';el.setAttribute('stroke-dashoffset','0')});
    var s=Date.now();(function t(){var p=Math.min((Date.now()-s)/2200,1);if(counter)counter.textContent=toAr(Math.round(p*100));if(p<1)requestAnimationFrame(t)})();
  }
  setTimeout(hide,2800);
}

/* ═══ 4. PROGRESS BAR ═══ */
function initProgress(){
  var bar=document.getElementById('progress-bar');if(!bar)return;
  window.addEventListener('scroll',function(){
    bar.style.transform='scaleX('+(window.scrollY/(document.documentElement.scrollHeight-innerHeight))+')';
  },{passive:true});
}

/* ═══ 5. CURSOR ═══ */
function initCursor(){
  if(isMobile)return;
  var dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring'),spot=document.getElementById('spotlight');
  var dx=mouseX,dy=mouseY,rx=mouseX,ry=mouseY,sx=mouseX,sy=mouseY;
  document.addEventListener('mousemove',function(e){mouseX=e.clientX;mouseY=e.clientY});
  document.addEventListener('mousedown',function(){document.body.classList.add('clicking')});
  document.addEventListener('mouseup',function(){document.body.classList.remove('clicking')});

  var sel='a,button,.toggle-track,.project-item,.service-row,.lab-card,.contact-link,.cta-primary,.cta-secondary,.btn-talk,.contact-email,.tech-pill,.stat-box';
  document.querySelectorAll(sel).forEach(function(el){
    el.addEventListener('mouseenter',function(){document.body.classList.add('hovering')});
    el.addEventListener('mouseleave',function(){document.body.classList.remove('hovering')});
  });

  document.querySelectorAll('.magnetic').forEach(function(el){
    el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();var rx2=e.clientX-r.left-r.width/2,ry2=e.clientY-r.top-r.height/2;if(typeof gsap!=='undefined')gsap.to(el,{x:rx2*.2,y:ry2*.2,duration:.3,ease:'power2.out'})});
    el.addEventListener('mouseleave',function(){if(typeof gsap!=='undefined')gsap.to(el,{x:0,y:0,duration:.7,ease:'elastic.out(1,0.4)'})});
  });

  document.addEventListener('click',function(e){var r=document.createElement('div');r.className='cursor-ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);if(typeof gsap!=='undefined')gsap.to(r,{scale:4,opacity:0,duration:.6,ease:'power2.out',onComplete:function(){r.remove()}});else setTimeout(function(){r.remove()},600)});

  (function upd(){
    dx+=(mouseX-dx)*.25;dy+=(mouseY-dy)*.25;
    rx+=(mouseX-rx)*.10;ry+=(mouseY-ry)*.10;
    sx+=(mouseX-sx)*.04;sy+=(mouseY-sy)*.04;
    if(dot){dot.style.left=dx+'px';dot.style.top=dy+'px'}
    if(ring){ring.style.left=rx+'px';ring.style.top=ry+'px'}
    if(spot){spot.style.left=sx+'px';spot.style.top=sy+'px'}
    requestAnimationFrame(upd);
  })();
}

/* ═══ 6. EYE TRACKING — Subtle Premium Effect ═══ */
function initEyes(){
  if(isMobile) return;
  var wrap=document.getElementById('portrait-wrap');
  var hero=document.getElementById('hero');
  if(!wrap||!hero) return;

  var pupils=wrap.querySelectorAll('.eye-pupil');
  var irises=wrap.querySelectorAll('.eye-iris');
  if(!pupils.length) return;

  var state=[];
  pupils.forEach(function(p){
    var g=p.closest('.eye-group');
    state.push({cx:0,cy:0,tx:0,ty:0,group:g});
  });

  var MAX=3.2, LERP=0.07, inHero=false;
  hero.addEventListener('mouseenter',function(){inHero=true});
  hero.addEventListener('mouseleave',function(){inHero=false});

  window.addEventListener('mousemove',function(e){
    if(!inHero) return;
    var wr=wrap.getBoundingClientRect();
    pupils.forEach(function(p,i){
      var g=state[i].group; if(!g)return;
      var bcx=+g.dataset.cx, bcy=+g.dataset.cy;
      var sx=wr.width/400, sy=wr.height/500;
      var ex=wr.left+bcx*sx, ey=wr.top+bcy*sy;
      var angle=Math.atan2(e.clientY-ey, e.clientX-ex);
      var dist=Math.min(MAX, Math.hypot(e.clientX-ex, e.clientY-ey)*.012);
      state[i].tx=Math.cos(angle)*dist;
      state[i].ty=Math.sin(angle)*dist;
    });
  });

  (function tick(){
    pupils.forEach(function(p,i){
      var s=state[i], g=s.group; if(!g)return;
      var bcx=+g.dataset.cx, bcy=+g.dataset.cy;
      if(!inHero){s.tx=0;s.ty=0}
      s.cx+=(s.tx-s.cx)*LERP;
      s.cy+=(s.ty-s.cy)*LERP;
      p.setAttribute('cx',bcx+s.cx);
      p.setAttribute('cy',bcy+s.cy);
      if(irises[i]){
        irises[i].setAttribute('cx',bcx+s.cx*.35);
        irises[i].setAttribute('cy',bcy+s.cy*.35);
      }
    });
    requestAnimationFrame(tick);
  })();

  /* Blink */
  var lids=wrap.querySelectorAll('.eye-lid');
  if(lids.length && typeof gsap!=='undefined'){
    function blink(){
      gsap.to(lids,{attr:{ry:'4%'},duration:.07,ease:'power2.in',
        onComplete:function(){gsap.to(lids,{attr:{ry:'0%'},duration:.12,ease:'power2.out'})}
      });
      setTimeout(blink,3000+Math.random()*4000);
    }
    setTimeout(blink,2500);
  }
}

/* ═══ 7. PORTRAIT 3D TILT ═══ */
function initTilt(){
  if(isMobile) return;
  var w=document.getElementById('portrait-wrap');if(!w)return;
  window.addEventListener('mousemove',function(){
    var cx=innerWidth/2,cy=innerHeight/2;
    var ry=((mouseX-cx)/cx)*5,rx=((mouseY-cy)/cy)*-3;
    if(typeof gsap!=='undefined')gsap.to(w,{rotateX:rx,rotateY:ry,x:((mouseX-cx)/cx)*8,y:((mouseY-cy)/cy)*5,duration:.9,ease:'power2.out'});
  });
}

/* ═══ 8. HERO PARALLAX ═══ */
function initParallax(){
  if(isMobile) return;
  window.addEventListener('mousemove',function(e){
    var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
    var ar=document.querySelector('.hero-arabic-bg');
    if(ar)ar.style.transform='translateY(-50%) translateX('+(x*-15)+'px)';
    var orb=document.querySelector('.portrait-orbital');
    if(orb)orb.style.transform='translate(-50%,-50%) rotate('+((Date.now()/150)%360)+'deg) translate('+(x*6)+'px,'+(y*6)+'px)';
    var ba=document.querySelector('.portrait-badge');
    if(ba)ba.style.transform='translateY('+(-8+y*-10)+'px) translateX('+(x*5)+'px)';
    var zf=document.querySelector('.portrait-zellige-frame');
    if(zf)zf.style.transform='translate(-50%,-50%) translate('+(x*-4)+'px,'+(y*-4)+'px)';
  });
}

/* ═══ 9. LENIS ═══ */
function initLenis(){
  if(typeof Lenis==='undefined')return;
  try{lenis=new Lenis({lerp:.07,duration:1.5,smoothWheel:true});
  if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){
    lenis.on('scroll',function(){ScrollTrigger.update()});
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})()}}catch(e){}
}

/* ═══ 10. SCROLL REVEALS ═══ */
function initReveals(){
  if(typeof gsap==='undefined')return;
  var s='.section-label,.section-title,.section-sub,.about-text p,.timeline-node,.cert-pill,.about-visual-card,.stat-box,.service-row,.project-item,.lab-card,.contact-label,.contact-title,.contact-sub,.contact-email,.contact-links,.dl-cv-btn,.tech-category';
  gsap.utils.toArray(s).forEach(function(el){
    gsap.from(el,{opacity:0,y:50,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}});
  });
  gsap.utils.toArray('.project-visual img').forEach(function(img){
    gsap.to(img,{yPercent:-12,ease:'none',scrollTrigger:{trigger:img.closest('.project-item'),start:'top bottom',end:'bottom top',scrub:1.5}});
  });
  var lo=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){en.target.querySelectorAll('.lang-fill').forEach(function(b){b.style.width=b.dataset.width+'%'});lo.unobserve(en.target)}})},{threshold:.3});
  document.querySelectorAll('.lang-bars').forEach(function(el){lo.observe(el)});
}

/* ═══ 11. HERO TITLE — Cinematic Entrance ═══ */
function initHeroTitle(){
  if(typeof gsap==='undefined')return;

  /* Animate name characters */
  var nameEl = document.getElementById('hero-name');
  if(nameEl && typeof SplitType!=='undefined'){
    var split = new SplitType(nameEl,{types:'chars'});
    split.chars.forEach(function(ch,j){
      ch.style.display='inline-block';ch.style.opacity='0';
      ch.style.transform='translateY(80px) rotateX(-60deg)';
      ch.style.animation='charReveal .9s cubic-bezier(0.16,1,0.3,1) '+(2.4+j*0.05)+'s forwards';
    });
  }

  /* Staggered reveals */
  gsap.from('.hero-subtitle-bar',{opacity:0,y:20,duration:.7,delay:3.2,ease:'power3.out'});
  gsap.from('.hero-portrait-container',{opacity:0,scale:.92,duration:1.2,delay:3.0,ease:'power3.out'});
  gsap.from('.hero-tagline',{opacity:0,y:25,duration:.7,delay:3.6,ease:'power3.out'});
  gsap.from('.hero-ctas',{opacity:0,y:25,duration:.6,delay:3.8,ease:'power3.out'});
  gsap.from('.hero-stats',{opacity:0,y:20,duration:.6,delay:4.0,ease:'power3.out'});

  /* Counters */
  document.querySelectorAll('.stat-n[data-target]').forEach(function(el){
    var target=parseInt(el.dataset.target),current=0;
    setTimeout(function(){
      var step=target/45,timer=setInterval(function(){
        current=Math.min(current+step,target);
        el.textContent=Math.round(current);
        if(current>=target)clearInterval(timer);
      },35);
    },4200);
  });
}

/* ═══ 12. NAV ═══ */
function initNav(){
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined')return;
  ScrollTrigger.create({onUpdate:function(s){gsap.to('#main-nav',{y:(s.direction===1&&s.progress>.05)?-90:0,duration:.45,ease:'power2.out'})}});
}
function initNavActive(){
  var secs=document.querySelectorAll('section[id]'),links=document.querySelectorAll('.nav-links a');
  var obs=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.remove('active')});var l=document.querySelector('.nav-links a[href="#'+en.target.id+'"]');if(l)l.classList.add('active')}})},{threshold:.3});
  secs.forEach(function(s){obs.observe(s)});
}

/* ═══ 13. DERB MODE ═══ */
function initDerb(){
  var t=document.getElementById('derb-toggle'),active=false,si=null;
  function star(){var s=document.createElement('div');s.className='shooting-star';s.style.top=Math.random()*40+'%';s.style.left=(Math.random()*60+20)+'%';s.style.width=(60+Math.random()*90)+'px';document.body.appendChild(s);if(typeof gsap!=='undefined'){gsap.fromTo(s,{opacity:0,x:0,rotation:-30},{opacity:.7,x:200,duration:.8,ease:'power2.in',onComplete:function(){s.remove()}});gsap.to(s,{opacity:0,duration:.3,delay:.5})}else setTimeout(function(){s.remove()},1000)}
  if(t)t.addEventListener('click',function(){active=!active;document.documentElement.classList.toggle('derb-mode',active);
    if(active){si=setInterval(star,2200+Math.random()*2800);
      var msg=document.createElement('div');msg.textContent='مرحباً بك في المدينة 🌙';msg.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-family:"Amiri",serif;font-size:clamp(1.5rem,4vw,3rem);color:#E8C84A;text-align:center;pointer-events:none;z-index:9000;opacity:0;';document.body.appendChild(msg);
      if(typeof gsap!=='undefined')gsap.to(msg,{opacity:1,duration:.6,onComplete:function(){gsap.to(msg,{opacity:0,y:-30,duration:.5,delay:2.5,onComplete:function(){msg.remove()}})}});else{msg.style.opacity='1';setTimeout(function(){msg.remove()},3000)}
    }else{if(si)clearInterval(si)}
  });
}

/* ═══ 14-16. LAB EXPERIMENTS ═══ */
function initZelligeBuilder(){
  var c=document.getElementById('zellige-mini');if(!c)return;
  var ctx=c.getContext('2d'),cols=['#B87333','#C1440E','#1B3A6B','#1A4A3A','#D4AF37'],tiles=[];
  function resize(){var r=c.parentElement.getBoundingClientRect();c.width=r.width;c.height=r.height*.65}resize();
  function draw(x,y,sz,col,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col+'77';ctx.strokeStyle=col;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(sz*.7,0);ctx.lineTo(0,sz);ctx.lineTo(-sz*.7,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  function render(){ctx.clearRect(0,0,c.width,c.height);tiles.forEach(function(t){draw(t.x,t.y,t.s,t.c,t.r);t.r+=.002});requestAnimationFrame(render)}
  c.addEventListener('click',function(e){var r=c.getBoundingClientRect();tiles.push({x:e.clientX-r.left,y:e.clientY-r.top,s:14+Math.random()*22,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*Math.PI})});
  for(var i=0;i<8;i++)tiles.push({x:Math.random()*300,y:Math.random()*200,s:10+Math.random()*16,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*Math.PI});
  render();
  var h=document.createElement('p');h.style.cssText='position:absolute;bottom:60px;left:20px;font-size:10px;color:rgba(184,115,51,0.35);font-family:monospace;pointer-events:none';h.textContent='↑ Cliquez pour créer';c.closest('.lab-card').appendChild(h);
}

function initPhysics(){
  var c=document.getElementById('physics-canvas');if(!c||typeof Matter==='undefined')return;
  var r=c.parentElement.getBoundingClientRect();c.width=r.width;c.height=r.height*.65;
  var eng=Matter.Engine.create(),w=c.width,h=c.height,ctx=c.getContext('2d'),balls=[],colors=['#C1440E','#1A4A3A','#B87333','#D4AF37'];
  Matter.Composite.add(eng.world,[Matter.Bodies.rectangle(w/2,h+25,w,50,{isStatic:true}),Matter.Bodies.rectangle(-25,h/2,50,h,{isStatic:true}),Matter.Bodies.rectangle(w+25,h/2,50,h,{isStatic:true})]);
  for(var i=0;i<15;i++){var b=Matter.Bodies.circle(Math.random()*w*.8+w*.1,Math.random()*h*.4,5+Math.random()*7,{restitution:.7});b.render={c:colors[Math.floor(Math.random()*colors.length)]};Matter.Composite.add(eng.world,b);balls.push(b)}
  c.addEventListener('click',function(e){var rc=c.getBoundingClientRect(),b=Matter.Bodies.circle(e.clientX-rc.left,e.clientY-rc.top,5+Math.random()*5,{restitution:.7});b.render={c:colors[Math.floor(Math.random()*colors.length)]};Matter.Composite.add(eng.world,b);balls.push(b)});
  (function ren(){Matter.Engine.update(eng,16);ctx.clearRect(0,0,w,h);balls.forEach(function(b){ctx.beginPath();ctx.arc(b.position.x,b.position.y,b.circleRadius,0,Math.PI*2);ctx.fillStyle=b.render.c;ctx.fill()});requestAnimationFrame(ren)})();
}

function initCalli(){
  var txt=document.getElementById('calli-text');if(!txt)return;
  var t=0;(function w(){t+=.04;txt.setAttribute('y',80+Math.sin(t)*8);txt.setAttribute('transform','rotate('+Math.sin(t*.6)*2.5+' 100 80)');requestAnimationFrame(w)})();
}

/* ═══ 17. KONAMI ═══ */
function initKonami(){
  var code=[38,38,40,40,37,39,37,39,66,65],pos=0,ee=document.getElementById('easter-egg');
  document.addEventListener('keydown',function(e){
    if(e.keyCode===code[pos]){pos++;if(pos===code.length){pos=0;if(!ee)return;ee.classList.add('active');
      var sc=document.getElementById('ee-stars');if(sc){sc.width=innerWidth;sc.height=innerHeight;var sx=sc.getContext('2d');for(var i=0;i<220;i++){sx.fillStyle='rgba(255,255,255,'+(Math.random()*.8+.2)+')';sx.beginPath();sx.arc(Math.random()*sc.width,Math.random()*sc.height,Math.random()*2.5,0,Math.PI*2);sx.fill()}}
      try{var ac=new(window.AudioContext||window.webkitAudioContext)(),o1=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o1.type='sine';o1.frequency.setValueAtTime(220,ac.currentTime);o2.type='triangle';o2.frequency.setValueAtTime(330,ac.currentTime);o1.frequency.exponentialRampToValueAtTime(440,ac.currentTime+1.5);g.gain.setValueAtTime(.1,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+2.5);o1.connect(g);o2.connect(g);g.connect(ac.destination);o1.start();o2.start();o1.stop(ac.currentTime+2.5);o2.stop(ac.currentTime+2.5)}catch(er){}
      setTimeout(function(){if(typeof gsap!=='undefined')gsap.to(ee,{opacity:0,duration:.8,onComplete:function(){ee.classList.remove('active');ee.style.opacity=''}});else{ee.style.opacity='0';setTimeout(function(){ee.classList.remove('active');ee.style.opacity=''},800)}},4500)
    }}else pos=0;
  });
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
  if(typeof gsap!=='undefined'){
    if(typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
    if(typeof Draggable!=='undefined')gsap.registerPlugin(Draggable);
  }
  initPreloader();initHeroParticles();initProgress();initCursor();
  /* initEyes(); initTilt(); initParallax(); — disabled: eye tracking, portrait tilt, and hero parallax removed */
  initLenis();initMobile();
  initDerb();initKonami();initNavActive();
  if(typeof gsap!=='undefined'){initReveals();initHeroTitle();initNav()}
  initZelligeBuilder();initCalli();
  if(typeof Matter!=='undefined')initPhysics();
}

document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
