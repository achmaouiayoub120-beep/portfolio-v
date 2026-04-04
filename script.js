/* ═══════════════════════════════════════════
   AYOUB ACHMAOUI — Premium Portfolio JS
   Awwwards-Level Interactions & Animations
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── State ── */
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let curDotX = mouseX, curDotY = mouseY;
  let curRingX = mouseX, curRingY = mouseY;
  let spotX = mouseX, spotY = mouseY;
  let isGoldMode = false;

  /* ── DOM Elements ── */
  const curDot = document.getElementById('cur-dot');
  const curRing = document.getElementById('cur-ring');
  const spotlight = document.getElementById('spotlight');
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  const characterContainer = document.querySelector('.character-container');

  /* ═══════════════════════════════════════════
     CUSTOM CURSOR (lerp)
     ═══════════════════════════════════════════ */
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
  document.addEventListener('mouseup', () => document.body.classList.remove('clicking'));

  // Hoverable elements
  const hoverables = 'a, button, .toggle-track, .project-card, .service-card, .lab-card, .contact-link, .btn-primary, .btn-outline, .btn-talk, .contact-email';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });

  /* ═══════════════════════════════════════════
     PARTICLE SYSTEM (Canvas 2D)
     ═══════════════════════════════════════════ */
  let particles = [];
  const PARTICLE_COUNT = 80;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.3 + 0.1
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle());
  }

  function getParticleColor() {
    return isGoldMode ? '245,158,11' : '59,130,246';
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = getParticleColor();

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${p.alpha})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${color},${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  /* Eye tracking removed — using real portrait image */

  /* ═══════════════════════════════════════════
     3D TILT + FOLLOW — Character follows mouse
     ═══════════════════════════════════════════ */
  function updateCharTilt() {
    if (!characterContainer) return;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    // Rotation
    const rotY = ((mouseX - cx) / cx) * 12;
    const rotX = ((mouseY - cy) / cy) * -8;
    // Translation — image moves toward cursor
    const translateX = ((mouseX - cx) / cx) * 20;
    const translateY = ((mouseY - cy) / cy) * 15;
    // Floating animation
    const floatY = Math.sin(Date.now() / 600) * 8;
    characterContainer.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translate(${translateX}px, ${translateY + floatY}px)`;
  }

  /* ═══════════════════════════════════════════
     PROJECT CARD — Mouse Glow Tracking
     ═══════════════════════════════════════════ */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  /* ═══════════════════════════════════════════
     DRAGGABLE SERVICE CARDS
     ═══════════════════════════════════════════ */
  const serviceCards = document.querySelectorAll('.service-card');
  const servicesContainer = document.querySelector('.services-container');
  let dragState = null;

  function initServicePositions() {
    if (window.innerWidth <= 900) return; // Skip on mobile
    const containerRect = servicesContainer.getBoundingClientRect();
    const cols = 4;
    const rows = 2;
    const cardW = 180;
    const cardH = 160;
    const gapX = (containerRect.width - cols * cardW) / (cols + 1);
    const gapY = (containerRect.height - rows * cardH) / (rows + 1);

    serviceCards.forEach((card, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      card.style.left = (gapX + col * (cardW + gapX)) + 'px';
      card.style.top = (gapY + row * (cardH + gapY)) + 'px';
      card.dataset.origLeft = card.style.left;
      card.dataset.origTop = card.style.top;
    });
  }

  serviceCards.forEach(card => {
    card.addEventListener('mousedown', (e) => {
      if (window.innerWidth <= 900) return;
      e.preventDefault();
      const rect = card.getBoundingClientRect();
      const containerRect = servicesContainer.getBoundingClientRect();
      dragState = {
        el: card,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        containerLeft: containerRect.left,
        containerTop: containerRect.top,
        lastX: e.clientX,
        lastY: e.clientY,
        vx: 0,
        vy: 0
      };
      card.classList.add('dragging');
    });
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragState) return;
    const x = e.clientX - dragState.containerLeft - dragState.offsetX;
    const y = e.clientY - dragState.containerTop - dragState.offsetY;
    dragState.vx = e.clientX - dragState.lastX;
    dragState.vy = e.clientY - dragState.lastY;
    dragState.lastX = e.clientX;
    dragState.lastY = e.clientY;
    dragState.el.style.left = x + 'px';
    dragState.el.style.top = y + 'px';
    dragState.el.style.transform = `scale(1.04) rotate(${dragState.vx * 0.5}deg)`;
  });

  document.addEventListener('mouseup', () => {
    if (!dragState) return;
    dragState.el.classList.remove('dragging');
    dragState.el.style.transform = '';
    // Inertia
    let vx = dragState.vx;
    let vy = dragState.vy;
    const el = dragState.el;
    dragState = null;

    function inertia() {
      if (Math.abs(vx) < 0.3 && Math.abs(vy) < 0.3) return;
      const left = parseFloat(el.style.left) + vx;
      const top = parseFloat(el.style.top) + vy;
      el.style.left = left + 'px';
      el.style.top = top + 'px';
      vx *= 0.92;
      vy *= 0.92;

      // Bounce off container edges
      const cw = servicesContainer.clientWidth;
      const ch = servicesContainer.clientHeight;
      if (left < 0 || left + 180 > cw) vx *= -1;
      if (top < 0 || top + 160 > ch) vy *= -1;

      requestAnimationFrame(inertia);
    }
    requestAnimationFrame(inertia);
  });

  /* ═══════════════════════════════════════════
     GOLD MODE TOGGLE
     ═══════════════════════════════════════════ */
  const goldToggle = document.getElementById('gold-toggle');
  if (goldToggle) {
    goldToggle.addEventListener('click', () => {
      isGoldMode = !isGoldMode;
      document.documentElement.classList.toggle('gold-mode', isGoldMode);
    });
  }

  /* ═══════════════════════════════════════════
     SCROLL REVEAL — IntersectionObserver
     ═══════════════════════════════════════════ */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ── Language Bar Animation ── */
  const langBars = document.querySelectorAll('.lang-fill');
  const langObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.dataset.width;
        entry.target.style.width = target + '%';
      }
    });
  }, { threshold: 0.3 });
  langBars.forEach(bar => langObserver.observe(bar));

  /* ═══════════════════════════════════════════
     SMOOTH SCROLL NAV LINKS
     ═══════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile drawer if open
        const drawer = document.querySelector('.mobile-drawer');
        const overlay = document.querySelector('.drawer-overlay');
        const hamburger = document.querySelector('.hamburger');
        if (drawer) drawer.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
        if (hamburger) hamburger.classList.remove('active');
      }
    });
  });

  /* ═══════════════════════════════════════════
     MOBILE NAV DRAWER
     ═══════════════════════════════════════════ */
  const hamburger = document.querySelector('.hamburger');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.drawer-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
      drawerOverlay.classList.toggle('open');
    });
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileDrawer.classList.remove('open');
      drawerOverlay.classList.remove('open');
    });
  }

  /* ═══════════════════════════════════════════
     MAIN ANIMATION LOOP
     ═══════════════════════════════════════════ */
  function animate() {
    // Cursor lerp
    curDotX += (mouseX - curDotX) * 0.25;
    curDotY += (mouseY - curDotY) * 0.25;
    curRingX += (mouseX - curRingX) * 0.12;
    curRingY += (mouseY - curRingY) * 0.12;
    spotX += (mouseX - spotX) * 0.08;
    spotY += (mouseY - spotY) * 0.08;

    if (curDot) {
      curDot.style.left = curDotX + 'px';
      curDot.style.top = curDotY + 'px';
    }
    if (curRing) {
      curRing.style.left = curRingX + 'px';
      curRing.style.top = curRingY + 'px';
    }
    if (spotlight) {
      spotlight.style.left = spotX + 'px';
      spotlight.style.top = spotY + 'px';
    }

    drawParticles();
    updateCharTilt();

    requestAnimationFrame(animate);
  }

  /* ═══════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════ */
  function init() {
    initServicePositions();
    animate();
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) initServicePositions();
  });

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
