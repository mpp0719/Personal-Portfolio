// Personal Portfolio - Animations (Phase 3)
// Home page only. Linked from index.html.

(function () {
  'use strict';

  console.log('[animations.js] loaded');

  // NOTE: prefers-reduced-motion intentionally ignored — animations always run.

  function initHomeAnimations() {
    console.log('[animations.js] initHomeAnimations');

    if (!document.querySelector('.page[data-name="01 / Home"]')) {
      console.log('[animations.js] not home page, skipping');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ------------------------------------------------- Page entrance
    gsap.from('.page', {
      opacity: 0,
      y: 14,
      scale: 0.995,
      duration: 0.26,
      ease: 'power2.out'
    });

    // ------------------------------------------------- Terminal cursor blink
    const cursor = document.querySelector('.terminal-cursor');
    if (cursor) {
      gsap.to(cursor, {
        opacity: 0,
        duration: 0.34,
        repeat: -1,
        yoyo: true,
        ease: 'none'
      });
    }

    // ------------------------------------------------- Terminal typing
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

    // ------------------------------------------------- Hero headings staggered fade-up + glitch class
    gsap.from('.heading-1, .heading-2', {
      opacity: 0,
      y: 20,
      duration: 0.34,
      stagger: 0.08,
      ease: 'power2.out',
      delay: 2.2,
      onComplete: function () {
        document.querySelectorAll('.heading-1, .heading-2').forEach(function (el) {
          el.classList.add('glitch-hover');
        });
      }
    });

    // Neon sweep across headings after they land
    gsap.to('.heading-1, .heading-2', {
      duration: 1.0,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      filter: 'drop-shadow(0 0 6px rgba(86,241,230,0.35)) drop-shadow(0 0 6px rgba(234,118,210,0.25))',
      delay: 2.6
    });

    // ------------------------------------------------- Bio text fade-up on scroll
    gsap.from('.bio p', {
      opacity: 0,
      y: 20,
      duration: 0.26,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.bio',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      }
    });

    // ------------------------------------------------- Stat cards staggered scale-in on scroll + neon hover
    gsap.from('.stat-card', {
      opacity: 0,
      scale: 0.9,
      y: 24,
      duration: 0.34,
      stagger: 0.07,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.stat-card',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    document.querySelectorAll('.stat-card').forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        gsap.to(card, {
          borderColor: '#56f1e6',
          boxShadow: '0 0 20px rgba(86,241,230,0.55)',
          y: -4,
          duration: 0.15,
          ease: 'power2.out'
        });
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card, {
          borderColor: '#26313f',
          boxShadow: 'none',
          y: 0,
          duration: 0.15,
          ease: 'power2.out'
        });
      });
    });

    // ------------------------------------------------- Nav items fade-in
    gsap.from('.nav-item', {
      opacity: 0,
      y: -10,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.out',
      delay: 0.12
    });

    // ------------------------------------------------- Kicker
    gsap.from('.kicker', {
      opacity: 0,
      x: -20,
      duration: 0.34,
      ease: 'power2.out',
      delay: 0.22
    });

    // ------------------------------------------------- Buttons fade-in + neon pulse on primary
    gsap.from('.btn-explore, .btn-about', {
      opacity: 0,
      y: 20,
      duration: 0.34,
      stagger: 0.08,
      ease: 'power2.out',
      delay: 0.8
    });

    gsap.to('.btn-explore', {
      boxShadow: '0 0 22px rgba(86,241,230,0.8), 0 0 4px rgba(234,118,210,0.4)',
      duration: 0.9,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.2
    });

    // ------------------------------------------------- Terminal card
    gsap.from('.terminal-card', {
      opacity: 0,
      x: 50,
      duration: 0.44,
      ease: 'power2.out',
      delay: 1.0
    });

    // ------------------------------------------------- Lang / fw labels + values
    gsap.from('.lang-label, .fw-label, .lang-value, .fw-value', {
      opacity: 0,
      x: -20,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.out',
      delay: 1.25
    });
  }

  // DOM is already ready since this script sits at the bottom of <body>
  initHomeAnimations();
})();
