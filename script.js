document.addEventListener('DOMContentLoaded', () => {
  // ===== NAVBAR =====
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = 'none'; spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('.section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(s => {
      const top = s.offsetTop, h = s.offsetHeight, id = s.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
    });
  });

  navAnchors.forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger?.querySelectorAll('span');
    if (spans) { spans[0].style.transform = 'none'; spans[1].style.opacity = '1'; spans[2].style.transform = 'none'; }
  }));

  // ===== INTERSECTION OBSERVER (Scroll animations) =====
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate counters
        if (entry.target.classList.contains('stat-card')) animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .timeline-item, .flow-node').forEach(el => observer.observe(el));

  // ===== COUNTER ANIMATION =====
  function animateCounter(card) {
    const numEl = card.querySelector('.stat-number');
    if (!numEl) return;
    const target = parseInt(numEl.dataset.target);
    const duration = 1500;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      numEl.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else numEl.textContent = target;
    }
    requestAnimationFrame(update);
  }

  // ===== PROGRESS BARS =====
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) fill.style.width = fill.dataset.width;
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.progress-bar').forEach(el => progressObserver.observe(el));

  // ===== YEAR TABS =====
  const yearTabs = document.querySelectorAll('.year-tab');
  const yearSections = document.querySelectorAll('.year-section');

  yearTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const year = tab.dataset.year;
      yearTabs.forEach(t => t.classList.remove('active'));
      yearSections.forEach(s => s.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`year-${year}`).classList.add('active');
      // Re-trigger animations for newly visible items
      document.querySelectorAll(`#year-${year} .timeline-item`).forEach(el => {
        el.classList.remove('visible');
        observer.observe(el);
      });
    });
  });

  // ===== TIMELINE EXPAND =====
  document.querySelectorAll('.timeline-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
      const btn = card.querySelector('.timeline-expand');
      if (btn) btn.querySelector('.text').textContent = card.classList.contains('expanded') ? 'Read less' : 'Read more';
    });
  });

  // ===== SMOOTH SCROLL for CTA =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===== PARTICLE EFFECT ON HERO (mouse move) =====
  const hero = document.querySelector('.hero');
  hero?.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    const orbs = document.querySelectorAll('.bg-orbs .orb');
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 0.3;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  // Trigger initial animations with stagger
  document.querySelectorAll('.stat-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(card);
  });
});
