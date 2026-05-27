/* ============================================================
   PORTFOLIO SCRIPT — fully refactored
   • Mobile-aware cursor (hidden on touch)
   • Particle canvas — visibility & perf fixed
   • Typing effect
   • Scroll reveals (IntersectionObserver)
   • Navbar scroll + mobile toggle
   • Project carousel — desktop slide / mobile native scroll
   • Skills modal
   • Education panel
   • Contact form
   ============================================================ */

/* ── Detect touch device ───────────────────────────────────── */
const isTouch = () => window.matchMedia('(hover: none) and (pointer: coarse)').matches;

/* ── Custom Cursor ─────────────────────────────────────────── */
(function initCursor() {
  const orb   = document.getElementById('cursor-orb');
  const trail = document.getElementById('cursor-trail');
  const glow  = document.getElementById('cursor-glow');
  if (!orb || isTouch()) return;

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    orb.style.left   = mx + 'px';
    orb.style.top    = my + 'px';
    trail.style.left = mx + 'px';
    trail.style.top  = my + 'px';
    glow.style.left  = mx + 'px';
    glow.style.top   = my + 'px';
  });

  document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .hack-card, .orbit-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-click');
    setTimeout(() => document.body.classList.remove('cursor-click'), 400);
  });
})();

/* ── Particles ─────────────────────────────────────────────── */
(function initParticles() {
  const containers = document.querySelectorAll('.particles');
  containers.forEach(container => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    container.appendChild(canvas);

    const COUNT = isTouch() ? 30 : 60;
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = container.offsetWidth  || window.innerWidth;
      H = canvas.height = container.offsetHeight || window.innerHeight;
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createParticle() {
      return {
        x: rand(0, W), y: rand(0, H),
        vx: rand(-0.3, 0.3), vy: rand(-0.5, -0.1),
        r: rand(1, 2.5),
        alpha: rand(0.2, 0.7),
        color: Math.random() > 0.5 ? '6,182,212' : '168,85,247'
      };
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.alpha -= 0.001;
        if (p.y < 0 || p.alpha <= 0) {
          Object.assign(p, createParticle());
          p.y = H;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });
    }

    resize();
    particles = Array.from({ length: COUNT }, createParticle);
    window.addEventListener('resize', resize);

    /* Only animate when section is visible */
    let rafId = null;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const loop = () => { draw(); rafId = requestAnimationFrame(loop); };
        loop();
      } else {
        cancelAnimationFrame(rafId);
      }
    }, { threshold: 0.05 });
    observer.observe(container.closest('section') || container);
  });
})();

/* ── Typing Effect ─────────────────────────────────────────── */
(function initTyping() {
  const el = document.querySelector('.typed');
  if (!el) return;
  const words = ['Frontend Developer', 'UI/UX Enthusiast', 'Open Source Contributor', 'CSE Student'];
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);

    if (!deleting && ci === word.length) {
      setTimeout(() => { deleting = true; tick(); }, 1800);
    } else if (deleting && ci === 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(tick, 400);
    } else {
      setTimeout(tick, deleting ? 60 : 100);
    }
  }
  tick();
})();

/* ── Scroll Reveals ────────────────────────────────────────── */
(function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-card').forEach(el => obs.observe(el));

  /* data-aos polyfill */
  const aosObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animated'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-aos]').forEach(el => aosObs.observe(el));
})();

/* ── Navbar ────────────────────────────────────────────────── */
(function initNavbar() {
  const nav    = document.getElementById('navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('.nav-link').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
    document.addEventListener('click', e => {
      if (!nav.contains(e.target)) links.classList.remove('open');
    });
  }
})();

/* ── Project Carousel ──────────────────────────────────────── */
(function initCarousel() {
  const carousel = document.querySelector('.projects-carousel');
  const prevBtn  = document.querySelector('.carousel-btn.prev');
  const nextBtn  = document.querySelector('.carousel-btn.next');
  const dotsWrap = document.querySelector('.carousel-dots');
  if (!carousel) return;

  /* On mobile → native horizontal scroll, no JS needed */
  function isMobile() { return window.innerWidth <= 768; }

  const cards       = Array.from(carousel.children);
  const COLS_DESKTOP = 4; /* how many cards visible at once on desktop */
  let page = 0;

  /* Build dots only for desktop pages */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    if (isMobile()) return;
    const pageCount = Math.ceil(cards.length / COLS_DESKTOP);
    for (let i = 0; i < pageCount; i++) {
      const d = document.createElement('div');
      d.className = 'c-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('.c-dot').forEach((d, i) =>
      d.classList.toggle('active', i === page)
    );
  }

  function goTo(p) {
    if (isMobile()) return;
    const pageCount = Math.ceil(cards.length / COLS_DESKTOP);
    page = Math.max(0, Math.min(p, pageCount - 1));
    /* Slide by hiding non-visible cards */
    cards.forEach((c, i) => {
      const inPage = i >= page * COLS_DESKTOP && i < (page + 1) * COLS_DESKTOP;
      c.style.display = inPage ? '' : 'none';
    });
    updateDots();
  }

  function reset() {
    cards.forEach(c => c.style.display = '');
    buildDots();
    if (!isMobile()) goTo(0);
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(page - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(page + 1));

  reset();
  window.addEventListener('resize', reset);
})();

/* ── Skills Modal ──────────────────────────────────────────── */
(function initSkillModal() {
  const overlay = document.querySelector('.skill-modal-overlay');
  const closeBtn = document.querySelector('.skill-modal-close');
  if (!overlay) return;

  const skillData = {
    'HTML5'      : { icon: '🌐', desc: 'Semantic, accessible markup with HTML5 APIs.', tools: ['Emmet', 'Template literals', 'Web Components', 'SEO best practices'] },
    'CSS3'       : { icon: '🎨', desc: 'Modern CSS including Grid, Flexbox, animations and custom properties.', tools: ['Grid', 'Flexbox', 'Animations', 'CSS Variables', 'Media Queries'] },
    'JavaScript' : { icon: '⚡', desc: 'ES6+ JavaScript for dynamic, interactive web applications.', tools: ['ES6+', 'Fetch API', 'DOM', 'Async/Await', 'Modules'] },
    'React'      : { icon: '⚛️', desc: 'Component-based UI development with React and hooks.', tools: ['Hooks', 'Context API', 'React Router', 'Redux'] },
    'Python'     : { icon: '🐍', desc: 'Python for scripting, automation and back-end development.', tools: ['Flask', 'NumPy', 'Pandas', 'Matplotlib'] },
    'Node.js'    : { icon: '🟢', desc: 'Server-side JavaScript runtime for building APIs and tools.', tools: ['Express', 'REST API', 'Middleware', 'npm'] },
    'MongoDB'    : { icon: '🍃', desc: 'NoSQL document database for flexible data storage.', tools: ['CRUD', 'Aggregation', 'Mongoose', 'Atlas'] },
    'Git'        : { icon: '🔧', desc: 'Version control and collaborative development workflow.', tools: ['Branching', 'PR Reviews', 'GitHub Actions', 'CI/CD'] },
    'Figma'      : { icon: '🖌️', desc: 'UI/UX design and prototyping in Figma.', tools: ['Wireframes', 'Prototyping', 'Auto Layout', 'Components'] },
    'Tailwind'   : { icon: '💨', desc: 'Utility-first CSS for rapid UI development.', tools: ['Utility Classes', 'Responsive', 'Dark Mode', 'JIT'] },
  };

  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.skill-name')?.textContent?.trim();
      const data = skillData[name] || { icon: '💡', desc: 'A key skill in my tech stack.', tools: [] };
      overlay.querySelector('.sm-icon').textContent = data.icon;
      overlay.querySelector('#sm-title').textContent = name || 'Skill';
      overlay.querySelector('#sm-desc').textContent = data.desc;
      const tagsEl = overlay.querySelector('.sm-tags');
      tagsEl.innerHTML = data.tools.map(t => `<span>${t}</span>`).join('');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  closeBtn && closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ── Education Panel ───────────────────────────────────────── */
(function initEduPanel() {
  const overlay = document.querySelector('.edu-panel-overlay');
  const openBtn = document.querySelector('.btn-education');
  const closeBtn = document.querySelector('.edu-close');
  if (!overlay) return;

  openBtn && openBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closePanel() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  closeBtn && closeBtn.addEventListener('click', closePanel);
  overlay.addEventListener('click', e => { if (e.target === overlay) closePanel(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
})();

/* ── Contact Form ──────────────────────────────────────────── */
(function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-send');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> <span>Sent!</span>';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();

/* ── Smooth scroll for nav links ───────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('navbar')?.offsetHeight || 70;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});