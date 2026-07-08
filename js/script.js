// Prime Time Contracting -- shared behavior

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    var openNav = function () {
      mobileNav.classList.add('open');
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    var closeNav = function () {
      mobileNav.classList.remove('open');
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    toggle.addEventListener('click', openNav);
    var closeBtn = mobileNav.querySelector('.mobile-nav-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeNav);
    }
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  // Footer year
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form (front-end only demo)
  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var success = document.getElementById('formSuccess');
      if (success) {
        success.style.display = 'flex';
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  // Lightbox: click any .gallery-photo-grid photo to view it enlarged
  var lightbox = document.querySelector('.lightbox-overlay');
  if (lightbox) {
    var lightboxImg = lightbox.querySelector('img');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var open = function (src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    var close = function () {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };
    document.querySelectorAll('.gallery-photo-grid img').forEach(function (img) {
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.addEventListener('click', function () { open(img.src, img.alt); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img.src, img.alt); }
      });
    });
    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky mobile CTA bar (injected once, styled mobile-only via CSS)
  if (!document.querySelector('.mobile-cta-bar')) {
    var bar = document.createElement('div');
    bar.className = 'mobile-cta-bar';
    bar.innerHTML =
      '<a href="tel:+18595330521" class="btn btn-outline-dark">Call Us</a>' +
      '<a href="contact.html" class="btn btn-primary">Get a Free Quote</a>';
    document.body.appendChild(bar);
    document.body.classList.add('has-cta-bar');
  }

  // Scroll-reveal for cards/stats/sections (progressive enhancement)
  var targets = document.querySelectorAll(
    '.card, .stat, .testimonial-card, .service-detail, .trust-item, .value-item'
  );
  if (targets.length) {
    document.documentElement.classList.add('reveal-on');
    targets.forEach(function (el) { el.classList.add('reveal'); });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) {
            return c.classList && c.classList.contains('reveal');
          });
          el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 45 + 'ms';
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      targets.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  // Count-up animation for stat numbers (skipped under reduced-motion)
  function countUp(el) {
    var m = /^(\d+)(.*)$/.exec(el.textContent.trim());
    if (!m) return;                       // no leading number (e.g. "A+") -> leave as-is
    var target = parseInt(m[1], 10), suffix = m[2], dur = 900, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(p * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var stats = document.querySelectorAll('.stat strong');
  if (stats.length && !reduceMotion && 'IntersectionObserver' in window) {
    var statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        statObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    stats.forEach(function (s) { statObserver.observe(s); });
  }
});
