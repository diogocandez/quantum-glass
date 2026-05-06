/* ==========================================================================
   Quantum Glass — JavaScript
   ========================================================================== */

(function () {
  'use strict';

  // =========================================================================
  // Smooth Scroll
  // =========================================================================
  function smoothScroll(e, target) {
    e.preventDefault();
    var el = document.querySelector(target);
    if (el) {
      var top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
    document.getElementById('navLinks').classList.remove('active');
    document.getElementById('menuBtn').classList.remove('active');
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Expose to inline onclick handlers
  window.smoothScroll = smoothScroll;
  window.scrollToTop = scrollToTop;

  // =========================================================================
  // Mobile Menu
  // =========================================================================
  function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
    document.getElementById('menuBtn').classList.toggle('active');
  }
  window.toggleMenu = toggleMenu;

  // Close mobile menu when clicking outside
  document.addEventListener('click', function (e) {
    var navLinks = document.getElementById('navLinks');
    var menuBtn = document.getElementById('menuBtn');
    if (
      navLinks.classList.contains('active') &&
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      navLinks.classList.remove('active');
      menuBtn.classList.remove('active');
    }
  });

  // =========================================================================
  // Scroll Effects
  // =========================================================================
  var navbar = document.getElementById('navbar');
  var scrollProgress = document.getElementById('scrollProgress');
  var fabTop = document.getElementById('fabTop');

  window.addEventListener('scroll', function () {
    var scrolled = window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var percent = (scrolled / max) * 100;
    scrollProgress.style.width = percent + '%';

    if (scrolled > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrolled > 600) {
      fabTop.classList.add('visible');
    } else {
      fabTop.classList.remove('visible');
    }
  });

  // =========================================================================
  // Reveal on Scroll
  // =========================================================================
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // =========================================================================
  // Carousels
  // =========================================================================
  var carousels = {
    shower: { idx: 0, total: 12 },
    railing: { idx: 0, total: 9 },
    partition: { idx: 0, total: 2 },
  };

  function getSlidesPerView() {
    var w = window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  function updateCarousel(name) {
    var c = carousels[name];
    var spv = getSlidesPerView();
    var maxIdx = Math.max(0, c.total - spv);
    if (c.idx > maxIdx) c.idx = maxIdx;

    var track = document.getElementById(name + '-track');
    var slides = track.children;
    if (!slides.length) return;

    var slideW = slides[0].getBoundingClientRect().width;
    var gap = 16;
    var offset = c.idx * (slideW + gap);
    track.style.transform = 'translateX(-' + offset + 'px)';

    var prev = document.getElementById(name + '-prev');
    var next = document.getElementById(name + '-next');
    prev.disabled = c.idx === 0;
    next.disabled = c.idx >= maxIdx;

    updateDots(name);
  }

  function moveCarousel(name, dir) {
    var c = carousels[name];
    var spv = getSlidesPerView();
    var maxIdx = Math.max(0, c.total - spv);
    c.idx += dir;
    if (c.idx < 0) c.idx = 0;
    if (c.idx > maxIdx) c.idx = maxIdx;
    updateCarousel(name);
  }
  window.moveCarousel = moveCarousel;

  function updateDots(name) {
    var c = carousels[name];
    var spv = getSlidesPerView();
    var maxIdx = Math.max(0, c.total - spv);
    var dotsEl = document.getElementById(name + '-dots');

    if (maxIdx === 0) {
      dotsEl.innerHTML = '';
      return;
    }

    if (dotsEl.children.length !== maxIdx + 1) {
      dotsEl.innerHTML = '';
      for (var i = 0; i <= maxIdx; i++) {
        var dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.onclick = (function (idx) {
          return function () {
            carousels[name].idx = idx;
            updateCarousel(name);
          };
        })(i);
        dotsEl.appendChild(dot);
      }
    }

    for (var j = 0; j < dotsEl.children.length; j++) {
      if (j === c.idx) {
        dotsEl.children[j].classList.add('active');
      } else {
        dotsEl.children[j].classList.remove('active');
      }
    }
  }

  window.addEventListener('resize', function () {
    Object.keys(carousels).forEach(function (n) {
      updateCarousel(n);
    });
  });

  // Initialize carousels after DOM is fully loaded
  setTimeout(function () {
    Object.keys(carousels).forEach(function (n) {
      updateCarousel(n);
    });
  }, 100);

  // Touch / swipe support
  ['shower', 'railing', 'partition'].forEach(function (name) {
    var track = document.getElementById(name + '-track');
    var startX = 0;
    var isDown = false;
    track.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
      isDown = true;
    });
    track.addEventListener('touchend', function (e) {
      if (!isDown) return;
      isDown = false;
      var endX = e.changedTouches[0].clientX;
      var diff = startX - endX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          moveCarousel(name, 1);
        } else {
          moveCarousel(name, -1);
        }
      }
    });
  });

  // =========================================================================
  // Lightbox
  // =========================================================================
  var lightboxData = { shower: [], railing: [], partition: [] };
  var currentCategory = 'shower';
  var currentIdx = 0;

  function buildLightboxData() {
    ['shower', 'railing', 'partition'].forEach(function (cat) {
      var slides = document.querySelectorAll('#' + cat + '-track .carousel-slide img');
      slides.forEach(function (img) {
        lightboxData[cat].push(img.src);
      });
    });
  }
  buildLightboxData();

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCounter = document.getElementById('lightboxCounter');

  function openLightbox(cat, idx) {
    currentCategory = cat;
    currentIdx = idx;
    lightboxImg.src = lightboxData[cat][idx];
    lightboxCounter.textContent = idx + 1 + ' / ' + lightboxData[cat].length;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(e) {
    if (e && e.target.tagName === 'IMG') return;
    if (e && e.target.closest('.lightbox-nav')) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function navLightbox(e, dir) {
    e.stopPropagation();
    var arr = lightboxData[currentCategory];
    currentIdx = (currentIdx + dir + arr.length) % arr.length;
    lightboxImg.style.opacity = '0';
    setTimeout(function () {
      lightboxImg.src = arr[currentIdx];
      lightboxCounter.textContent = currentIdx + 1 + ' / ' + arr.length;
      lightboxImg.style.opacity = '1';
    }, 150);
  }

  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.navLightbox = navLightbox;

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navLightbox(e, -1);
    if (e.key === 'ArrowRight') navLightbox(e, 1);
  });

  // =========================================================================
  // Phone Number Formatter
  // =========================================================================
  var phoneInput = document.querySelector('input[name="phone"]');
  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      var v = e.target.value.replace(/\D/g, '');
      if (v.length > 10) v = v.slice(0, 10);
      if (v.length >= 6) {
        e.target.value = '(' + v.slice(0, 3) + ') ' + v.slice(3, 6) + '-' + v.slice(6);
      } else if (v.length >= 3) {
        e.target.value = '(' + v.slice(0, 3) + ') ' + v.slice(3);
      } else {
        e.target.value = v;
      }
    });
  }

  // =========================================================================
  // Contact Form
  // =========================================================================
  var form = document.getElementById('quoteForm');
  var submitBtn = document.getElementById('submitBtn');
  var successMsg = document.getElementById('formSuccess');
  var errorMsg = document.getElementById('formError');

  // Live validation - clear error class on input
  form.querySelectorAll('input, textarea').forEach(function (input) {
    input.addEventListener('input', function () {
      input.classList.remove('error');
    });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    // Validate required fields
    var valid = true;
    form.querySelectorAll('[required]').forEach(function (input) {
      if (!input.value.trim()) {
        input.classList.add('error');
        valid = false;
      } else {
        input.classList.remove('error');
      }
    });

    // Email format validation
    var emailInput = form.querySelector('input[name="email"]');
    if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      emailInput.classList.add('error');
      valid = false;
    }

    if (!valid) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span style="display:inline-block;animation:spin 0.8s linear infinite">⟳</span> Sending...';

    // Demo mode (when Formspree isn't configured yet)
    if (form.action.includes('YOUR_FORM_ID')) {
      setTimeout(function () {
        successMsg.style.display = 'flex';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send My Request &rarr;';
      }, 1200);
      return;
    }

    // Production mode - send to Formspree
    try {
      var formData = new FormData(form);
      var response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        form.reset();
        successMsg.style.display = 'flex';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        errorMsg.style.display = 'flex';
      }
    } catch (err) {
      errorMsg.style.display = 'flex';
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send My Request &rarr;';
  });
})();
