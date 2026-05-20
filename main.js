/* ============================================================
   TANZINA TASMIN — ACADEMIC PORTFOLIO
   main.js | Interactions, Animations, Typing Effect
   ============================================================ */

/* ── 1. THEME TOGGLE (Dark / Light) ──────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'ph-bold ph-moon' : 'ph-bold ph-sun';
}


/* ── 2. NAVIGATION: Scroll Shrink + Mobile Hamburger ──────── */
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 500);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function setActiveLink() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');
    const navLink       = document.querySelector(`.nav__links a[href="#${sectionId}"]`);
    if (navLink) {
      navLink.style.color = (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight)
        ? 'var(--gold)' : '';
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });


/* ── 3. TYPING ANIMATION ──────────────────────────────────── */
const typedEl   = document.getElementById('typedText');
const phrases   = [
  'TESOL Educator',
  'ELT Practitioner',
  'Teacher Trainer',
  'Curriculum Developer',
  'Applied Linguist',
  'Educational Researcher',
  'Aspiring PhD Scholar',
];

let phraseIdx  = 0;
let charIdx    = 0;
let isDeleting = false;
let typingSpeed = 90;

function type() {
  const phrase   = phrases[phraseIdx];
  const displayed = phrase.substring(0, charIdx);
  typedEl.textContent = displayed;

  if (!isDeleting && charIdx < phrase.length) {
    charIdx++;
    setTimeout(type, typingSpeed);
  } else if (isDeleting && charIdx > 0) {
    charIdx--;
    setTimeout(type, typingSpeed / 2);
  } else if (!isDeleting && charIdx === phrase.length) {
    isDeleting = true;
    setTimeout(type, 1800); // pause at end
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    setTimeout(type, 400);
  }
}

// Start typing after a short delay
setTimeout(type, 800);


/* ── 4. SCROLL REVEAL ─────────────────────────────────────── */
const revealEls = document.querySelectorAll(
  '.research-card, .workshop-card, .timeline__item, .pub-card, .repo-card, .skill-group, .cert-card, .about__text, .about__sidebar, .contact__text, .contact__card'
);

// Add reveal class
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`; // stagger siblings
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));


/* ── 5. TABS: Projects Section ────────────────────────────── */
const tabBtns     = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-tab');

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById(targetId);
    if (target) target.classList.add('active');
  });
});


/* ── 6. BACK TO TOP ───────────────────────────────────────── */
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ── 7. FOOTER: Current Year ──────────────────────────────── */
document.getElementById('currentYear').textContent = new Date().getFullYear();


/* ── 8. SMOOTH ANCHOR OFFSET (for fixed nav) ──────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId  = this.getAttribute('href').slice(1);
    const targetEl  = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const offset = 80; // nav height
    const top    = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── 9. HERO ENTRANCE ANIMATION ───────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  const heroItems = document.querySelectorAll(
    '.hero__pre-title, .hero__name, .hero__typed-wrap, .hero__desc, .hero__cta, .hero__socials'
  );
  heroItems.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.12 + 0.2}s, transform 0.6s ease ${i * 0.12 + 0.2}s`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });

  // Hero card entrance
  const heroCard = document.querySelector('.hero__card');
  if (heroCard) {
    heroCard.style.opacity = '0';
    heroCard.style.transform = 'translateY(24px)';
    heroCard.style.transition = 'opacity 0.7s ease 0.6s, transform 0.7s ease 0.6s';
    requestAnimationFrame(() => {
      heroCard.style.opacity = '1';
      heroCard.style.transform = 'translateY(0)';
    });
  }
});


/* ── 10. STAT COUNTER ANIMATION ───────────────────────────── */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = current + suffix;
    if (current === target) clearInterval(timer);
  }, 50);
}

// Trigger counters when hero stats enter viewport
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const raw    = el.textContent;
        const num    = parseInt(raw);
        const suffix = raw.replace(/\d+/, '');
        animateCounter(el, num, suffix);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero__stats');
if (statsSection) statsObserver.observe(statsSection);
