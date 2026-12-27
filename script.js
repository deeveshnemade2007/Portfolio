(function() {
    'use strict';

    var R = document.documentElement;
    var $ = function(s) { return document.querySelector(s); };
    var $$ = function(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var STYLE_LABELS = {
        default: 'Default',
        cyberpunk: 'Cyberpunk',
        editorial: 'Editorial',
        professional: 'Professional'
    };

    var FV = {
        professional: "data:image/png;base64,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",
        default: "data:image/png;base64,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",
        editorial: "data:image/png;base64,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",
        cyberpunk: "data:image/png;base64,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"
    };

    var STYLE_COLORS = {
        default: { dark: '#0B0E14', light: '#F6F8FB' },
        editorial: { dark: '#1B1A18', light: '#F3EDE1' },
        cyberpunk: { dark: '#090812', light: '#F3F1FB' },
        professional: { dark: '#171411', light: '#F6F1E8' }
    };

    function syncMetaThemeColor() {
        var meta = $('meta[name="theme-color"]');
        if (!meta) return;
        var st = R.getAttribute('data-style') || 'default';
        var th = R.getAttribute('data-theme') || 'dark';
        var group = STYLE_COLORS[st] || STYLE_COLORS.default;
        meta.setAttribute('content', group[th] || group.dark);
    }

    /* Theme toggle */
    var themeBtn = $('#theme');

    function syncThemeBtn() {
        if (!themeBtn) return;
        var isLight = R.getAttribute('data-theme') === 'light';
        themeBtn.setAttribute('aria-pressed', String(isLight));
        themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }

    try {
        var savedTheme = localStorage.getItem('dn-theme');
        if (savedTheme === 'light' || savedTheme === 'dark') {
            R.setAttribute('data-theme', savedTheme);
        }
    } catch (e) {}
    syncThemeBtn();

    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            var next = R.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            R.setAttribute('data-theme', next);
            try { localStorage.setItem('dn-theme', next); } catch (e) {}
            syncThemeBtn();
            syncMetaThemeColor();
        });
    }

    /* Visual style switcher */
    var sb = $('#styleBtn');
    var sm = $('#styleMenu');
    var styleLabel = $('#styleLabel');

    function setStyle(v) {
        if (!STYLE_LABELS[v]) v = 'default';
        R.setAttribute('data-style', v);
        var ic = document.querySelector('link[rel="icon"]');
        if (ic && FV[v]) ic.href = FV[v];
        if (styleLabel) styleLabel.textContent = STYLE_LABELS[v];
        try { localStorage.setItem('dn-style', v); } catch (e) {}
        if (sm) {
            sm.querySelectorAll('button').forEach(function(b) {
                b.setAttribute('aria-checked', String(b.getAttribute('data-style') === v));
            });
        }
        syncMetaThemeColor();
        if (typeof syncNavPill === 'function') syncNavPill(true);
    }

    try {
        var sv = localStorage.getItem('dn-style');
        if (STYLE_LABELS[sv]) R.setAttribute('data-style', sv);
    } catch (e) {}
    setStyle(R.getAttribute('data-style') || 'default');

    function closeStyleMenu() {
        if (!sm || !sb) return;
        sm.classList.remove('open');
        sb.setAttribute('aria-expanded', 'false');
    }

    if (sb && sm) {
        sb.addEventListener('click', function() {
            var open = sm.classList.toggle('open');
            sb.setAttribute('aria-expanded', String(open));
        });
        sm.addEventListener('click', function(e) {
            var b = e.target.closest('button');
            if (b) {
                setStyle(b.getAttribute('data-style'));
                closeStyleMenu();
            }
        });
    }

    /* Mobile navigation drawer */
    var mb = $('#menuBtn');
    var lk = $('#links');

    function closeMobileMenu() {
        if (!lk || !mb) return;
        lk.classList.remove('open');
        mb.setAttribute('aria-expanded', 'false');
    }

    if (mb && lk) {
        mb.addEventListener('click', function() {
            var open = lk.classList.toggle('open');
            mb.setAttribute('aria-expanded', String(open));
        });
        lk.addEventListener('click', function(e) {
            if (e.target.closest('a')) closeMobileMenu();
        });
    }

    document.addEventListener('click', function(e) {
        if (sm && sb && !sm.contains(e.target) && !sb.contains(e.target)) closeStyleMenu();
        if (lk && mb && !lk.contains(e.target) && !mb.contains(e.target)) closeMobileMenu();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeStyleMenu();
            closeMobileMenu();
        }
    });

    /* Scroll reveal — fast GPU-only entrance, revealed once */
    R.classList.add('js');
    var reveals = $$('.rv');

    function revealVisibleImmediately() {
        var vh = window.innerHeight || 900;
        reveals.forEach(function(el) {
            if (el.classList.contains('in')) return;
            var rect = el.getBoundingClientRect();
            if (rect.top < vh * 0.98) el.classList.add('in');
        });
    }

    if (reduce || !('IntersectionObserver' in window)) {
        reveals.forEach(function(el) { el.classList.add('in'); });
    } else {
        revealVisibleImmediately();
        var io = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -2% 0px' });

        reveals.forEach(function(el) {
            if (!el.classList.contains('in')) io.observe(el);
        });

        var rvRaf = 0;
        window.addEventListener('scroll', function() {
            if (rvRaf) return;
            rvRaf = requestAnimationFrame(function() {
                rvRaf = 0;
                revealVisibleImmediately();
            });
        }, { passive: true });
    }

    /* Active nav spy, sliding pill indicator & back-to-top button */
    var secs = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
    var navLinks = $$('.links a');
    var topBtn = $('#top');
    var navHoverEl = null;
    var navPillEl = null;
    var activeNavLink = null;
    var pillReady = false;

    function moveNavBox(boxEl, targetEl, instantClass) {
        if (!lk || !boxEl || !targetEl || window.innerWidth <= 900) return;
        var lkr = lk.getBoundingClientRect();
        var tr = targetEl.getBoundingClientRect();
        if (!tr.width) return;
        var x = tr.left - lkr.left - lk.clientLeft;
        if (instantClass) lk.classList.add(instantClass);
        boxEl.style.width = tr.width + 'px';
        boxEl.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
        if (instantClass) {
            void boxEl.offsetWidth;
            lk.classList.remove(instantClass);
        }
    }

    function syncNavPill(instant) {
        if (!lk || !navPillEl || !activeNavLink) return;
        if (window.innerWidth <= 900) {
            lk.classList.remove('has-pill');
            return;
        }
        moveNavBox(navPillEl, activeNavLink, instant || !pillReady ? 'no-anim' : '');
        lk.classList.add('has-pill');
        pillReady = true;
    }

    if (lk && navLinks.length) {
        navHoverEl = document.createElement('li');
        navHoverEl.className = 'nav-hover';
        navHoverEl.setAttribute('aria-hidden', 'true');

        navPillEl = document.createElement('li');
        navPillEl.className = 'nav-pill';
        navPillEl.setAttribute('aria-hidden', 'true');

        lk.insertBefore(navPillEl, lk.firstChild);
        lk.insertBefore(navHoverEl, lk.firstChild);

        navLinks.forEach(function(a) {
            var labelText = a.textContent.trim();
            if (labelText && !a.querySelector('.nav-lbl')) {
                var lbl = document.createElement('span');
                lbl.className = 'nav-lbl';
                lbl.setAttribute('data-txt', labelText);
                var txt = document.createElement('span');
                txt.className = 'nav-t';
                txt.textContent = labelText;
                lbl.appendChild(txt);
                a.textContent = '';
                a.appendChild(lbl);
            }
            a.addEventListener('pointerenter', function(e) {
                if (e.pointerType === 'touch' || window.innerWidth <= 900) return;
                var wasHidden = !navHoverEl.classList.contains('show');
                moveNavBox(navHoverEl, a, wasHidden ? 'no-hover-anim' : '');
                navHoverEl.classList.add('show');
            });
            a.addEventListener('focus', function() {
                if (window.innerWidth <= 900) return;
                var wasHidden = !navHoverEl.classList.contains('show');
                moveNavBox(navHoverEl, a, wasHidden ? 'no-hover-anim' : '');
                navHoverEl.classList.add('show');
            });
            a.addEventListener('click', function() {
                activeNavLink = a;
                navLinks.forEach(function(link) {
                    link.classList.toggle('on', link === a);
                });
                syncNavPill(false);
            });
        });

        lk.addEventListener('pointerleave', function() {
            if (navHoverEl) navHoverEl.classList.remove('show');
        });
        lk.addEventListener('focusout', function(e) {
            if (navHoverEl && !lk.contains(e.relatedTarget)) navHoverEl.classList.remove('show');
        });

        window.addEventListener('resize', function() {
            if (navHoverEl) navHoverEl.classList.remove('show');
            syncNavPill(true);
        });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(function() { syncNavPill(true); });
        }
    }

    function spy() {
        var y = window.scrollY + window.innerHeight * 0.35;
        var cur = 'home';
        secs.forEach(function(id) {
            var el = document.getElementById(id);
            if (el && el.offsetTop <= y) cur = id;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            cur = 'contact';
        }
        var nextActive = null;
        navLinks.forEach(function(a) {
            var isOn = a.getAttribute('href') === '#' + cur;
            a.classList.toggle('on', isOn);
            if (isOn) nextActive = a;
        });
        if (nextActive && nextActive !== activeNavLink) {
            activeNavLink = nextActive;
            syncNavPill(false);
        } else if (!pillReady && nextActive) {
            activeNavLink = nextActive;
            syncNavPill(true);
        }
        if (topBtn) {
            topBtn.classList.toggle('show', window.scrollY > 560);
        }
    }

    window.addEventListener('scroll', spy, { passive: true });
    spy();

    /* Reusable filter helper for Skills */
    function bindFilter(btnSelector, cardSelector, btnAttr, cardAttr) {
        var buttons = $$(btnSelector);
        var cards = $$(cardSelector);
        if (!buttons.length || !cards.length) return;

        buttons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var val = btn.getAttribute(btnAttr);
                buttons.forEach(function(b) {
                    var active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', String(active));
                });
                cards.forEach(function(card) {
                    var cats = (card.getAttribute(cardAttr) || '').split(/\s+/);
                    var show = val === 'all' || cats.indexOf(val) !== -1;
                    card.classList.toggle('is-hidden', !show);
                    if (show) card.classList.add('in');
                });
            });
        });
    }

    var projectsGrid = $('#projectsGrid');
    var projectCards = $$('#projectsGrid .pc');
    var lastWindowScrollAt = 0;
    var lastProjectSwitchAt = 0;
    var lastPointerPos = { x: -1, y: -1 };

    window.addEventListener('scroll', function() {
        lastWindowScrollAt = Date.now();
    }, { passive: true });

    function setActiveProject(target, force) {
        if (!target || target.classList.contains('is-hidden')) return;
        if (target.classList.contains('is-big')) return;
        var now = Date.now();
        if (!force && now - lastProjectSwitchAt < 400) return;
        lastProjectSwitchAt = now;
        projectCards.forEach(function(card) {
            card.classList.toggle('is-big', card === target);
        });
    }

    if (projectsGrid && projectCards.length) {
        projectsGrid.addEventListener('pointermove', function(e) {
            if (e.pointerType === 'touch') return;
            var dx = Math.abs(e.clientX - lastPointerPos.x);
            var dy = Math.abs(e.clientY - lastPointerPos.y);
            if (dx < 3 && dy < 3) return;
            lastPointerPos.x = e.clientX;
            lastPointerPos.y = e.clientY;
            if (Date.now() - lastWindowScrollAt < 250) return;
            var card = e.target.closest('.pc');
            if (card) setActiveProject(card, false);
        }, { passive: true });

        projectCards.forEach(function(card) {
            card.addEventListener('focusin', function() {
                setActiveProject(card, true);
            });
            card.addEventListener('click', function(e) {
                if (!e.target.closest('a, button')) setActiveProject(card, true);
            });
        });

        /* Keep centered card highlighted after horizontal swipe settles on mobile/tablet */
        var scrollSnapTimer = 0;
        projectsGrid.addEventListener('scroll', function() {
            if (window.innerWidth >= 1024) return;
            clearTimeout(scrollSnapTimer);
            scrollSnapTimer = setTimeout(function() {
                var box = projectsGrid.getBoundingClientRect();
                var center = box.left + box.width / 2;
                var best = null;
                var bestDist = Infinity;
                projectCards.forEach(function(card) {
                    if (card.classList.contains('is-hidden')) return;
                    var r = card.getBoundingClientRect();
                    var d = Math.abs(r.left + r.width / 2 - center);
                    if (d < bestDist) {
                        bestDist = d;
                        best = card;
                    }
                });
                if (best) setActiveProject(best, true);
            }, 140);
        }, { passive: true });
    }

    bindFilter('[data-filter]', '#skillsGrid .sc', 'data-filter', 'data-cat');

    /* Horizontal Certificates & Achievements showcase + month filter + 3D spotlight */
    var certChain = $('#certChain');
    var certPrev = $('#certPrev');
    var certNext = $('#certNext');
    var certProgressBar = $('#certProgressBar');
    var certTabs = $$('.cert-tab[data-cert-month]');

    if (certChain) {
        var certShell = certChain.closest('.chain-shell') || certChain;
        var certItems = $$('#certChain .cl');
        var certCards = $$('#certChain .mini');
        var manualCertOverrideUntil = 0;

        certCards.forEach(function(card, idx) {
            card.style.setProperty('--ci', idx);
            if (!reduce) {
                card.addEventListener('pointermove', function(e) {
                    if (e.pointerType === 'touch') return;
                    var r = card.getBoundingClientRect();
                    if (!r.width || !r.height) return;
                    var px = (e.clientX - r.left) / r.width;
                    var py = (e.clientY - r.top) / r.height;
                    card.style.setProperty('--rx', ((px - 0.5) * 8).toFixed(2) + 'deg');
                    card.style.setProperty('--ry', ((0.5 - py) * 7).toFixed(2) + 'deg');
                }, { passive: true });

                card.addEventListener('pointerleave', function() {
                    card.style.setProperty('--rx', '0deg');
                    card.style.setProperty('--ry', '0deg');
                });
            }
        });

        function updateCertNav() {
            var maxScroll = Math.max(0, certChain.scrollWidth - certChain.clientWidth);
            if (certPrev && certNext) {
                certPrev.disabled = certChain.scrollLeft <= 4;
                certNext.disabled = maxScroll <= 4 || certChain.scrollLeft >= maxScroll - 4;
            }
            if (certProgressBar) {
                var ratio = maxScroll <= 4 ? 1 : Math.min(1, Math.max(0.18, (certChain.scrollLeft + certChain.clientWidth) / certChain.scrollWidth));
                certProgressBar.style.width = (ratio * 100).toFixed(1) + '%';
            }
        }

        function scrollCertBy(dir) {
            manualCertOverrideUntil = Date.now() + 1800;
            var firstItem = certChain.querySelector('.cl:not(.is-hidden)');
            var step = firstItem ? firstItem.offsetWidth + 18 : 300;
            certChain.scrollBy({
                left: dir * step,
                behavior: reduce ? 'auto' : 'smooth'
            });
        }

        if (certTabs.length) {
            certTabs.forEach(function(tab) {
                tab.addEventListener('click', function() {
                    var month = tab.getAttribute('data-cert-month');
                    certTabs.forEach(function(t) {
                        var active = t === tab;
                        t.classList.toggle('active', active);
                        t.setAttribute('aria-pressed', String(active));
                    });
                    var visIdx = 0;
                    certItems.forEach(function(item) {
                        var show = month === 'all' || item.getAttribute('data-month') === month;
                        item.classList.toggle('is-hidden', !show);
                        if (show) {
                            var mini = item.querySelector('.mini');
                            if (mini) {
                                mini.style.setProperty('--ci', visIdx++);
                                if (!reduce) {
                                    mini.classList.remove('in');
                                    mini.classList.add('is-flipping');
                                    void mini.offsetWidth;
                                    requestAnimationFrame(function() {
                                        mini.classList.remove('is-flipping');
                                        mini.classList.add('in');
                                    });
                                } else {
                                    mini.classList.add('in');
                                }
                            }
                        }
                    });
                    certChain.scrollTo({ left: 0, behavior: 'auto' });
                    requestAnimationFrame(updateCertNav);
                });
            });
        }

        if (certPrev) certPrev.addEventListener('click', function() { scrollCertBy(-1); });
        if (certNext) certNext.addEventListener('click', function() { scrollCertBy(1); });

        var certRaf = 0;
        certChain.addEventListener('scroll', function() {
            if (certRaf) return;
            certRaf = requestAnimationFrame(function() {
                certRaf = 0;
                updateCertNav();
            });
        }, { passive: true });
        window.addEventListener('resize', updateCertNav);
        updateCertNav();

        var certDragging = false;
        var certStartX = 0;
        var certStartScroll = 0;

        certChain.addEventListener('pointerdown', function(e) {
            if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a, button')) return;
            manualCertOverrideUntil = Date.now() + 2500;
            certDragging = true;
            certStartX = e.clientX;
            certStartScroll = certChain.scrollLeft;
            certChain.classList.add('is-drag');
        });

        window.addEventListener('pointermove', function(e) {
            if (!certDragging) return;
            var dx = e.clientX - certStartX;
            certChain.scrollLeft = certStartScroll - dx;
        });

        function stopCertDrag() {
            if (!certDragging) return;
            certDragging = false;
            certChain.classList.remove('is-drag');
        }
        window.addEventListener('pointerup', stopCertDrag);
        window.addEventListener('pointercancel', stopCertDrag);

        certShell.addEventListener('wheel', function(e) {
            var dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
            var dx = e.deltaMode === 1 ? e.deltaX * 40 : e.deltaX;
            if (Math.abs(dy) <= Math.abs(dx)) return;
            var maxScroll = certChain.scrollWidth - certChain.clientWidth;
            if (maxScroll <= 4) return;
            var atStart = certChain.scrollLeft <= 1;
            var atEnd = certChain.scrollLeft >= maxScroll - 1;
            if ((dy < 0 && !atStart) || (dy > 0 && !atEnd)) {
                e.preventDefault();
                manualCertOverrideUntil = Date.now() + 1800;
                certChain.scrollLeft += dy * 1.25;
            }
        }, { passive: false });

        var pageCertRaf = 0;
        window.addEventListener('scroll', function() {
            if (certDragging || Date.now() < manualCertOverrideUntil) return;
            if (pageCertRaf) return;
            pageCertRaf = requestAnimationFrame(function() {
                pageCertRaf = 0;
                var maxScroll = certChain.scrollWidth - certChain.clientWidth;
                if (maxScroll <= 4) return;
                var rect = certShell.getBoundingClientRect();
                var vh = window.innerHeight || 900;
                if (rect.bottom < 0 || rect.top > vh) return;
                var startY = vh * 0.85;
                var endY = vh * 0.12;
                var progress = (startY - rect.top) / Math.max(1, startY - endY);
                progress = Math.max(0, Math.min(1, progress));
                certChain.scrollLeft = progress * maxScroll;
            });
        }, { passive: true });
    }

    /* Copy email address (footer + CTA) */
    var tip = $('#tip');
    var copyBtn = $('#copy');
    var copyCta = $('#copyCta');
    var emailAddr = 'deeveshnemade2007@gmail.com';
    var copyTimer = 0;

    function showCopiedFeedback() {
        if (tip) {
            tip.classList.add('show');
            clearTimeout(copyTimer);
            copyTimer = setTimeout(function() { tip.classList.remove('show'); }, 1800);
        }
        if (copyCta) {
            var span = copyCta.querySelector('span');
            if (span) {
                span.textContent = 'Copied Email!';
                setTimeout(function() { span.textContent = 'Copy Email Address'; }, 1800);
            }
        }
    }

    function fallbackCopy() {
        try {
            var ta = document.createElement('textarea');
            ta.value = emailAddr;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand('copy');
            document.body.removeChild(ta);
            if (ok) showCopiedFeedback();
            else window.prompt('Copy this email:', emailAddr);
        } catch (e) {
            window.prompt('Copy this email:', emailAddr);
        }
    }

    function handleCopy() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(emailAddr).then(showCopiedFeedback, fallbackCopy);
        } else {
            fallbackCopy();
        }
    }

    if (copyBtn) copyBtn.addEventListener('click', handleCopy);
    if (copyCta) copyCta.addEventListener('click', handleCopy);

    /* Smooth rAF-lerped cursor-follow motion on CTA box */
    var ctaBox = $('.cta');
    if (ctaBox && !reduce) {
        var ctaCx = 0,
            ctaCy = 0,
            ctaTx = 0,
            ctaTy = 0,
            ctaHover = false,
            ctaRaf = 0;

        function tickCta() {
            ctaRaf = 0;
            var k = ctaHover ? 0.12 : 0.08;
            ctaCx += (ctaTx - ctaCx) * k;
            ctaCy += (ctaTy - ctaCy) * k;
            ctaBox.style.setProperty('--cx', ctaCx.toFixed(2) + 'px');
            ctaBox.style.setProperty('--cy', ctaCy.toFixed(2) + 'px');
            if (ctaHover || Math.abs(ctaTx - ctaCx) > 0.05 || Math.abs(ctaTy - ctaCy) > 0.05) {
                ctaRaf = requestAnimationFrame(tickCta);
            } else {
                ctaCx = 0;
                ctaCy = 0;
                ctaBox.style.setProperty('--cx', '0px');
                ctaBox.style.setProperty('--cy', '0px');
            }
        }

        function runCta() {
            if (!ctaRaf) ctaRaf = requestAnimationFrame(tickCta);
        }

        function updateCtaTarget(e) {
            if (e.pointerType === 'touch') return;
            var r = ctaBox.getBoundingClientRect();
            if (!r.width || !r.height) return;
            var ox = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
            var oy = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
            ctaTx = ox * 18;
            ctaTy = oy * 12;
            runCta();
        }

        ctaBox.addEventListener('pointerenter', function(e) {
            if (e.pointerType === 'touch') return;
            ctaHover = true;
            updateCtaTarget(e);
        });

        ctaBox.addEventListener('pointermove', updateCtaTarget, { passive: true });

        ctaBox.addEventListener('pointerleave', function() {
            ctaHover = false;
            ctaTx = 0;
            ctaTy = 0;
            runCta();
        });
    }

    /* Subtle ambient pointer glow canvas (disabled for reduced motion or professional style) */
    (function() {
        var cv = document.getElementById('fluid');
        if (!cv || reduce) {
            if (cv) cv.style.display = 'none';
            return;
        }
        var cx = cv.getContext('2d');
        if (!cx) return;

        var W = 0,
            H = 0,
            S = 0.5;
        var ps = [],
            px = -1,
            py = -1,
            ghost = true,
            run = false;
        var cols = [
            [34, 211, 238],
            [56, 189, 248],
            [129, 140, 248]
        ];

        function resize() {
            W = cv.width = Math.ceil(window.innerWidth * S);
            H = cv.height = Math.ceil(window.innerHeight * S);
        }
        resize();
        window.addEventListener('resize', resize);

        function refreshColors() {
            try {
                var cs = getComputedStyle(R);
                var parsed = [1, 2, 3].map(function(i) {
                    return cs.getPropertyValue('--fl' + i).trim().split(',').map(Number);
                });
                if (parsed.every(function(a) { return a.length === 3 && !a.some(isNaN); })) {
                    cols = parsed;
                }
            } catch (e) {}
        }
        refreshColors();

        if ('MutationObserver' in window) {
            new MutationObserver(refreshColors).observe(R, {
                attributes: true,
                attributeFilter: ['data-style', 'data-theme']
            });
        }

        function emit(x, y, vx, vy) {
            if (R.getAttribute('data-style') === 'professional') return;
            for (var i = 0; i < 2; i++) {
                ps.push({
                    x: x * S,
                    y: y * S,
                    vx: vx * 0.05 * S + (Math.random() - 0.5) * 0.5,
                    vy: vy * 0.05 * S + (Math.random() - 0.5) * 0.5,
                    l: 1,
                    r: (42 + Math.random() * 48) * S,
                    c: cols[(Math.random() * 3) | 0]
                });
            }
            if (ps.length > 120) ps.splice(0, ps.length - 120);
        }

        function move(x, y) {
            if (px >= 0 && !ghost) emit(x, y, x - px, y - py);
            else emit(x, y, 0, 0);
            ghost = false;
            px = x;
            py = y;
            if (!run && ps.length) {
                run = true;
                requestAnimationFrame(frame);
            }
        }

        window.addEventListener('pointermove', function(e) {
            if (e.pointerType !== 'touch') move(e.clientX, e.clientY);
        }, { passive: true });

        function frame() {
            cx.globalCompositeOperation = 'destination-out';
            cx.fillStyle = 'rgba(0,0,0,0.08)';
            cx.fillRect(0, 0, W, H);
            cx.globalCompositeOperation = 'source-over';

            for (var i = ps.length - 1; i >= 0; i--) {
                var p = ps[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= 0.96;
                p.vy *= 0.96;
                p.l -= 0.015;
                if (p.l <= 0) {
                    ps.splice(i, 1);
                    continue;
                }
                var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
                g.addColorStop(0, 'rgba(' + p.c + ',' + (0.22 * p.l) + ')');
                g.addColorStop(1, 'rgba(' + p.c + ',0)');
                cx.fillStyle = g;
                cx.beginPath();
                cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                cx.fill();
            }

            if (ps.length) {
                requestAnimationFrame(frame);
            } else {
                run = false;
                cx.clearRect(0, 0, W, H);
            }
        }
    })();
})();