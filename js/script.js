/* ==========================================================
   ZAARA FIRDAUS — PORTFOLIO JAVASCRIPT
   Clean, Accessible, Modular Interactive Logic
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. THEME TOGGLE (LIGHT / DARK) ── */
  const themeToggle = document.getElementById('themeToggle');
  const htmlRoot = document.documentElement;

  // Initialize theme from localStorage or system preference
  const savedTheme = localStorage.getItem('zf_portfolio_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  htmlRoot.setAttribute('data-theme', currentTheme);
  updateThemeButtonAria(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';

      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('zf_portfolio_theme', newTheme);
      updateThemeButtonAria(newTheme);

      showToast(`Switched to ${newTheme} mode`);
    });
  }

  function updateThemeButtonAria(theme) {
    if (!themeToggle) return;
    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }


  /* ── 2. MOBILE NAVIGATION MENU ── */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    const toggleMenu = (open) => {
      const isOpen = open !== undefined ? open : !navMenu.classList.contains('open');
      navToggle.classList.toggle('open', isOpen);
      navMenu.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen && window.innerWidth <= 768 ? 'hidden' : '';
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close when clicking any nav link or resume button
    navMenu.querySelectorAll('.nav-link, .nav-resume-btn').forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close when clicking outside of navbar
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });

    // Reset overflow on resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }


  /* ── 3. TOAST NOTIFICATION HELPER ── */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');
    if (!toast) return;

    if (toastText) {
      toastText.textContent = message;
    }

    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }


  /* ── 4. EMAIL COPY TRIGGER ── */
  const emailTriggers = document.querySelectorAll('.email-copy-trigger');
  const emailAddress = 'zaaraf027@gmail.com';

  const copyEmail = (e) => {
    if (e) e.preventDefault();

    const onSuccess = () => {
      showToast(`Email copied: ${emailAddress}`);
    };

    const onFallback = () => {
      // Fallback using textarea
      const tempArea = document.createElement('textarea');
      tempArea.value = emailAddress;
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();
      try {
        document.execCommand('copy');
        onSuccess();
      } catch (err) {
        showToast(`Email: ${emailAddress}`);
      }
      document.body.removeChild(tempArea);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).then(onSuccess).catch(onFallback);
    } else {
      onFallback();
    }
  };

  emailTriggers.forEach(btn => {
    btn.addEventListener('click', copyEmail);
  });


  /* ── 5. ACTIVE NAV LINK DETECTION ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || ((currentPath === '' || currentPath === 'index.html') && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });


  /* ── 6. CONTACT FORM SUBMISSION (WEB3FORMS / FORMSPREE) ── */
  const contactForm = document.getElementById('contactForm');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && contactSubmitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
      const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';
      const originalHTML = contactSubmitBtn.innerHTML;

      // Loading state
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 0.9s linear infinite; display: inline-block; vertical-align: middle; margin-right: 6px;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
        Sending...
      `;

      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status-msg';
      }

      // If access key is still the default placeholder, prompt with helpful guidance
      if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
        setTimeout(() => {
          contactSubmitBtn.innerHTML = originalHTML;
          contactSubmitBtn.disabled = false;
          if (formStatus) {
            formStatus.innerHTML = '<strong>Action Required:</strong> Please replace <code>YOUR_ACCESS_KEY_HERE</code> in <code>contact.html</code> with your free key from <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 600;">web3forms.com</a> to receive emails.';
            formStatus.classList.add('error');
          }
          showToast('Configure your Web3Forms access key in contact.html');
        }, 600);
        return;
      }

      try {
        const formData = new FormData(contactForm);
        const actionUrl = contactForm.getAttribute('action') || 'https://api.web3forms.com/submit';

        const response = await fetch(actionUrl, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        const result = await response.json();

        if (response.ok && (result.success || result.ok)) {
          contactSubmitBtn.innerHTML = '✓ Message Sent!';
          showToast('Thank you! Your message has been sent successfully.');
          contactForm.reset();

          if (formStatus) {
            formStatus.textContent = 'Thank you! Your message has been sent. I will get back to you shortly.';
            formStatus.classList.add('success');
          }

          setTimeout(() => {
            contactSubmitBtn.innerHTML = originalHTML;
            contactSubmitBtn.disabled = false;
          }, 3500);
        } else {
          throw new Error(result.message || 'Unable to deliver message right now. Please try again.');
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        contactSubmitBtn.innerHTML = originalHTML;
        contactSubmitBtn.disabled = false;

        const errorMsg = err.message || 'Something went wrong. Please check your connection or email directly.';
        if (formStatus) {
          formStatus.textContent = errorMsg;
          formStatus.classList.add('error');
        }
        showToast(errorMsg);
      }
    });
  }


  /* ── 7. SCROLL-REVEAL INTERSECTION OBSERVER ── */
  const revealTargets = document.querySelectorAll(
    '.project-card, .skill-category-card, .about-block-item, .tech-icon-card, .connect-card, .section-header-row, .section-header-centered, .about-intro-grid'
  );

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    revealTargets.forEach(el => {
      el.classList.add('reveal-on-scroll');

      // Stagger child cards in grids
      const parent = el.parentElement;
      if (parent && (parent.classList.contains('projects-grid') || parent.classList.contains('skills-grid') || parent.classList.contains('about-blocks-row') || parent.classList.contains('about-tech-grid'))) {
        const index = Array.from(parent.children).indexOf(el);
        if (index % 3 === 1) el.classList.add('reveal-delay-1');
        else if (index % 3 === 2) el.classList.add('reveal-delay-2');
        else if (index % 3 === 0 && index !== 0) el.classList.add('reveal-delay-3');
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealTargets.forEach(el => revealObserver.observe(el));
  }

});