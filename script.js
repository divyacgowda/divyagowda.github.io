// ════════════════════════════════════════════════
// DIVYA GOWDA PORTFOLIO — script.js
// ════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // ───────────────────────────────────────────────
  // 1. CUSTOM CURSOR
  // ───────────────────────────────────────────────
  const orb   = document.getElementById('cursor-orb');
  const trail = document.getElementById('cursor-trail');
  const glow  = document.getElementById('cursor-glow');

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;
  let glowX  = 0, glowY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    orb.style.left = mouseX + 'px';
    orb.style.top  = mouseY + 'px';
  });

  // Smooth trail / glow follow
  function animateCursor() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    glowX  += (mouseX - glowX)  * 0.08;
    glowY  += (mouseY - glowY)  * 0.08;
    trail.style.left = trailX + 'px';
    trail.style.top  = trailY + 'px';
    glow.style.left  = glowX  + 'px';
    glow.style.top   = glowY  + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  document.querySelectorAll('a, button, .skill-card, .project-card, .about-card, .cert-card, .hack-card, .social-icon, .orbit-item, .magnetic').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Click pulse
  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-click');
    setTimeout(() => document.body.classList.remove('cursor-click'), 400);
  });

  // ───────────────────────────────────────────────
  // 2. PARTICLES (HERO)
  // ───────────────────────────────────────────────
  const particleCanvas = document.getElementById('particles');
  if (particleCanvas) {
    const canvas  = document.createElement('canvas');
    particleCanvas.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';

    let W, H, particles = [];

    function resize() {
      W = canvas.width  = particleCanvas.offsetWidth;
      H = canvas.height = particleCanvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * 1920,
        y: Math.random() * 900,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // ───────────────────────────────────────────────
  // 3. TYPING ANIMATION
  // ───────────────────────────────────────────────
  const roles = ['Frontend Developer', 'CSE Student', 'AI Enthusiast', 'UI/UX Learner'];
  let ri = 0, ci = 0, deleting = false;
  const typedEl = document.getElementById('typed-text');

  function type() {
    if (!typedEl) return;
    const current = roles[ri];
    if (!deleting) {
      typedEl.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      typedEl.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();

  // ───────────────────────────────────────────────
  // 4. NAVBAR SCROLL + MOBILE TOGGLE
  // ───────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ───────────────────────────────────────────────
  // 5. HERO ENTRY ANIMATION
  // ───────────────────────────────────────────────
  setTimeout(() => {
    document.querySelectorAll('[data-aos="left"]').forEach(el => el.classList.add('animated'));
    document.querySelectorAll('[data-aos="right"]').forEach(el => el.classList.add('animated'));
  }, 200);

  // ───────────────────────────────────────────────
  // 6. SCROLL REVEAL (IntersectionObserver)
  // ───────────────────────────────────────────────
  const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-card';
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // stagger cards
        const delay = entry.target.classList.contains('reveal-card') ? idx * 80 : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(revealSelectors).forEach((el, i) => {
    if (el.classList.contains('reveal-card')) {
      el.style.transitionDelay = (i % 8) * 0.08 + 's';
    }
    io.observe(el);
  });

  // ───────────────────────────────────────────────
  // 7. COUNTER ANIMATION
  // ───────────────────────────────────────────────
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        let current = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.round(current) + '+';
          if (current >= target) clearInterval(timer);
        }, 40);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => counterObs.observe(el));

  // ───────────────────────────────────────────────
  // 8. EDUCATION PANEL
  // ───────────────────────────────────────────────
  const eduBtn     = document.getElementById('edu-btn');
  const eduPanel   = document.getElementById('edu-panel');
  const eduClose   = document.getElementById('edu-close');

  eduBtn?.addEventListener('click', () => eduPanel.classList.add('active'));
  eduClose?.addEventListener('click', () => eduPanel.classList.remove('active'));
  eduPanel?.addEventListener('click', e => { if (e.target === eduPanel) eduPanel.classList.remove('active'); });

  // ───────────────────────────────────────────────
  // 9. SKILL CARDS + MODAL
  // ───────────────────────────────────────────────
  const skillData = {
    html: {
      icon: '<i class="fab fa-html5" style="color:#e34f26"></i>',
      title: 'HTML5',
      desc: 'The foundation of the web. Used for structuring all web content with semantic markup.',
      projects: ['Portfolio Website', 'Weather Dashboard', 'E-Commerce UI'],
      concepts: ['Semantic HTML', 'Forms & Inputs', 'Accessibility', 'SEO Basics'],
    },
    css: {
      icon: '<i class="fab fa-css3-alt" style="color:#264de4"></i>',
      title: 'CSS3',
      desc: 'Used to style and visually design web interfaces with animations and responsive layouts.',
      projects: ['Portfolio Website', 'All Frontend Projects'],
      concepts: ['Flexbox', 'Grid', 'Animations', 'Media Queries', 'Variables'],
    },
    js: {
      icon: '<i class="fab fa-js-square" style="color:#f7df1e"></i>',
      title: 'JavaScript',
      desc: 'Core language for interactive web development. Used in all dynamic web projects.',
      projects: ['Weather App', 'Portfolio Animations', 'Study Assistant'],
      concepts: ['DOM Manipulation', 'Events', 'Fetch API', 'Local Storage', 'ES6+'],
    },
    python: {
      icon: '<i class="fab fa-python" style="color:#3776ab"></i>',
      title: 'Python',
      desc: 'Used for backend scripting, data processing, and machine learning experiments.',
      projects: ['AI Waste Manager', 'Hackathon Projects'],
      concepts: ['OOP', 'File Handling', 'Libraries (NumPy, Pandas)', 'Flask Basics'],
    },
    sql: {
      icon: '<i class="fas fa-database" style="color:#00b4d8"></i>',
      title: 'SQL',
      desc: 'Database query language for managing, retrieving, and analyzing structured data.',
      projects: ['DBMS Coursework', 'Data Projects'],
      concepts: ['SELECT Queries', 'Joins', 'Aggregations', 'Normalization'],
    },
    git: {
      icon: '<i class="fab fa-git-alt" style="color:#f05032"></i>',
      title: 'Git & GitHub',
      desc: 'Version control system for tracking code changes and collaborating on projects.',
      projects: ['All Projects'],
      concepts: ['Branching', 'Merging', 'Pull Requests', 'GitHub Pages'],
    },
    react: {
      icon: '<i class="fab fa-react" style="color:#61dafb"></i>',
      title: 'React (Learning)',
      desc: 'Currently learning React.js for building modern component-based user interfaces.',
      projects: ['Portfolio v2 (Planned)'],
      concepts: ['Components', 'Props & State', 'Hooks', 'React Router'],
    },
    ai: {
      icon: '<i class="fas fa-brain" style="color:#a855f7"></i>',
      title: 'AI/ML (Learning)',
      desc: 'Exploring machine learning fundamentals and AI-powered applications.',
      projects: ['AI Study Assistant', 'Waste Manager'],
      concepts: ['ML Basics', 'Neural Networks', 'Computer Vision Intro', 'APIs'],
    },
  };

  const skillModal      = document.getElementById('skill-modal');
  const skillModalClose = document.getElementById('skill-modal-close');

  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      const key  = card.dataset.skill;
      const data = skillData[key];
      if (!data) return;
      document.getElementById('sm-icon').innerHTML   = data.icon;
      document.getElementById('sm-title').textContent = data.title;
      document.getElementById('sm-desc').textContent  = data.desc;
      document.getElementById('sm-projects').innerHTML = data.projects.map(p => `<span>${p}</span>`).join('');
      document.getElementById('sm-concepts').innerHTML = data.concepts.map(c => `<span>${c}</span>`).join('');
      skillModal.classList.add('active');
    });
  });
  skillModalClose?.addEventListener('click', () => skillModal.classList.remove('active'));
  skillModal?.addEventListener('click', e => { if (e.target === skillModal) skillModal.classList.remove('active'); });

  // ───────────────────────────────────────────────
  // 10. PROJECTS CAROUSEL (responsive scroll)
  // ───────────────────────────────────────────────
  const carousel  = document.getElementById('proj-carousel');
  const prevBtn   = document.getElementById('prev-btn');
  const nextBtn   = document.getElementById('next-btn');
  const dotsWrap  = document.getElementById('carousel-dots');

  const cards     = carousel ? Array.from(carousel.querySelectorAll('.project-card')) : [];
  let currentCard = 0;

  function isMobile() { return window.innerWidth < 900; }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = isMobile() ? cards.length : Math.ceil(cards.length / 4);
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'c-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goTo(idx) {
    if (!carousel) return;
    currentCard = idx;
    if (isMobile()) {
      const w = carousel.parentElement.offsetWidth;
      carousel.style.transform = `translateX(-${idx * w}px)`;
    }
    document.querySelectorAll('.c-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  if (isMobile() && carousel) {
    carousel.style.display     = 'flex';
    carousel.style.transition  = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    carousel.style.width       = cards.length * 100 + '%';
    cards.forEach(c => { c.style.width = (100 / cards.length) + '%'; });
  }

  prevBtn?.addEventListener('click', () => isMobile() && goTo(Math.max(currentCard - 1, 0)));
  nextBtn?.addEventListener('click', () => isMobile() && goTo(Math.min(currentCard + 1, cards.length - 1)));

  buildDots();
  window.addEventListener('resize', () => { buildDots(); goTo(0); });

  // ───────────────────────────────────────────────
  // 11. 3D CARD TILT ON MOUSE MOVE
  // ───────────────────────────────────────────────
  document.querySelectorAll('.project-card, .cert-card, .hack-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -8;
      const ry = ((x - cx) / cx) * 8;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ───────────────────────────────────────────────
  // 12. MAGNETIC BUTTON EFFECT
  // ───────────────────────────────────────────────
  document.querySelectorAll('.magnetic-btn').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      const strength = 0.25;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // ───────────────────────────────────────────────
  // 13. CONTACT FORM SEND FEEDBACK
  // ───────────────────────────────────────────────
  const sendBtn = document.getElementById('send-btn');
  sendBtn?.addEventListener('click', () => {
    const name  = document.getElementById('cf-name')?.value.trim();
    const email = document.getElementById('cf-email')?.value.trim();
    const msg   = document.getElementById('cf-msg')?.value.trim();
    if (!name || !email || !msg) {
      sendBtn.textContent = '⚠ Fill all fields!';
      sendBtn.style.background = 'linear-gradient(135deg,#ef4444,#f97316)';
      setTimeout(() => {
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        sendBtn.style.background = '';
      }, 2000);
      return;
    }
    sendBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    sendBtn.style.background = 'linear-gradient(135deg,#22c55e,#06b6d4)';
    setTimeout(() => {
      sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      sendBtn.style.background = '';
      document.getElementById('cf-name').value = '';
      document.getElementById('cf-email').value = '';
      document.getElementById('cf-msg').value = '';
    }, 3000);
  });

  // ───────────────────────────────────────────────
  // 14. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
  // ───────────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => sectionObs.observe(s));

  // ───────────────────────────────────────────────
  // 15. KEYBOARD: ESC CLOSES MODALS
  // ───────────────────────────────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('edu-panel')?.classList.remove('active');
      document.getElementById('skill-modal')?.classList.remove('active');
    }
  });

});