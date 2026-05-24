/* BuildCore Nigeria v2 — main.js */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL SHADOW ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── HAMBURGER / MOBILE OVERLAY ── */
  const hamburger   = document.getElementById('hamburger');
  const overlay     = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');

  function openMenu() {
    hamburger.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    hamburger.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger)   hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  if (overlay) {
    overlay.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id     = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 0;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMenu();
    });
  });

  /* ── HERO CARDS — DRAG SCROLL (desktop) ── */
  const heroCards = document.getElementById('hero-cards');
  if (heroCards) {
    let isDown   = false;
    let startX;
    let scrollLeft;

    heroCards.addEventListener('mousedown', e => {
      isDown = true;
      heroCards.classList.add('dragging');
      startX     = e.pageX - heroCards.offsetLeft;
      scrollLeft = heroCards.scrollLeft;
    });
    heroCards.addEventListener('mouseleave', () => {
      isDown = false;
      heroCards.classList.remove('dragging');
    });
    heroCards.addEventListener('mouseup', () => {
      isDown = false;
      heroCards.classList.remove('dragging');
    });
    heroCards.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x    = e.pageX - heroCards.offsetLeft;
      const walk = (x - startX) * 1.5;
      heroCards.scrollLeft = scrollLeft - walk;
    });
  }

  /* ── SLIDE COUNTER — updates on card click ── */
  const slideCounter  = document.getElementById('slide-counter');
  const heroCardEls   = document.querySelectorAll('.hero-card');
  const totalCards    = heroCardEls.length;

  heroCardEls.forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.dataset.index, 10);
      if (slideCounter && !isNaN(idx)) {
        const padded    = String(idx).padStart(2, '0');
        const totalPad  = String(totalCards).padStart(2, '0');
        slideCounter.textContent = `${padded}/${totalPad}`;
      }
    });
  });

  /* ── PLAY BUTTON / VIDEO MODAL ── */
  const videoModal = document.getElementById('video-modal');
  const videoClose = document.getElementById('video-close');

  function openModal() {
    if (!videoModal) return;
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!videoModal) return;
    videoModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal();
    });
  });
  if (videoClose) videoClose.addEventListener('click', closeModal);
  if (videoModal) {
    videoModal.addEventListener('click', e => {
      if (e.target === videoModal) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseFloat(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay * 1000);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    /* Stagger cards in grids */
    const parent = el.parentElement;
    if (parent && (
      parent.classList.contains('services-grid') ||
      parent.classList.contains('testimonials-grid')
    )) {
      const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
      const idx = siblings.indexOf(el);
      if (idx > 0) el.dataset.delay = (idx * 0.1).toFixed(2);
    }
    revealObserver.observe(el);
  });

  /* ── PROCESS STEPS — stagger from bottom ── */
  const processStepEls = document.querySelectorAll('.process-step');
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const idx = Array.from(processStepEls).indexOf(el);
      setTimeout(() => el.classList.add('revealed'), idx * 150);
      processObserver.unobserve(el);
    });
  }, { threshold: 0.15 });
  processStepEls.forEach(el => processObserver.observe(el));

  /* ── SCROLL TO TOP ── */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── FORM VALIDATION (if contact form present) ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#EF4444';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });
      if (valid) {
        const btn      = form.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = 'Message Sent!';
        btn.disabled    = true;
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled    = false;
          form.reset();
        }, 3000);
      }
    });
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => { field.style.borderColor = ''; });
    });
  }

})();
