/* ============================================================
   main.js — Aminata Koné
   Navbar · Mobile menu · Scroll reveal · Modales · Formulaire
============================================================ */

(function () {
  'use strict';

  /* ── Elements ─────────────────────────────────────────── */
  const navbar       = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu   = document.getElementById('mobileMenu');
  const navLinks     = document.querySelectorAll('.navbar__link');
  const sections     = document.querySelectorAll('section[id]');
  const mobileLinks  = document.querySelectorAll('.mobile-menu__link');
  const contactForm  = document.getElementById('contactForm');

  /* ── Navbar scroll state ──────────────────────────────── */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();
  }

  /* ── Active nav link ──────────────────────────────────── */
  function updateActiveLink() {
    let current = '';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 140) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  /* ── Mobile menu toggle ───────────────────────────────── */
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburgerBtn.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  /* ── Smooth scroll ────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Scroll reveal (IntersectionObserver) ─────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ── Modal system ─────────────────────────────────────── */
  window.openModal = function (bookId) {
    const modal = document.getElementById('modal-' + bookId);
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Focus the close button for accessibility
    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
  };

  window.closeModal = function (bookId) {
    const modal = document.getElementById('modal-' + bookId);
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach((modal) => {
        const id = modal.id.replace('modal-', '');
        window.closeModal(id);
      });
    }
  });

  /* ── Contact form validation & submission ─────────────── */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (validateForm()) {
        simulateSend();
      }
    });

    // Real-time validation on blur
    contactForm.querySelectorAll('[required]').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });
  }

  function validateField(field) {
    const errEl = document.getElementById('err' + capitalize(field.name));
    let msg = '';

    if (field.type === 'checkbox') {
      if (!field.checked) msg = 'Veuillez accepter le consentement.';
    } else if (!field.value.trim()) {
      msg = 'Ce champ est requis.';
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      msg = 'Adresse e-mail invalide.';
    }

    field.classList.toggle('error', !!msg);
    if (errEl) errEl.textContent = msg;
    return !msg;
  }

  function validateForm() {
    let valid = true;
    contactForm.querySelectorAll('[required]').forEach((field) => {
      if (!validateField(field)) valid = false;
    });
    return valid;
  }

  function simulateSend() {
    const btn = document.getElementById('formSubmitBtn');
    const successEl = document.getElementById('formSuccess');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Envoi en cours…';

    setTimeout(() => {
      contactForm.reset();
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Envoyer le message';
      successEl.hidden = false;
      successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => { successEl.hidden = true; }, 6000);
    }, 1500);
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /* ── Init ─────────────────────────────────────────────── */
  window.addEventListener('scroll', onScroll, { passive: true });
  hamburgerBtn.addEventListener('click', toggleMobileMenu);
  onScroll();
})();
