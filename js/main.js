// Personal Portfolio - JavaScript
// Phase 2: All clickable interactions, page linking, URL linking, form handling

(function() {
  'use strict';

  // Reset scroll on every load to prevent cumulative scroll position issues
  window.scrollTo(0, 0);
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  // ==========================================================================
  // Navigation - Page linking + cyberpunk page exit
  // ==========================================================================

  const navLinks = {
    'Home': 'index.html',
    'About': 'about.html',
    'Education': 'education.html',
    'Projects': 'projects.html',
    'Qualities': 'qualities.html',
    'Personal': 'personal.html',
    'Contact': 'contact.html'
  };

  // Exit-then-navigate: play page-exit on .page, then change location.
  // GSAP only exists on index.html; other pages fall back to instant nav.
  function navigateTo(href) {
    const page = document.querySelector('.page');
    if (typeof gsap !== 'undefined' && page) {
      gsap.to(page, {
        opacity: 0,
        y: 10,
        scale: 0.97,
        duration: 0.16,
        ease: 'power2.in',
        onComplete: function () {
          window.location.href = href;
        }
      });
    } else {
      window.location.href = href;
    }
  }

  function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', function(e) {
        e.preventDefault();
        const label = this.querySelector('.nav-label')?.textContent?.trim();
        if (label && navLinks[label]) {
          navigateTo(navLinks[label]);
        }
      });

      // Keyboard accessibility
      item.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });

      // Cursor style
      item.style.cursor = 'pointer';
    });

    // GH link in nav
    document.querySelectorAll('.gh').forEach(el => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        window.open('https://github.com/mpp0719', '_blank', 'noopener,noreferrer');
      });
    });

    // Footer "Next page" / "Back to home" links
    document.querySelectorAll('.footer-next, .footer-back').forEach(el => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function(e) {
        e.preventDefault();
        const text = this.textContent.trim();
        if (text.includes('Next page')) {
          // Determine current page and go to next
          const pages = ['index.html', 'about.html', 'education.html', 'projects.html', 'qualities.html', 'personal.html', 'contact.html'];
          const current = window.location.pathname.split('/').pop() || 'index.html';
          const idx = pages.indexOf(current);
          if (idx >= 0 && idx < pages.length - 1) {
            navigateTo(pages[idx + 1]);
          }
        } else if (text.includes('Back to home')) {
          navigateTo('index.html');
        }
      });
    });
  }

  // ==========================================================================
  // External URL links
  // ==========================================================================

  function initExternalLinks() {
    // Personal page links
    const externalLinks = [
      // YouTube Music
      { selector: '.listen-link', url: 'https://music.youtube.com/playlist?list=PLU0cCc8O9erRHjKv4gwqp_E0wq8CpM_U7&si=Gw9yandL5WjylimU&drli=1' },
      // LinkedIn
      { selector: '.view-link', url: 'https://www.linkedin.com/in/mun-pin-pin-4ab1b3361/' },
      // Instagram
      { selector: '.visit-link', url: 'https://www.instagram.com/mpp_0719?bqrl=MWc2NDdlYnRiemMwZw==' },
      // GitHub (personal page)
      { selector: '.card-gh .visit-link', url: 'https://github.com/mpp0719' },
    ];

    externalLinks.forEach(({ selector, url }) => {
      document.querySelectorAll(selector).forEach(el => {
        el.addEventListener('click', function(e) {
          e.preventDefault();
          window.open(url, '_blank', 'noopener,noreferrer');
        });
        el.style.cursor = 'pointer';
      });
    });

    // Home page buttons
    const btnExplore = document.querySelector('.btn-explore');
    if (btnExplore) {
      btnExplore.addEventListener('click', () => {
        navigateTo('projects.html');
      });
    }
    const btnAbout = document.querySelector('.btn-about');
    if (btnAbout) {
      btnAbout.addEventListener('click', () => {
        navigateTo('about.html');
      });
    }

    // Project repository links (projects.html) — handled natively via <a href> in HTML

    // Contact page external links
    document.querySelectorAll('.contact-card .icon-phone, .contact-card .icon-mail, .contact-card .icon-instagram').forEach(el => {
      el.style.cursor = 'pointer';
    });

    // Phone card - copy number to clipboard, fallback to phone app
    const phoneCard = document.querySelector('.contact-card.phone');
    if (phoneCard) {
      phoneCard.addEventListener('click', async () => {
        const number = '+60132723806';
        try {
          await navigator.clipboard.writeText(number);
        } catch (err) {
          window.location.href = `tel:${number}`;
        }
      });
    }

    // Email card - could open mailto
    const emailCard = document.querySelector('.contact-card.email');
    if (emailCard) {
      emailCard.style.cursor = 'pointer';
      emailCard.addEventListener('click', () => {
        window.location.href = 'mailto:0719mpp@gmail.com';
      });
    }

    // Instagram card
    const igCard = document.querySelector('.contact-card.instagram');
    if (igCard) {
      igCard.style.cursor = 'pointer';
      igCard.addEventListener('click', () => {
        window.open('https://www.instagram.com/mpp_0719?bqrl=MWc2NDdlYnRiemMwZw==', '_blank', 'noopener,noreferrer');
      });
    }
  }

  // ==========================================================================
  // Contact Form Handling
  // ==========================================================================

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn?.querySelector('.btn-text');

    // Form border glow pulse on every keystroke
    const formFields = form.querySelectorAll('input, select, textarea');
    formFields.forEach(function (field) {
      field.addEventListener('input', function () {
        gsap.to(form, {
          borderColor: '#56f1e6',
          boxShadow: '0 0 14px rgba(86, 241, 230, 0.6), 0 0 0 rgba(0,0,0,0)',
          duration: 0.1,
          ease: 'power2.out',
          onComplete: function () {
            gsap.to(form, {
              borderColor: '#26313f',
              boxShadow: 'none',
              duration: 0.3,
              ease: 'power2.inOut'
            });
          }
        });
      });
    });

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const data = {
        sender_name: formData.get('sender_name'),
        sender_email: formData.get('sender_email'),
        inquiry_type: formData.get('inquiry_type'),
        message: formData.get('message')
      };

      // Basic validation
      if (!data.sender_name || !data.sender_email || !data.message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(data.sender_email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
      }

      // Build Formspree payload → sends to 0719mpp@gmail.com
      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeakqjjd';

      // UI feedback
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'SENDING…';
      submitBtn.style.color = '#ea76e2';

      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (res.ok) {
            if (btnText) btnText.textContent = 'SENT';
            form.reset();
            setTimeout(function () {
              submitBtn.disabled = false;
              if (btnText) btnText.textContent = 'SUBMIT';
              submitBtn.style.color = '#56f1e6';
            }, 1500);
          } else {
            throw new Error('Formspree rejected');
          }
        })
        .catch(function (err) {
          if (btnText) btnText.textContent = 'FAILED';
          submitBtn.style.color = '#ff383c';
          setTimeout(function () {
            submitBtn.disabled = false;
            if (btnText) btnText.textContent = 'SUBMIT';
            submitBtn.style.color = '#56f1e6';
          }, 1500);
        });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function simulateEmailSend(data) {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submitted:', data);
        // In production, replace with actual API call:
        // fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
        resolve();
      }, 1500);
    });
  }

  function showFormMessage(message, type) {
    // Remove existing message
    const existing = document.querySelector('.form-message');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = `form-message form-message-${type}`;
    msg.textContent = message;
    msg.style.cssText = `
      position: absolute;
      left: 22px;
      top: 480px;
      width: 322px;
      padding: 8px 12px;
      font-family: "IBM Plex Mono", monospace;
      font-size: 11px;
      line-height: 16px;
      color: ${type === 'success' ? '#56f1e6' : '#ff383c'};
      background: #102127;
      border: 1px solid ${type === 'success' ? '#56f1e6' : '#ff383c'};
      border-radius: 4px;
      text-align: center;
    `;

    const form = document.querySelector('.contact-form');
    if (form) form.appendChild(msg);

    setTimeout(() => msg.remove(), 5000);
  }

  // ==========================================================================
  // Button hover/tap feedback
  // ==========================================================================

  function initButtonFeedback() {
    // Form submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('mouseenter', () => {
        submitBtn.style.background = '#1a2a35';
      });
      submitBtn.addEventListener('mouseleave', () => {
        submitBtn.style.background = '#102127';
      });
    }

    // Listen link on personal page
    const listenLink = document.querySelector('.listen-link');
    if (listenLink) {
      listenLink.addEventListener('mouseenter', () => {
        listenLink.style.background = '#45d4ca';
      });
      listenLink.addEventListener('mouseleave', () => {
        listenLink.style.background = '#56f1e6';
      });
    }

    // View links
    document.querySelectorAll('.view-link, .visit-link').forEach(el => {
      el.addEventListener('mouseenter', () => {
        el.style.opacity = '0.8';
      });
      el.addEventListener('mouseleave', () => {
        el.style.opacity = '1';
      });
    });
  }

  // ==========================================================================
  // Smooth scroll for anchor links (if any)
  // ==========================================================================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ==========================================================================
  // Initialize all
  // ==========================================================================

  document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initExternalLinks();
    initContactForm();
    initButtonFeedback();
    initSmoothScroll();
  });

})();
