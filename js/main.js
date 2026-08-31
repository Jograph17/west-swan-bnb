/* ==========================================================================
   West Swan B&B — Interactions
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Set current year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Sticky header on scroll ---------- */
  const header = document.getElementById('siteHeader');

  function updateHeader() {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  function setMenu(open) {
    navMenu.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('is-open');
    setMenu(!isOpen);
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setMenu(false);
    }
  });

  /* ---------- Active link highlighting ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const scrollSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => scrollSpy.observe(section));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Ensure anything already in view at load becomes visible
  window.addEventListener('load', () => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
      }
    });
  });

  /* ---------- Gallery lightbox ---------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function openLightbox(index) {
    if (index < 0) index = galleryItems.length - 1;
    if (index >= galleryItems.length) index = 0;
    currentIndex = index;

    const item = galleryItems[index];
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector('img').alt;
    lightboxCaption.textContent = item.querySelector('img').alt;

    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => openLightbox(currentIndex - 1));
  lightboxNext.addEventListener('click', () => openLightbox(currentIndex + 1));

  // Close on overlay click (click outside image)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard controls
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });

  /* ---------- Contact form validation & handling ---------- */
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Validate required fields
    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');

    clearErrors();

    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      valid = false;
    }

    const emailValue = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) {
      showError(email, 'Please enter your email');
      valid = false;
    } else if (!emailRegex.test(emailValue)) {
      showError(email, 'Please enter a valid email address');
      valid = false;
    }

    if (!message.value.trim()) {
      showError(message, 'Please tell us a little about your enquiry');
      valid = false;
    }

    if (!valid) return;

    // Build a mailto link so the enquiry opens in the guest's email client.
    // Replace with your real enquiries@ address below.
    const to = 'bookings@westswanbnb.com.au';
    const subject = encodeURIComponent('New enquiry from ' + name.value.trim());
    const body = encodeURIComponent(
      'Name: ' + name.value.trim() + '\n' +
      'Email: ' + email.value.trim() + '\n' +
      'Phone: ' + (contactForm.querySelector('#phone').value.trim() || 'Not provided') + '\n' +
      'Check-in: ' + (contactForm.querySelector('#checkin').value || 'Not specified') + '\n' +
      'Check-out: ' + (contactForm.querySelector('#checkout').value || 'Not specified') + '\n\n' +
      'Message:\n' + message.value.trim()
    );

    // Show a friendly success state
    showSuccess();

    // Open the mail client as a graceful fallback (user can copy the draft)
    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
  });

  function showError(input, text) {
    input.classList.add('is-invalid');
    const errorEl = document.querySelector('[data-error-for="' + input.id + '"]');
    if (errorEl) errorEl.textContent = text;
  }

  function clearErrors() {
    contactForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    contactForm.querySelectorAll('.form__error').forEach((el) => (el.textContent = ''));
  }

  // Clear individual error as the user types
  contactForm.querySelectorAll('.form__input').forEach((input) => {
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      const errorEl = document.querySelector('[data-error-for="' + input.id + '"]');
      if (errorEl) errorEl.textContent = '';
    });
  });

  function showSuccess() {
    const fieldset = contactForm.querySelectorAll('.form__field');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const note = contactForm.querySelector('.form__note');

    fieldset.forEach((f) => (f.style.display = 'none'));
    submitBtn.style.display = 'none';
    note.style.display = 'none';

    // Create or reuse success element
    let success = contactForm.querySelector('.form__success');
    if (!success) {
      success = document.createElement('div');
      success.className = 'form__success';
      success.innerHTML =
        '<div class="form__success-icon">✅</div>' +
        '<h3 style="font-family:var(--font-serif);font-size:1.4rem;margin-bottom:.5rem;">Thank you!</h3>' +
        '<p style="color:var(--color-ink-soft)">Your enquiry has been prepared. ' +
        'You can also call us anytime on <a href="tel:0490060349" style="color:var(--color-gold);font-weight:600">0490 060 349</a>.</p>' +
        '<p style="margin-top:1rem"><a href="#" class="btn btn--accent" style="text-decoration:none" id="resetForm">Send another</a></p>';
      contactForm.appendChild(success);
      success.querySelector('#resetForm').addEventListener('click', (ev) => {
        ev.preventDefault();
        contactForm.reset();
        fieldset.forEach((f) => (f.style.display = ''));
        submitBtn.style.display = '';
        note.style.display = '';
        success.style.display = 'none';
      });
    }
    success.classList.add('is-shown');
  }
})();
