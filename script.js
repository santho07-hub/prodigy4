/* ============================================================
   SANTHOSHINI R — PORTFOLIO JAVASCRIPT
   Uses GSAP + ScrollTrigger for animations
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────
   1. LOADING SCREEN
   Hides loader after page content is ready
───────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  // Wait for the CSS loadBar animation (1.5s) + a small buffer
  setTimeout(() => {
    loader.classList.add('hidden');
    // Kick off hero animations once loader is gone
    animateHero();
  }, 1800);
});

/* ─────────────────────────────────────────
   2. SCROLL PROGRESS BAR
   Updates width % based on scroll position
───────────────────────────────────────── */
const progressBar = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const percent = (scrolled / total) * 100;
  progressBar.style.width = `${percent}%`;
}, { passive: true });

/* ─────────────────────────────────────────
   3. NAVBAR — scroll state + active link
───────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  // Add "scrolled" class for background blur after scroll
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active nav link based on current section in view
  let currentSection = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) currentSection = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar(); // run on init

/* ─────────────────────────────────────────
   4. HAMBURGER / MOBILE MENU
───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ─────────────────────────────────────────
   5. HERO ANIMATIONS (GSAP)
   Reveals hero text elements sequentially
───────────────────────────────────────── */
function animateHero() {
  const tl = gsap.timeline();

  tl.to('.hero-greeting', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out'
  })
  .to('.hero-name', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out'
  }, '-=0.3')
  .to('.hero-role', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out'
  }, '-=0.4')
  .to('.hero-tagline', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out'
  }, '-=0.4')
  .to('.hero-cta', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.3')
  .to('.hero-socials', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'power3.out'
  }, '-=0.3');
}

/* ─────────────────────────────────────────
   6. SCROLL REVEAL ANIMATIONS (GSAP ScrollTrigger)
   Targets all elements with [data-reveal]
───────────────────────────────────────── */
// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Generic section reveal — runs on all [data-reveal] elements
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  revealElements.forEach((el, index) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      delay: (index % 4) * 0.1  // Stagger siblings slightly
    });
  });
}

/* ─────────────────────────────────────────
   7. ANIMATED SKILL BARS
   Fills bars when they scroll into view
───────────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');

  bars.forEach(bar => {
    const targetWidth = bar.getAttribute('data-width') + '%';

    ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(bar, {
          width: targetWidth,
          duration: 1.3,
          ease: 'power2.out',
          delay: 0.2
        });
      }
    });
  });
}

/* ─────────────────────────────────────────
   8. ABOUT STATS COUNTER ANIMATION
   Counts up the stat numbers on scroll
───────────────────────────────────────── */
function animateCounter(el, target) {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: 1.5,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.floor(obj.val) + (el.dataset.suffix || '+');
    }
  });
}

function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => {
    const value = parseInt(el.textContent, 10);
    el.textContent = '0+';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => animateCounter(el, value)
    });
  });
}

/* ─────────────────────────────────────────
   9. PROJECT CARD HOVER GLOW
   Extra JS-powered glow on mouse move
───────────────────────────────────────── */
function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

/* ─────────────────────────────────────────
   10. CONTACT FORM — Simulated Submit
   Shows success message on submit
───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate async send
    setTimeout(() => {
      status.textContent = '✨ Message sent! I\'ll get back to you soon.';
      btn.textContent = 'Message Sent!';
      form.reset();

      // Reset button after delay
      setTimeout(() => {
        btn.textContent = 'Send Message ✨';
        btn.disabled = false;
        setTimeout(() => { status.textContent = ''; }, 4000);
      }, 3000);
    }, 1500);
  });
}

/* ─────────────────────────────────────────
   11. SMOOTH ACTIVE NAV ON CLICK
───────────────────────────────────────── */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ─────────────────────────────────────────
   12. INIT ALL MODULES
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Wait a tiny bit for GSAP plugins to register before running scroll triggers
  requestAnimationFrame(() => {
    initScrollReveal();
    initSkillBars();
    initCounters();
    initProjectCards();
    initContactForm();
  });
});
