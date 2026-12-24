(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Dual Theme Switcher (persisted)
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');
  var themeText = document.getElementById('theme-text');

  function applyTheme(theme) {
    var mode = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', mode);
    if (themeIcon) themeIcon.textContent = mode === 'dark' ? '☀' : '☾';
    if (themeText) themeText.textContent = mode === 'dark' ? 'Light' : 'Dark';
    try {
      window.localStorage.setItem('w_homepage_theme', mode);
    } catch (_) {}
  }

  var savedTheme = null;
  try { savedTheme = window.localStorage.getItem('w_homepage_theme'); } catch (_) {}
  applyTheme(savedTheme || 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // 2. Scroll Progress Bar
  var progressEl = document.getElementById('scroll-progress');
  function updateProgress() {
    if (!progressEl) return;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressEl.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 3. Interactive Terminal Tabs
  var TAB_CONTENT = {
    profile: [
      '<span class="tok-cmt">// wangzz887412-code · creative web lab</span>',
      '<span class="tok-kw">export const</span> <span class="tok-key">builder</span> = {',
      '  handle: <span class="tok-str">"wangzz887412-code"</span>,',
      '  focus: [<span class="tok-str">"Canvas Physics"</span>, <span class="tok-str">"Three.js"</span>, <span class="tok-str">"Multi-AI"</span>],',
      '  philosophy: <span class="tok-str">"Small steps. Real progress."</span>,',
      '  building: <span class="tok-kw">true</span>',
      '};<span class="cursor-blink"></span>'
    ].join('\n'),
    stack: [
      '{',
      '  <span class="tok-key">"frontend"</span>: [<span class="tok-str">"HTML5 Canvas"</span>, <span class="tok-str">"Web Audio API"</span>, <span class="tok-str">"Three.js"</span>],',
      '  <span class="tok-key">"languages"</span>: [<span class="tok-str">"JavaScript"</span>, <span class="tok-str">"Python"</span>, <span class="tok-str">"C (STM32)"</span>],',
      '  <span class="tok-key">"style"</span>: <span class="tok-str">"Zero-dependency, fast, tactile UI"</span>,',
      '  <span class="tok-key">"flagship"</span>: <span class="tok-str">"Ink &amp; Ripple · 墨韵渡舟"</span>',
      '}<span class="cursor-blink"></span>'
    ].join('\n'),
    now: [
      '<span class="tok-cmt"># Now on my desk</span>',
      '',
      '- Polishing <span class="tok-str">Ink &amp; Ripple</span> (echo stones &amp; lantern gates)',
      '- Exploring <span class="tok-str">Multi-AI</span> policy voting simulations',
      '- Shipping clean, tested code on <span class="tok-key">GitHub</span><span class="cursor-blink"></span>'
    ].join('\n')
  };

  var termBody = document.getElementById('terminal-body');
  var termTabs = document.querySelectorAll('.term-tab');

  function setTab(name) {
    if (!termBody || !TAB_CONTENT[name]) return;
    termBody.innerHTML = TAB_CONTENT[name];
    for (var i = 0; i < termTabs.length; i++) {
      var active = termTabs[i].dataset.tab === name;
      termTabs[i].classList.toggle('active', active);
      termTabs[i].setAttribute('aria-selected', String(active));
    }
  }
  for (var t = 0; t < termTabs.length; t++) {
    termTabs[t].addEventListener('click', function () {
      setTab(this.dataset.tab);
    });
  }
  setTab('profile');

  // 4. 3D Tilt + Card Spotlight Tracking
  var tiltCard = document.getElementById('tilt-card');
  if (tiltCard && !prefersReduced) {
    tiltCard.addEventListener('pointermove', function (e) {
      var rect = tiltCard.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;
      var rx = (0.5 - y) * 10;
      var ry = (x - 0.5) * 12;
      tiltCard.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      tiltCard.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      tiltCard.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    tiltCard.addEventListener('pointerleave', function () {
      tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  var spotCards = document.querySelectorAll('.bento-card, .desk-card');
  for (var s = 0; s < spotCards.length; s++) {
    (function (card) {
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left).toFixed(0) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top).toFixed(0) + 'px');
      });
    })(spotCards[s]);
  }

  // 5. Project Category Filter
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('#project-grid .bento-card');
  for (var f = 0; f < filterBtns.length; f++) {
    filterBtns[f].addEventListener('click', function () {
      var cat = this.dataset.filter;
      for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].classList.toggle('active', filterBtns[i] === this);
      }
      for (var j = 0; j < projectCards.length; j++) {
        var match = cat === 'all' || projectCards[j].dataset.cat === cat;
        projectCards[j].classList.toggle('is-hidden', !match);
      }
    });
  }

  // 6. Scroll Reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    for (var r = 0; r < reveals.length; r++) io.observe(reveals[r]);
  } else {
    for (var r2 = 0; r2 < reveals.length; r2++) reveals[r2].classList.add('is-visible');
  }

  // 7. Lightweight Interactive Constellation & Water-Ripple Canvas
  var canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReduced) {
    var ctx = canvas.getContext('2d');
    var W = 0;
    var H = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var particles = [];
    var ripples = [];
    var pointer = { x: -999, y: -999, active: false };
    var lastRippleAt = 0;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var targetCount = Math.min(54, Math.max(22, Math.floor((W * H) / 28000)));
      while (particles.length < targetCount) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.1 + Math.random() * 1.4
        });
      }
      if (particles.length > targetCount) particles.length = targetCount;
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    window.addEventListener('pointermove', function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      var now = performance.now();
      if (now - lastRippleAt > 260) {
        lastRippleAt = now;
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 78, alpha: 0.28 });
        if (ripples.length > 8) ripples.shift();
      }
    }, { passive: true });

    window.addEventListener('pointerdown', function (e) {
      ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 135, alpha: 0.45 });
    }, { passive: true });

    function frame() {
      ctx.clearRect(0, 0, W, H);
      var isDark = root.getAttribute('data-theme') !== 'light';
      var dotRgb = isDark ? '125, 211, 252' : '31, 107, 82';
      var lineRgb = isDark ? '148, 175, 224' : '31, 107, 82';

      // Particles & gentle constellation links
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        if (pointer.active) {
          var dx = pointer.x - p.x;
          var dy = pointer.y - p.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            ctx.strokeStyle = 'rgba(' + dotRgb + ', ' + ((1 - dist / 140) * 0.22).toFixed(3) + ')';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.strokeStyle = 'rgba(' + lineRgb + ', ' + ((1 - d / 120) * (isDark ? 0.12 : 0.08)).toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(' + dotRgb + ', ' + (isDark ? 0.42 : 0.28) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft water-ripple rings
      for (var k = ripples.length - 1; k >= 0; k--) {
        var rp = ripples[k];
        rp.r += 2.2;
        rp.alpha *= 0.955;
        if (rp.r >= rp.maxR || rp.alpha < 0.015) {
          ripples.splice(k, 1);
          continue;
        }
        ctx.strokeStyle = 'rgba(' + dotRgb + ', ' + rp.alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      window.requestAnimationFrame(frame);
    }

    window.requestAnimationFrame(frame);
  }
})();
