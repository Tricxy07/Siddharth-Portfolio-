/**
 * SIDDHARTH DIVEKAR - COOL ANIMATIONS
 */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initScrollProgress();
    initNavbarShrink();
    splitHeroTitle();
    initTypewriter();
    initHeroBackground();
    initScrollReveal();
    if (finePointer && !reduceMotion) {
      initCursor();
      initTilt();
      initMagnetic();
    }
    initRipple();
  });

  /* ---------- Loader ---------- */
  function initLoader() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader-logo">SD</div><div class="loader-bar"><span></span></div>';
    document.body.prepend(loader);
    document.body.style.overflow = 'hidden';

    const hide = () => {
      if (loader.classList.contains('done')) return;
      loader.classList.add('done');
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 1000);
    };
    window.addEventListener('load', () => setTimeout(hide, 700));
    setTimeout(hide, 2500); // safety fallback
  }

  /* ---------- Scroll progress ---------- */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initNavbarShrink() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    const toggle = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  /* ---------- Hero title letter split ---------- */
  function splitHeroTitle() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    let i = 0;
    title.innerHTML = text.split(' ').map(word =>
      `<span class="word" aria-hidden="true">${[...word].map(ch => `<span class="char" style="--i:${i++}">${ch}</span>`).join('')}</span>`
    ).join(' ');
  }

  /* ---------- Typewriter subtitle ---------- */
  function initTypewriter() {
    const el = document.querySelector('.hero-subtitle');
    if (!el) return;
    const roles = [el.textContent.trim(), 'Android Developer', 'Full-Stack Engineer', 'Data Science Enthusiast'];
    el.innerHTML = '<span class="tw-text"></span><span class="typewriter-caret"></span>';
    const out = el.querySelector('.tw-text');
    let r = 0, c = 0, deleting = false;

    const tick = () => {
      const word = roles[r];
      c += deleting ? -1 : 1;
      out.textContent = word.slice(0, c);
      let delay = deleting ? 45 : 95;
      if (!deleting && c === word.length) { delay = 1800; deleting = true; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 1100);
  }

  /* ---------- Hero blobs + particle network ---------- */
  function initHeroBackground() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;
    ['b1', 'b2', 'b3'].forEach(cls => {
      const b = document.createElement('div');
      b.className = `hero-blob ${cls}`;
      hero.prepend(b);
    });
    if (reduceMotion) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-particles';
    hero.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = hero.offsetWidth; h = hero.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.8 + 0.6
      }));
    };

    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });

    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);

    const draw = () => {
      requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      const rgb = light ? '255,100,40' : '255,122,51';

      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) { p.x += dx / dist * 1.5; p.y += dy / dist * 1.5; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},0.7)`;
        ctx.fill();
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - d / 120) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
    };
    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  /* ---------- Scroll reveal ---------- */
  function initScrollReveal() {
    const groups = [
      ['.about-visual', 'reveal-left'],
      ['.about-content > p, .about-content > h3, .interests-container', 'reveal-up'],
      ['.service-card', 'reveal-up', 100],
      ['.stat-card', 'reveal-zoom', 120],
      ['.skills-visual-card', 'reveal-left'],
      ['.skill-category-card', 'reveal-right', 150],
      ['#projects .project-card', 'reveal-up', 150],
      ['#blogs .project-card', 'reveal-zoom', 150],
      ['.contact-left > *', 'reveal-left', 80],
      ['.contact-form-glow-card', 'reveal-right'],
      ['.site-footer', 'reveal-up']
    ];

    const targets = [];
    groups.forEach(([sel, type, stagger = 0]) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('reveal', type);
        if (stagger) el.style.setProperty('--d', `${(idx % 6) * stagger}ms`);
        targets.push(el);
      });
    });

    const cleanup = el => {
      // Once revealed, remove reveal classes so the original hover transitions behave normally
      el.classList.remove('reveal', 'in-view', 'reveal-up', 'reveal-left', 'reveal-right', 'reveal-zoom');
      el.style.removeProperty('--d');
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in-view');
        io.unobserve(el);
        const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
        setTimeout(() => cleanup(el), delay + 1000);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => io.observe(el));

    // Underline grow on section headers
    const hio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('underline-on'); hio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll('.section-header-red').forEach(h => hio.observe(h));
  }

  /* ---------- Cursor glow + dot ---------- */
  function initCursor() {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.append(glow);

    let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
    });
    const loop = () => {
      gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
      glow.style.transform = `translate(${gx}px, ${gy}px)`;
      requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener('mouseleave', () => { glow.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { glow.style.opacity = 1; });
  }

  /* ---------- 3D tilt + spotlight ---------- */
  function initTilt() {
    document.querySelectorAll('.project-card, .skill-category-card, .stat-card').forEach(card => {
      const max = card.classList.contains('skill-category-card') ? 4 : 8;
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic() {
    document.querySelectorAll('.btn-primary, .btn-outline, .floating-ai-btn, .theme-toggle-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Click ripple ---------- */
  function initRipple() {
    document.querySelectorAll('.btn-primary, .btn-outline, .btn-submit').forEach(btn => {
      btn.addEventListener('click', e => {
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height);
        const s = document.createElement('span');
        s.className = 'ripple';
        s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
        btn.appendChild(s);
        setTimeout(() => s.remove(), 700);
      });
    });
  }
})();
