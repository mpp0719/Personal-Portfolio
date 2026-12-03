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

    // ------------------------------------------------- Type-loop — name: type-loop
    // Types a code block line by line, holds, backspaces, types next block, repeats.
    // Cursor follows the text like a real terminal. All durations < 0.45s.
    const cursor = document.querySelector('.terminal-cursor');
    const whoami = document.querySelector('.whoami');
    const handle = document.querySelector('.handle');

    const DEV_BLOCK = [
      { selector: '.code-const',  text: 'const developer = {' },
      { selector: '.code-handle', text: '  handle:  "mpp0719",' },
      { selector: '.code-focus',  text: '  focus:   "Software Development",' },
      { selector: '.code-campus', text: '  campus:  "UTeM",' },
      { selector: '.code-mindset',text: '  mindset: "Always learning"' },
      { selector: '.code-close',  text: '};' },
    ];

      const HUMAN_BLOCK = [
          { selector: '.code-human',  text: 'const human = {' },
          { selector: '.code-ram',    text: '    routine:         "Overslept",' },
          { selector: '.code-cpu',    text: '    happiness:         "Unhappy", //Forgot to eat' },
          { selector: '.code-playlist',text: '    playlist:   "Same playlist on loop",' },
          { selector: '.code-hobby',  text: '    hobby:    "Fixing errors",' },
          { selector: '.code-vibe',   text: '    vibe:        "Chaos but chilling"' },
          { selector: '.code-close2', text: '};' },
      ];

    const TYPE_SPEED = 12;      // ms per char — each full block < 3s
    const BS_SPEED  = 8;        // ms per char — snappy backspace
    const HOLD_DEV  = 2000;     // wait after developer typed, before backspace
    const HOLD_HUMAN= 2000;     // wait after human typed, before backspace
    const GAP       = 1000;     // wait between backspace and next type
    const LINE_GAP  = 40;       // ms gap between lines

    function moveCursorTo(el) {
      if (!cursor || !el) return;
      cursor.style.top = el.offsetTop + 'px';
      cursor.style.left = (el.offsetLeft + el.offsetWidth + 4) + 'px';
    }

    function typeText(el, text, speed, onComplete) {
      if (!el) { if (onComplete) onComplete(); return; }
      el.textContent = '';
      el.style.opacity = 1;
      moveCursorTo(el);
      let i = 0;
      function step() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          moveCursorTo(el);
          setTimeout(step, speed);
        } else {
          moveCursorTo(el);
          if (onComplete) onComplete();
        }
      }
      step();
    }

    function backspaceText(el, speed, onComplete) {
      if (!el) { if (onComplete) onComplete(); return; }
      let i = el.textContent.length;
      function step() {
        if (i > 0) {
          el.textContent = el.textContent.slice(0, i - 1);
          i--;
          moveCursorTo(el);
          setTimeout(step, speed);
        } else {
          el.textContent = '';
          moveCursorTo(el);
          if (onComplete) onComplete();
        }
      }
      step();
    }

    function typeBlock(block, onComplete) {
      let i = 0;
      function next() {
        if (i >= block.length) { if (onComplete) onComplete(); return; }
        var b = block[i];
        var el = document.querySelector(b.selector);
        typeText(el, b.text, TYPE_SPEED, function () {
          i++;
          setTimeout(next, LINE_GAP);
        });
      }
      next();
    }

    function backspaceBlock(block, onComplete) {
      let i = block.length - 1;
      function next() {
        if (i < 0) { if (onComplete) onComplete(); return; }
        var b = block[i];
        var el = document.querySelector(b.selector);
        backspaceText(el, BS_SPEED, function () {
          i--;
          setTimeout(next, 20);
        });
      }
      next();
    }

    function typeLoop() {
      if (whoami) { whoami.textContent = '> whoami'; whoami.style.opacity = 1; }
      if (handle) { handle.textContent = 'MUN_PIN_PIN'; handle.style.opacity = 1; }

      function cycle() {
        typeBlock(DEV_BLOCK, function () {
          setTimeout(function () {
            backspaceBlock(DEV_BLOCK, function () {
              setTimeout(function () {
                typeBlock(HUMAN_BLOCK, function () {
                  setTimeout(function () {
                    backspaceBlock(HUMAN_BLOCK, function () {
                      setTimeout(function () { cycle(); }, GAP);
                    }, HOLD_HUMAN);
                  }, GAP);
                });
              }, HOLD_DEV);
            }, GAP);
          }, HOLD_DEV);
        });
      }
      cycle();
    }

    typeLoop();

    // ------------------------------------------------- Hero headings staggered fade-up
    gsap.from('.heading-1, .heading-2', {
      opacity: 0,
      y: 20,
      duration: 0.34,
      stagger: 0.08,
      ease: 'power2.out',
      delay: 2.2
    });

    // ------------------------------------------------- Glitch cycle — name: glitch-cycle
    // heading-1: glitches 2s / stops 2s, starts now
    // heading-2: same cycle, delayed ~1s so they never glitch at once
    function glitchCycle(target, delay) {
      const el = document.querySelector(target);
      if (!el) return;
      gsap.to({}, {
        duration: 2,
        repeat: -1,
        delay,
        onStart: function () { el.classList.add('glitch-cycle'); },
        onRepeat: function () { el.classList.toggle('glitch-cycle'); }
      });
    }
    glitchCycle('.heading-1', 0);
    glitchCycle('.heading-2', 1);

    // Neon sweep across headings after they land
    gsap.to('.heading-1, .heading-2', {
      duration: 0.4,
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
          duration: 0.08,
          ease: 'power2.out'
        });
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card, {
          borderColor: '#26313f',
          boxShadow: 'none',
          duration: 0.08,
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
      duration: 0.4,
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
