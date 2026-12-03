// Personal Portfolio - Animations (Phase 3)
// Home page only. Linked from index.html.

(function () {
  'use strict';

  console.log('[animations.js] loaded');

  // NOTE: prefers-reduced-motion intentionally ignored — animations always run.
  // This overrides a browser accessibility setting. Use with caution.

  function initHomeAnimations() {
    console.log('[animations.js] initHomeAnimations');

    if (!document.querySelector('.page[data-name="01 / Home"]')) {
      console.log('[animations.js] not home page, skipping');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Terminal cursor blink
    const cursor = document.querySelector('.terminal-cursor');
    if (cursor) {
      gsap.to(cursor, {
        opacity: 0,
        duration: 0.53,
        repeat: -1,
        yoyo: true,
        ease: 'none'
      });
    }

    // Terminal typing
    const terminalLines = [
      { selector: '.whoami', text: '> whoami', delay: 0 },
      { selector: '.handle', text: 'MUN_PIN_PIN', delay: 1200 },
      { selector: '.code-const', text: 'const developer = {', delay: 2000 },
      { selector: '.code-handle', text: '  handle:  "mpp0719",', delay: 2600 },
      { selector: '.code-focus', text: '  focus:   "Software Development",', delay: 3200 },
      { selector: '.code-campus', text: '  campus:  "UTeM",', delay: 3800 },
      { selector: '.code-mindset', text: '  mindset: "Always learning"', delay: 4400 },
      { selector: '.code-close', text: '};', delay: 5000 }
    ];

    terminalLines.forEach(function ({ selector, text, delay }) {
      var el = document.querySelector(selector);
      if (!el) return;
      el.style.opacity = 0;
      el.textContent = '';
      setTimeout(function () {
        el.style.opacity = 1;
        typewriter(el, text, 30);
      }, delay);
    });

    function typewriter(element, text, speed) {
      var i = 0;
      element.textContent = '';
      element.style.opacity = 1;
      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      }
      type();
    }

    // Hero headings staggered fade-up
    gsap.from('.heading-1, .heading-2', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power1.out',
      delay: 2.5
    });

    // Bio text fade-up on scroll
    gsap.from('.bio p', {
      opacity: 0,
      y: 20,
      duration: 0.35,
      stagger: 0.08,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: '.bio',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });

    // Stat cards staggered scale-in on scroll
    gsap.from('.stat-card', {
      opacity: 0,
      scale: 0.9,
      y: 24,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.stat-card',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Nav items fade-in
    gsap.from('.nav-item', {
      opacity: 0,
      y: -10,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power1.out',
      delay: 0.2
    });

    // Kicker
    gsap.from('.kicker', {
      opacity: 0,
      x: -20,
      duration: 0.5,
      ease: 'power1.out',
      delay: 0.3
    });

    // Buttons
    gsap.from('.btn-explore, .btn-about', {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power1.out',
      delay: 1.0
    });

    // Terminal card
    gsap.from('.terminal-card', {
      opacity: 0,
      x: 50,
      duration: 0.6,
      ease: 'power2.out',
      delay: 1.2
    });

    // Lang / fw labels + values
    gsap.from('.lang-label, .fw-label, .lang-value, .fw-value', {
      opacity: 0,
      x: -20,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power1.out',
      delay: 1.5
    });
  }

  // DOM is already ready since this script sits at the bottom of <body>
  initHomeAnimations();
})();
