/* ══════════════════════════
   Copyright year
   ══════════════════════════ */
var yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

/* ══════════════════════════
   Navbar scroll state
   ══════════════════════════ */
var nav     = document.getElementById('nav');
var backTop = document.getElementById('backTop');

window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 24);
  backTop.classList.toggle('show', window.scrollY > 500);
  highlightNav();
}, { passive: true });

/* ══════════════════════════
   Mobile burger
   ══════════════════════════ */
var burger   = document.getElementById('burger');
var navLinks = document.getElementById('navLinks');

burger.addEventListener('click', function () {
  var open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ══════════════════════════
   Active nav link
   ══════════════════════════ */
var sections = document.querySelectorAll('section[id]');
var navItems = document.querySelectorAll('.nl');

function highlightNav() {
  var current = '';
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 110) current = sec.id;
  });
  navItems.forEach(function (a) {
    a.classList.toggle('active', a.dataset.s === current);
  });
}

/* ══════════════════════════
   Scroll reveal
   ══════════════════════════ */
var revealEls = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var delay = parseInt(entry.target.dataset.delay || '0', 10);
      setTimeout(function () {
        entry.target.classList.add('visible');
      }, delay);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  /* Fallback for very old browsers */
  revealEls.forEach(function (el) { el.classList.add('visible'); });
}

/* ══════════════════════════
   Back to top
   ══════════════════════════ */
backTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════
   Portrait placeholder
   ══════════════════════════ */
var pImg = document.getElementById('portraitImg');
var pFb  = document.getElementById('portraitFb');

if (pImg && pFb) {
  if (pImg.complete && pImg.naturalWidth > 0) {
    pFb.style.display = 'none';
  } else {
    pImg.addEventListener('load', function () {
      pFb.style.display = 'none';
    });
  }
}

/* ══════════════════════════
   Contact form (Formspree)
   ══════════════════════════ */
var form      = document.getElementById('contactForm');
var statusDiv = document.getElementById('formStatus');
var submitBtn = document.getElementById('submitBtn');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if ((form.action || '').indexOf('YOUR_FORM_ID') !== -1) {
      statusDiv.className   = 'form__status err';
      statusDiv.textContent = '⚠ Form not configured. Replace YOUR_FORM_ID in the form action attribute.';
      return;
    }

    submitBtn.disabled    = true;
    submitBtn.textContent = 'Sending…';

    fetch(form.action, {
      method:  'POST',
      body:    new FormData(form),
      headers: { Accept: 'application/json' }
    })
    .then(function (res) {
      if (res.ok) {
        statusDiv.className   = 'form__status ok';
        statusDiv.textContent = '✓ Message sent — I\'ll be in touch soon!';
        form.reset();
      } else {
        return res.json().catch(function () { return {}; }).then(function (j) {
          statusDiv.className   = 'form__status err';
          statusDiv.textContent = j.error || '✗ Something went wrong. Please email me directly.';
        });
      }
    })
    .catch(function () {
      statusDiv.className   = 'form__status err';
      statusDiv.textContent = '✗ Network error. Please email me directly.';
    })
    .finally(function () {
      submitBtn.disabled    = false;
      submitBtn.textContent = '✉ Send Message';
    });
  });
}
