// Personal Portfolio - Animations (Phase 3)
// Page-aware: runs entrance + content animations per page.
// NOTE: prefers-reduced-motion intentionally ignored — animations always run.

(function () {
    'use strict';

    // Reset scroll on every load to prevent cumulative scroll position issues
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    console.log('[animations.js] loaded');

    const page = document.querySelector('.page');
    const pageName = page ? page.getAttribute('data-name') || '' : '';

    // ============================================================
    // Page entrance — ALL pages (fade in + undim)
    // CSS starts page at opacity 0; GSAP animates to visible (single transition, no flash)
    // ============================================================
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.page', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.26,
        ease: 'power2.out'
    });

    // Glitch text cycle — reused across pages (same keyframe as globals.css .glitch-cycle)
    function glitchCycle(target, delay) {
        const el = document.querySelector(target);
        if (!el) return;
        gsap.to({}, {
            duration: 2,
            repeat: -1,
            delay,
            onStart: function () {
                el.classList.add('glitch-cycle');
            },
            onRepeat: function () {
                el.classList.toggle('glitch-cycle');
            }
        });
    }

    // ============================================================
    // 01 / Home
    // ============================================================
    if (pageName.indexOf('01 / Home') !== -1) {
        initHomeAnimations();
    }

    // ============================================================
    // 02 / About — fade page, content fade-up + skill chip stagger
    // ============================================================
    if (pageName.indexOf('02 / About') !== -1) {
        gsap.from('.heading, .kicker, .tagline', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.bio-1 p, .bio-2 p', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.05, ease: 'power2.out', delay: 0.7
        });
        gsap.from('.profile-card', {
            opacity: 0, y: 14, duration: 0.28, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.skill-chip', {
            opacity: 0, y: 10, duration: 0.26, stagger: 0.05, ease: 'power2.out', delay: 1.1
        });

        // Glitch on the two heading lines (same behavior as index, shifted delay)
        glitchCycle('.heading p:nth-of-type(1)', 0.6);
        glitchCycle('.heading p:nth-of-type(2)', 1.6);

        // Typewriter loop on profile values
        typeProfileValues();

        // Hover: profile-card scale + neon shadow; skill-chips scale
        initAboutHovers();

        // Border glow wave across skill-chips, left → right, repeating
        initChipGlow();
    }

    // ============================================================
    // 03 / Education — fade page, timeline + learning card slide-up
    // ============================================================
    if (pageName.indexOf('03 / Education') !== -1) {
        gsap.from('.heading, .kicker, .timeline-label', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.timeline-meta, .timeline-institute, .timeline-degree, .timeline-detail', {
            opacity: 0, y: 10, duration: 0.26, stagger: 0.05, ease: 'power2.out', delay: 0.6
        });
        gsap.from('.milestone', {
            opacity: 0, scale: 0.7, duration: 0.26, stagger: 0.08, ease: 'power2.out', delay: 0.6
        });
        gsap.from('.learning-card', {
            opacity: 0, y: 14, duration: 0.28, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.learning-item, .learning-title, .learning-tech', {
            opacity: 0, x: -12, duration: 0.26, stagger: 0.05, ease: 'power2.out', delay: 1.2
        });

        // Glitch on heading lines (changed delay)
        glitchCycle('.heading p:nth-of-type(1)', 0.4);
        glitchCycle('.heading p:nth-of-type(2)', 1.4);

        // Water drop ripple on timeline dots
        initWaterRipples();

        // Crazy left-right glitch on timeline meta labels — repeat every 2s
        crazyGlitch('.timeline-meta.current', 0.3);
        crazyGlitch('.timeline-meta.pre-u', 1.1);
        crazyGlitch('.timeline-meta.secondary', 1.9);

        // Glowing wave on 01–04
        initItemGlow();

        // Timeline institute hover -> respective color
        initInstituteHover();
    }

    // ============================================================
    // 04 / Projects — fade page, project cards slide-up stagger
    // ============================================================
    if (pageName.indexOf('04 / Projects') !== -1) {
        gsap.from('.heading, .kicker, .subtext p', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.project-card', {
            opacity: 0, y: 16, duration: 0.3, stagger: 0.07, ease: 'power2.out', delay: 0.5
        });

        // Glitch on heading — "Built to solve something."
        glitchCycle('.heading', 0.6);

        // Module-box border glow wave left → right on card-1 (cyan)
        initModuleGlow();

        // Typewriter on card-2 lines — line by line, clear all, repeat
        initCard2Typewriter();

        // Service-line pop on card-3 — [1]→[4] appear, hold 2s, reverse [4]→[1], wait 1.5s, repeat
        initServicePop();
    }

    // ============================================================
    // 05 / Qualities — fade page, quality cards slide-up stagger
    // ============================================================
    if (pageName.indexOf('05 / Personal qualities') !== -1) {
        gsap.from('.heading, .kicker, .subtext p, .principle-label', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.quality-card', {
            opacity: 0, y: 16, duration: 0.3, stagger: 0.07, ease: 'power2.out', delay: 0.6
        });

        // Glitch on heading lines — new delays
        glitchCycle('.heading p:nth-of-type(1)', 0.5);
        glitchCycle('.heading p:nth-of-type(2)', 1.5);

        // Flip-down cards — click to flip up / down
        initCardFlip();

        // Principle story — make it work → break it → repair → continue
        initPrincipleStory();
    }

    // ============================================================
    // 06 / Personal — fade page, cards slide-up stagger
    // ============================================================
    if (pageName.indexOf('06 / Personal Detail') !== -1) {
        gsap.from('.heading, .kicker, .subtext, .profile-label', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.card-ytm, .card-cert, .card-ig, .card-gh', {
            opacity: 0, y: 16, duration: 0.3, stagger: 0.07, ease: 'power2.out', delay: 0.5
        });

        // Glitch on heading — "Beyond the portfolio."
        glitchCycle('.heading', 0.5);

        // Music equalizer — 8 vertical bars on card-ytm
        initEqBars();

        // card-ytm hover + icon-music
        initYtmHover();

        // card-cert hover + linkedin-badge
        initCertHover();

        // card-ig story ring click + icon-instagram hover
        initIgStoryRing();
        initIgHover();

        // card-gh contribution graph + icon-github hover
        initContribGraph();
        initGhHover();
    }

    // ============================================================
    // 07 / Contact — fade page, contact cards + form slide-up
    // ============================================================
    if (pageName.indexOf('07 / Contact') !== -1) {
        gsap.from('.heading, .kicker, .subtext p', {
            opacity: 0, y: 12, duration: 0.26, stagger: 0.06, ease: 'power2.out', delay: 0.3
        });
        gsap.from('.contact-card', {
            opacity: 0, y: 16, duration: 0.3, stagger: 0.07, ease: 'power2.out', delay: 0.5
        });
        gsap.from('.contact-form, .contact-divider, .contact-note', {
            opacity: 0, y: 12, duration: 0.28, stagger: 0.05, ease: 'power2.out', delay: 0.9
        });

        // Glitch on heading lines — "Let's build something that matters."
        glitchCycle('.heading p:nth-of-type(1)', 0.4);
        glitchCycle('.heading p:nth-of-type(2)', 1.4);

        // Contact card hover effects
        initContactCardHovers();

        // Contact card icons — fancy animation
        initContactIcons();
    }

    // ============================================================
    // Home page animations (only on index)
    // ============================================================
    function initHomeAnimations() {
        console.log('[animations.js] initHomeAnimations');

        // ------------------------------------------------- Terminal cursor blink (CSS-driven in globals.css)
        const cursor = document.querySelector('.terminal-cursor');
        const whoami = document.querySelector('.whoami');
        const handle = document.querySelector('.handle');

        const DEV_BLOCK = [
            {selector: '.code-const', text: 'const developer = {'},
            {selector: '.code-handle', text: '  handle:  "mpp0719",'},
            {selector: '.code-focus', text: '  focus:   "Software Development",'},
            {selector: '.code-campus', text: '  campus:  "UTeM",'},
            {selector: '.code-mindset', text: '  mindset: "Always learning"'},
            {selector: '.code-close', text: '};'},
        ];

        const HUMAN_BLOCK = [
            {selector: '.code-human', text: 'const human = {'},
            {selector: '.code-ram', text: '    ram:         "Forgets why I walked in",'},
            {selector: '.code-cpu', text: '    cpu:         "Overheating at 2 AM",'},
            {selector: '.code-playlist', text: '    playlist:   "Same song on loop",'},
            {selector: '.code-hobby', text: '    hobby:    "Staring at screens",'},
            {selector: '.code-vibe', text: '    vibe:        "Controlled chaos"'},
            {selector: '.code-close2', text: '};'},
        ];

        const TYPE_SPEED = 12;
        const BS_SPEED = 8;
        const HOLD_DEV = 2000;
        const HOLD_HUMAN = 2000;
        const GAP = 1000;
        const LINE_GAP = 40;

        function moveCursorTo(el) {
            if (!cursor || !el) return;
            cursor.style.top = el.offsetTop + 'px';
            cursor.style.left = (el.offsetLeft + el.offsetWidth + 4) + 'px';
        }

        function typeText(el, text, speed, onComplete) {
            if (!el) {
                if (onComplete) onComplete();
                return;
            }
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
            if (!el) {
                if (onComplete) onComplete();
                return;
            }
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
                if (i >= block.length) {
                    if (onComplete) onComplete();
                    return;
                }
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
                if (i < 0) {
                    if (onComplete) onComplete();
                    return;
                }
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
            if (whoami) {
                whoami.textContent = '> whoami';
                whoami.style.opacity = 1;
            }
            if (handle) {
                handle.textContent = 'MUN_PIN_PIN';
                handle.style.opacity = 1;
            }

            function cycle() {
                typeBlock(DEV_BLOCK, function () {
                    setTimeout(function () {
                        backspaceBlock(DEV_BLOCK, function () {
                            setTimeout(function () {
                                typeBlock(HUMAN_BLOCK, function () {
                                    setTimeout(function () {
                                        backspaceBlock(HUMAN_BLOCK, function () {
                                            setTimeout(function () {
                                                cycle();
                                            }, GAP);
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

        // ------------------------------------------------- Hero headings staggered fade-up — shows early
        gsap.from('.heading-1, .heading-2', {
            opacity: 0,
            y: 20,
            duration: 0.34,
            stagger: 0.08,
            ease: 'power2.out',
            delay: 0.35
        });

        // Glitch cycle — headings (glitchCycle defined at outer scope)
        glitchCycle('.heading-1', 0);
        glitchCycle('.heading-2', 1);

        // Neon sweep across headings after they land
        gsap.to('.heading-1, .heading-2', {
            duration: 0.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            filter: 'drop-shadow(0 0 6px rgba(86,241,230,0.35)) drop-shadow(0 0 6px rgba(234,118,210,0.25))',
            delay: 0.9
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
            y: 0,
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

    // Typewriter loop on profile values — types all fields, holds 5s, backspaces all, repeats
    function typeProfileValues() {
        const fields = [
            '.profile-value.name',
            '.profile-value.github',
            '.profile-value.focus',
            '.profile-value.education'
        ];
        const TYPE_SPEED = 14;
        const BS_SPEED = 8;
        const GAP = 700;
        const HOLD_ALL = 5000;

        // snapshot original text before anything is cleared
        const targets = fields.map(function (sel) {
            const el = document.querySelector(sel);
            return el ? el.textContent : '';
        });

        function typeText(el, text, speed, onComplete) {
            if (!el) {
                if (onComplete) onComplete();
                return;
            }
            el.textContent = '';
            el.style.opacity = 1;
            let i = 0;

            function step() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(step, speed);
                } else if (onComplete) onComplete();
            }

            step();
        }

        function backspaceText(el, speed, onComplete) {
            if (!el) {
                if (onComplete) onComplete();
                return;
            }
            let i = el.textContent.length;

            function step() {
                if (i > 0) {
                    el.textContent = el.textContent.slice(0, i - 1);
                    i--;
                    setTimeout(step, speed);
                } else if (onComplete) onComplete();
            }

            step();
        }

        function typeAll(onComplete) {
            let i = 0;

            function next() {
                if (i >= fields.length) {
                    if (onComplete) onComplete();
                    return;
                }
                const el = document.querySelector(fields[i]);
                typeText(el, targets[i], TYPE_SPEED, function () {
                    i++;
                    setTimeout(next, GAP);
                });
            }

            next();
        }

        function backspaceAll(onComplete) {
            let i = fields.length - 1;

            function next() {
                if (i < 0) {
                    if (onComplete) onComplete();
                    return;
                }
                const el = document.querySelector(fields[i]);
                backspaceText(el, BS_SPEED, function () {
                    i--;
                    setTimeout(next, GAP);
                });
            }

            next();
        }

        function cycle() {
            typeAll(function () {
                setTimeout(function () {
                    backspaceAll(function () {
                        setTimeout(cycle, 1000);
                    });
                }, HOLD_ALL);
            });
        }

        setTimeout(cycle, 1300);
    }

    // Chip border glow: one chip glows at a time, left → right.
    // Previous chip glows out as next glows in. After last chip, wait 1s, repeat.
    // Each chip's glow picks a random color (~33% each: teal, pink, green).
    function initChipGlow() {
        const chips = Array.from(document.querySelectorAll('.skill-chip'))
            .sort(function (a, b) {
                return a.offsetLeft - b.offsetLeft;
            });
        if (!chips.length) return;

        const presets = [
            {border: '#56f1e6', shadow: '0 0 14px rgba(86, 241, 230, 0.7), 0 0 0 rgba(0,0,0,0)'},
            {border: '#ea76d2', shadow: '0 0 14px rgba(234, 118, 210, 0.7), 0 0 0 rgba(0,0,0,0)'},
            {border: '#d5f596', shadow: '0 0 14px rgba(213, 245, 150, 0.7), 0 0 0 rgba(0,0,0,0)'}
        ];

        let i = 0;

        function next() {
            var p = presets[Math.floor(Math.random() * presets.length)]; // ~33% each
            gsap.to(chips[i], {
                borderColor: p.border,
                boxShadow: p.shadow,
                duration: 0.2,
                ease: 'power2.out',
                onComplete: function () {
                    gsap.to(chips[i], {
                        borderColor: '#26313f',
                        boxShadow: 'none',
                        duration: 0.2,
                        ease: 'power2.in',
                        onComplete: function () {
                            i++;
                            if (i < chips.length) {
                                next();
                            } else {
                                i = 0;
                                setTimeout(next, 1000);
                            }
                        }
                    });
                }
            });
        }

        next();
    }

    // Crazy left-right glitch — repeat every 2s
    function crazyGlitch(target, delay) {
        const el = document.querySelector(target);
        if (!el) return;
        gsap.to(el, {
            x: [-6, 10, -10, 8, -8, 6, -4, 0],
            duration: 0.5,
            repeat: -1,
            repeatDelay: 1.5,
            ease: 'steps(8)',
            delay: delay
        });
    }

    // Water drop ripple on each timeline dot — different interval & delay per dot
    function initWaterRipples() {
        const intervals = [1.4, 1.8, 2.2];
        const delays = [0, 0.5, 1.0];
        const colors = ['#56f1e6', '#ea76d2', '#d5f596'];
        document.querySelectorAll('.milestone').forEach(function (dot, i) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.color = colors[i];
            dot.appendChild(ripple);
            gsap.set(ripple, {xPercent: -50, yPercent: -50, scale: 0, opacity: 1});
            gsap.to(ripple, {
                scale: 6,
                opacity: 0,
                duration: 1.4,
                ease: 'power2.out',
                repeat: -1,
                repeatDelay: intervals[i],
                delay: delays[i]
            });
        });
    }

    // Slight glowing wave on 01–04 (text itself glows)
    function initItemGlow() {
        gsap.to('.learning-item', {
            textShadow: '0 0 10px rgba(234, 118, 210, 0.9), 0 0 20px rgba(234, 118, 210, 0.5)',
            duration: 1,
            stagger: 0.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }

    // Timeline institute hover -> respective color
    function initInstituteHover() {
        document.querySelectorAll('.timeline-institute').forEach(function (inst) {
            const color = inst.classList.contains('current') ? '#56f1e6' :
                inst.classList.contains('pre-u') ? '#ea76d2' :
                    '#d5f596';
            inst.addEventListener('mouseenter', function () {
                gsap.to(inst, {color: color, duration: 0.2, ease: 'power2.out'});
            });
            inst.addEventListener('mouseleave', function () {
                gsap.to(inst, {color: '#edf3fa', duration: 0.2, ease: 'power2.out'});
            });
        });
    }

    // Module-box border glow wave left → right on card-1, cyan, loop
    function initModuleGlow() {
        const boxes = Array.from(document.querySelectorAll('.project-card-1 .module-box'))
            .sort(function (a, b) {
                return a.offsetLeft - b.offsetLeft;
            });
        if (!boxes.length) return;

        const glow = {
            borderColor: '#56f1e6',
            boxShadow: '0 0 12px rgba(86, 241, 230, 0.8), 0 0 0 rgba(0,0,0,0)',
            duration: 0.25,
            ease: 'power2.out'
        };
        const unglow = {
            borderColor: '#26313f',
            boxShadow: 'none',
            duration: 0.25,
            ease: 'power2.in'
        };

        let i = 0;

        function next() {
            gsap.to(boxes[i], glow).eventCallback('onComplete', function () {
                gsap.to(boxes[i], unglow).eventCallback('onComplete', function () {
                    i++;
                    if (i < boxes.length) {
                        next();
                    } else {
                        i = 0;
                        setTimeout(next, 800);
                    }
                });
            });
        }

        next();
    }

    // Typewriter on card-2 lines — line by line, clear all at once, repeat
    function initCard2Typewriter() {
        const lines = [
            '.project-card-2 .exe-label',
            '.project-card-2 .arrow-label',
            '.project-card-2 .services-label'
        ];
        const targets = [];
        lines.forEach(function (sel) {
            const el = document.querySelector(sel);
            targets.push(el ? el.textContent : '');
        });
        lines.forEach(function (sel) {
            const el = document.querySelector(sel);
            if (el) el.textContent = '';
        });

        const TYPE_SPEED = 20;
        const LINE_GAP = 600;

        function typeText(el, text, speed, onComplete) {
            if (!el) {
                if (onComplete) onComplete();
                return;
            }
            let i = 0;

            function step() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(step, speed);
                } else if (onComplete) onComplete();
            }

            step();
        }

        function typeLine(idx, onComplete) {
            const el = document.querySelector(lines[idx]);
            typeText(el, targets[idx], TYPE_SPEED, function () {
                if (idx < lines.length - 1) {
                    setTimeout(function () {
                        typeLine(idx + 1, onComplete);
                    }, LINE_GAP);
                } else if (onComplete) onComplete();
            });
        }

        function cycle() {
            typeLine(0, function () {
                setTimeout(function () {
                    lines.forEach(function (sel) {
                        const el = document.querySelector(sel);
                        if (el) el.textContent = '';
                    });
                    setTimeout(cycle, 1200);
                }, 1500);
            });
        }

        cycle();
    }

    // Service-line pop on card-3 — [1]→[4] appear, hold 2s, reverse [4]→[1], wait 1.5s, repeat
    function initServicePop() {
        const lines = Array.from(document.querySelectorAll('.project-card-3 .service-line'));
        if (!lines.length) return;

        // Split each line into bracketed segments, wrap in spans
        const items = [];
        lines.forEach(function (line) {
            const text = line.textContent;
            line.textContent = '';
            const parts = text.split(/(\[\d+\][^[]*)/g).filter(function (p) {
                return p.trim().length > 0;
            });
            parts.forEach(function (part) {
                const span = document.createElement('span');
                span.className = 'service-item';
                span.textContent = part;
                span.style.opacity = 0;
                line.appendChild(span);
                items.push(span);
            });
        });

        // order by the number inside brackets: [1], [2], [3], [4]
        items.sort(function (a, b) {
            var na = parseInt(a.textContent.match(/\[(\d+)\]/)[1], 10);
            var nb = parseInt(b.textContent.match(/\[(\d+)\]/)[1], 10);
            return na - nb;
        });

        const POP_DUR = 0.3;

        function cycle() {
            // appear [1]→[4]
            items.forEach(function (item, idx) {
                gsap.to(item, {opacity: 1, duration: POP_DUR, ease: 'power2.out', delay: idx * 0.25});
            });
            // hold 2s, then disappear [4]→[1]
            setTimeout(function () {
                items.slice().reverse().forEach(function (item, idx) {
                    gsap.to(item, {opacity: 0, duration: POP_DUR, ease: 'power2.in', delay: idx * 0.25});
                });
                // wait 1.5s after last disappear, repeat
                setTimeout(cycle, items.length * 0.25 * 1000 + POP_DUR * 1000 + 1500);
            }, items.length * 0.25 * 1000 + POP_DUR * 1000 + 2000);
        }

        cycle();
    }

    // Hover effects: profile-card border glow; skill-chips scale
    function initAboutHovers() {
        // profile-card: border glow on hover (no scale)
        const card = document.querySelector('.profile-card');
        if (card) {
            card.addEventListener('mouseenter', function () {
                gsap.to(card, {
                    borderColor: '#56f1e6',
                    boxShadow: '0 0 14px rgba(86, 241, 230, 0.7), 0 0 0 rgba(0,0,0,0)',
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
            card.addEventListener('mouseleave', function () {
                gsap.to(card, {
                    borderColor: '#26313f',
                    boxShadow: 'none',
                    duration: 0.2,
                    ease: 'power2.out'
                });
            });
        }

        // skill-chips: scale bigger on hover
        document.querySelectorAll('.skill-chip').forEach(function (chip) {
            chip.addEventListener('mouseenter', function () {
                gsap.to(chip, {scale: 1.06, duration: 0.18, ease: 'power2.out'});
            });
            chip.addEventListener('mouseleave', function () {
                gsap.to(chip, {scale: 1, duration: 0.18, ease: 'power2.out'});
            });
        });
    }

    // Music equalizer — 8 vertical bars on card-ytm, music-like random wave (bars hardcoded in HTML)
    function initEqBars() {
        const bars = Array.from(document.querySelectorAll('.eq-bar'));
        if (!bars.length) return;
        bars.forEach(function (bar) {
            gsap.to(bar, {
                scaleY: () => Math.random() * 0.9 + 0.1,
                duration: () => Math.random() * 0.6 + 0.3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: Math.random() * 0.5,
                repeatRefresh: true
            });
        });
    }

    // card-ytm hover + icon-music SVG pulse + glow
    function initYtmHover() {
        const card = document.querySelector('.card-ytm');
        const iconSvg = document.querySelector('.icon-music svg path');
        const iconBox = document.querySelector('.icon-music');
        if (!card || !iconSvg || !iconBox) return;
        card.addEventListener('mouseenter', function () {
            gsap.to(iconBox, {scale: 1.15, duration: 0.2, ease: 'power2.out'});
            gsap.to(iconSvg, {stroke: '#56f1e6', strokeWidth: 5, duration: 0.2, ease: 'power2.out'});
        });
        card.addEventListener('mouseleave', function () {
            gsap.to(iconBox, {scale: 1, duration: 0.2, ease: 'power2.out'});
            gsap.to(iconSvg, {stroke: '#56F1E6', strokeWidth: 4, duration: 0.2, ease: 'power2.out'});
        });
    }

    // card-cert hover + linkedin-badge glow
    function initCertHover() {
        const card = document.querySelector('.card-cert');
        const badge = document.querySelector('.linkedin-badge');
        if (!card || !badge) return;
        card.addEventListener('mouseenter', function () {
            gsap.to(badge, {scale: 1.1, duration: 0.2, ease: 'power2.out'});
            gsap.to(badge, {
                boxShadow: '0 0 14px rgba(86, 241, 230, 0.8), 0 0 0 rgba(0,0,0,0)',
                duration: 0.2,
                ease: 'power2.out'
            });
        });
        card.addEventListener('mouseleave', function () {
            gsap.to(badge, {scale: 1, duration: 0.2, ease: 'power2.out'});
            gsap.to(badge, {boxShadow: 'none', duration: 0.2, ease: 'power2.out'});
        });
    }

    // card-ig story ring — gradient ring auto-rotates
    function initIgStoryRing() {
        const ring = document.querySelector('.story-ring');
        if (!ring) return;
    }

    // card-ig hover + icon-instagram SVG pulse + glow
    function initIgHover() {
        const card = document.querySelector('.card-ig');
        const iconSvg = document.querySelector('.icon-instagram svg path');
        const iconBox = document.querySelector('.icon-instagram');
        if (!card || !iconSvg || !iconBox) return;
        card.addEventListener('mouseenter', function () {
            gsap.to(iconBox, {scale: 1.15, duration: 0.2, ease: 'power2.out'});
            gsap.to(iconSvg, {stroke: '#ea76d2', strokeWidth: 4.5, duration: 0.2, ease: 'power2.out'});
        });
        card.addEventListener('mouseleave', function () {
            gsap.to(iconBox, {scale: 1, duration: 0.2, ease: 'power2.out'});
            gsap.to(iconSvg, {stroke: '#EA76D2', strokeWidth: 3.5, duration: 0.2, ease: 'power2.out'});
        });
    }

    // card-gh contribution graph 7x16 +   icon-github hover
    function initContribGraph() {
        const card = document.querySelector('.card-gh');
        if (!card) return;
        const graph = document.createElement('div');
        graph.className = 'contrib-graph';
        const rows = 5, cols = 7;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'contrib-cell';
                graph.appendChild(cell);
            }
        }
        card.appendChild(graph);
        const cells = Array.from(document.querySelectorAll('.contrib-cell'));
        card.addEventListener('mouseenter', function () {
            gsap.killTweensOf(cells);
            gsap.to(cells, {
                backgroundColor: () => {
                    const tiers = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
                    return tiers[Math.floor(Math.random() * tiers.length)];
                },
                duration: 0.15,
                ease: 'power2.out',
                stagger: {each: 0.02, from: 'random'},
                overwrite: true
            });
        });
        card.addEventListener('mouseleave', function () {
            gsap.killTweensOf(cells);
            gsap.to(cells, {
                backgroundColor: '#07090e',
                duration: 0.15,
                ease: 'power2.in',
                stagger: 0.01,
                overwrite: true
            });
        });
    }

    // card-gh hover + icon-github SVG pulse + glow (commit/push activity)
    function initGhHover() {
        const card = document.querySelector('.card-gh');
        const iconSvg = document.querySelector('.icon-github svg path');
        const iconBox = document.querySelector('.icon-github');
        if (!card || !iconSvg || !iconBox) return;
        card.addEventListener('mouseenter', function () {
            gsap.to(iconBox, {scale: 1.15, duration: 0.2, ease: 'power2.out', repeat: 1, yoyo: true});
            gsap.to(iconSvg, {stroke: '#d5f596', strokeWidth: 3.5, duration: 0.2, ease: 'power2.out'});
        });
        card.addEventListener('mouseleave', function () {
            gsap.to(iconBox, {scale: 1, duration: 0.2, ease: 'power2.out'});
            gsap.to(iconSvg, {stroke: '#D5F596', strokeWidth: 3, duration: 0.2, ease: 'power2.out'});
        });
    }

    // DOM is already ready since this script sits at the bottom of <body>

    // Flip-down quality cards — click toggles flip up / down
    function initCardFlip() {
        document.querySelectorAll('.quality-card').forEach(function (card) {
            const flipY = card.classList.contains('card-flip-y');
            const axis = flipY ? 'rotationY' : 'rotationX';
            card.dataset.flipped = 'up';
            gsap.set(card, {[axis]: 0});
            card.addEventListener('click', function () {
                const isDown = card.dataset.flipped === 'down';
                gsap.to(card, {
                    [axis]: isDown ? 0 : 180,
                    duration: 0.4,
                    ease: 'power2.inOut'
                });
                card.dataset.flipped = isDown ? 'up' : 'down';
            });
        });
    }

    // Principle story: make it work → break it (shatter) → s5 slide in → repair → continue → fade out → repeat
    function initPrincipleStory() {
        const s1 = document.querySelector('.s1');
        const s2 = document.querySelector('.s2');
        const s5 = document.querySelector('.s5');
        const s3 = document.querySelector('.s3');
        const s4 = document.querySelector('.s4');

        function reset() {
            s1.textContent = '“Make it work.';
            s2.textContent = 'If it works, break it.';
            s5.textContent = 'If it works, break it.';
            s3.textContent = 'Make it work again, but better.';
            s4.textContent = 'Continue.”';
            gsap.set([s1, s2, s3, s4], {opacity: 0});
            // Position s5 absolutely on top of s2, offset left for slide-in
            const quoteRect = document.querySelector('.principle-quote').getBoundingClientRect();
            const s2Rect = s2.getBoundingClientRect();
            gsap.set(s5, {
                position: 'absolute',
                left: s2Rect.left - quoteRect.left,
                top: s2Rect.top - quoteRect.top,
                x: -50,
                opacity: 0
            });
        }

        function splitChars(el) {
            const text = el.textContent;
            el.textContent = '';
            const chars = [];
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                span.textContent = text[i];
                span.style.display = 'inline-block';
                el.appendChild(span);
                chars.push(span);
            }
            return chars;
        }

        function play() {
            reset();
            const s2Chars = splitChars(s2);
            const s3Chars = splitChars(s3);
            gsap.set(s3Chars, {
                x: () => Math.random() * 200 - 100,
                y: () => Math.random() * 200 - 100,
                rotation: () => Math.random() * 360 - 180,
                opacity: 0
            });
            gsap.set(s3, {opacity: 1});

            // Measure s5 width so its right edge can touch s2's left edge
            const s5Width = s5.offsetWidth;

            gsap.timeline()
                .to(s1, {opacity: 1, scale: 1.05, duration: 0.3, ease: 'power2.out'})      // success pop
                .to(s1, {scale: 1, duration: 0.2, ease: 'power2.in'}, '+=0.1')
                .to(s2, {opacity: 1, duration: 0.3, ease: 'power2.out'}, '+=0.3')           // s2 appears
                .to(s2Chars, {                                                                 // s2 shatters right after fade in
                    x: () => Math.random() * 300 - 150,
                    y: () => Math.random() * 300 - 150,
                    rotation: () => Math.random() * 720 - 360,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.in',
                    stagger: 0.05
                }, '+=0.5')
                .set(s5, {x: -s5Width - 50, opacity: 1}, '<')            // s5 starts at same time as s2
                .to(s5, {
                    x: 0,
                    duration: 2,
                    delay: 0.1,
                    ease: 'power2.out'
                }, '<')                 // s5 slides into s2: 1s delay, 2s duration
                .to(s3Chars, {                                                                 // repair / lego back
                    x: 0, y: 0, rotation: 0, opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    stagger: 0.03
                }, '+=0.3')
                .to(s4, {opacity: 1, duration: 0.3, ease: 'power2.out'}, '+=0.3')           // continue
                .add(function () {
                }, '+=3')                                                    // hold
                .to([s1, s3, s4, s5], {
                    opacity: 0,
                    duration: 0.4,
                    ease: 'power2.in'
                }, '+=1.5') // fade out (s2 already shattered)
                .eventCallback('onComplete', function () {
                    setTimeout(play, 1500);
                });         // wait then repeat
        }

        play();
    }

    // Contact card hover effects — each card uses its own accent color
    function initContactCardHovers() {
        const cardColors = {
            phone: '#56f1e6',
            email: '#ea76e2',
            instagram: '#d5f596'
        };
        document.querySelectorAll('.contact-card').forEach(function (card) {
            const cls = card.classList.contains('phone') ? 'phone' :
                        card.classList.contains('email') ? 'email' :
                        card.classList.contains('instagram') ? 'instagram' : null;
            if (!cls) return;
            const color = cardColors[cls];
            card.addEventListener('mouseenter', function () {
                gsap.to(card, { borderColor: color, boxShadow: '0 0 20px rgba(255,255,255,0.08)', duration: 0.2, ease: 'power2.out' });
            });
            card.addEventListener('mouseleave', function () {
                gsap.to(card, { borderColor: '#26313f', boxShadow: 'none', duration: 0.2, ease: 'power2.out' });
            });
        });
    }

    // Contact card icons — animate only on card hover
    function initContactIcons() {
        const cardMap = [
            { cardCls: 'phone',   iconCls: '.icon-phone',   color: '#56f1e6', orig: '#56F1E6' },
            { cardCls: 'email',   iconCls: '.icon-mail',    color: '#ea76e2', orig: '#EA76E2' },
            { cardCls: 'instagram', iconCls: '.icon-instagram', color: '#d5f596', orig: '#D5F596' }
        ];
        cardMap.forEach(function (m) {
            const card = document.querySelector('.contact-card.' + m.cardCls);
            const iconBox = document.querySelector(m.iconCls);
            const iconPath = iconBox ? iconBox.querySelector('svg path') : null;
            if (!card || !iconBox || !iconPath) return;
            card.addEventListener('mouseenter', function () {
                gsap.to(iconPath, { stroke: m.color, strokeWidth: 4.5, duration: 0.2, ease: 'power2.out' });
                gsap.to(iconBox, { scale: 1.1, rotation: m.cardCls === 'instagram' ? 5 : 0, duration: 0.2, ease: 'power2.out' });
            });
            card.addEventListener('mouseleave', function () {
                gsap.to(iconPath, { stroke: m.orig, strokeWidth: 3, duration: 0.2, ease: 'power2.out' });
                gsap.to(iconBox, { scale: 1, rotation: 0, duration: 0.2, ease: 'power2.out' });
            });
        });
    }

    // DOM is already ready since this script sits at the bottom of <body>
})();
