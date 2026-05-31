/* ============================================================
   main.js — Shared JS: animations, scroll reveal, utilities
   Runs on every page. Loaded at bottom of <body>.
   ============================================================ */

/* ============================================================
   SCROLL-REVEAL ANIMATION
   Any element with class "anim" or "anim-up" fades in when
   it enters the viewport.
   ============================================================ */
function initScrollReveal() {
  const targets = document.querySelectorAll('.anim, .anim-up');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);   // fire once
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}

/* ============================================================
   ACTIVE NAV LINK HIGHLIGHT
   Marks the correct sidebar link as active based on
   the current page URL.
   ============================================================ */
function setActiveNavLink() {
  const path = window.location.pathname;
  document.querySelectorAll('.sidebar-nav a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (path === '/' || path === '/index.html') && href === '/';
    const isMatch = href !== '/' && path.startsWith(href);
    link.classList.toggle('active', isHome || isMatch);
  });
}

/* ============================================================
   SMOOTH SCROLL for anchor links (#section)
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ============================================================
   EXTERNAL LINKS — open in new tab
   Any link pointing outside your site opens in a new tab.
   ============================================================ */
function initExternalLinks() {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
      if (!href.includes(window.location.hostname)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    }
  });
}

/* ============================================================
   CONTACT FORM — basic validation + mailto fallback
   The form on contact.html uses this.
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = form.querySelector('[name="name"]')?.value.trim();
    const email   = form.querySelector('[name="email"]')?.value.trim();
    const subject = form.querySelector('[name="subject"]')?.value.trim();
    const message = form.querySelector('[name="message"]')?.value.trim();

    const msgEl = document.getElementById('form-message');

    if (!name || !email || !message) {
      showFormMessage(msgEl, 'error', 'Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMessage(msgEl, 'error', 'Please enter a valid email address.');
      return;
    }

    // Construct a mailto link as a simple no-backend fallback
    // ✏️ Replace with your actual email address
    const mailto = `mailto:aakansha.maurya@email.com?subject=${encodeURIComponent(subject || 'Portfolio Enquiry — ' + name)}&body=${encodeURIComponent('From: ' + name + ' <' + email + '>\n\n' + message)}`;
    window.location.href = mailto;

    showFormMessage(msgEl, 'success', 'Opening your email client… If nothing happens, email me directly at the address above.');
  });
}

function showFormMessage(el, type, text) {
  if (!el) return;
  el.textContent = text;
  el.className = `form-message ${type}`;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 6000);
}

/* ============================================================
   INIT — runs when DOM is ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  setActiveNavLink();
  initSmoothScroll();
  initExternalLinks();
  initContactForm();
});
