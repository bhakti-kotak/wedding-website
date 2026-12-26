/* ==========================================================================
   Motion system — one rAF-throttled scroll loop drives everything.
   • Reveals (fade / mask / word-split)          — IntersectionObserver
   • Hero "fly into the arch" pin                 — desktop
   • Horizontal story filmstrip                   — desktop
   • Scroll-linked progress (--p) & section expand
   • Parallax, spin, velocity marquee, magnetic buttons, pointer drift
   With prefers-reduced-motion everything resolves to its final state.
   ========================================================================== */
(function (KM) {
  var subs = [];
  var ticking = false;
  var vel = 0, lastY = window.scrollY;
  function run() {
    ticking = false;
    var y = window.scrollY;
    vel = vel * 0.8 + (y - lastY) * 0.2;
    lastY = y;
    for (var i = 0; i < subs.length; i++) subs[i](y);
  }
  KM.onScroll = function (fn) { subs.push(fn); fn(window.scrollY); };
  KM.scrollVelocity = function () { return vel; };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  window.addEventListener('resize', function () { requestAnimationFrame(run); });

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var root = document.documentElement;

  KM.Motion = {
    init: function () {
      var reduce = KM.reducedMotion();
      if (!reduce) root.classList.add('motion-ok');
      this.split();
      this.fill();
      this.reveals();
      this.progress();
      if (reduce) { if (KM.Music) { KM.Music.mountButton(); KM.Music.autostart(); } return; }
      this.intro();
      this.cursor();
      this.touchFx();
      this.tilt();
      this.skew();
      this.stack();
      this.hero();
      this.hscroll();
      this.parallax();
      this.spin();
      this.marquee();
      this.pointer();
      this.magnetic();
    },

    /* Split headings into masked words: <span class="w"><span class="w__i">…</span></span> */
    split: function () {
      var sel = '[data-split], .story__line, .chapter-head__title, .memory__title, .part__title, .event--chundri .event__title, .celebrations__intro h2, .gallery__head h2, .invite__head h2, .venues__head h2, .story__quote p, .venue__name, .event--placeholder .event__title';
      KM.$$(sel).forEach(function (el) {
        if (el.classList.contains('split')) return;
        var n = 0;
        (function walk(node) {
          Array.prototype.slice.call(node.childNodes).forEach(function (c) {
            if (c.nodeType === 3) {
              var parts = c.textContent.split(/(\s+)/);
              var frag = document.createDocumentFragment();
              parts.forEach(function (p) {
                if (!p) return;
                if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
                var w = document.createElement('span'); w.className = 'w';
                var i = document.createElement('span'); i.className = 'w__i'; i.style.setProperty('--wi', n++);
                i.textContent = p; w.appendChild(i); frag.appendChild(w);
              });
              node.replaceChild(frag, c);
            } else if (c.nodeType === 1 && !c.classList.contains('w')) walk(c);
          });
        })(el);
        el.classList.add('split');
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
      });
    },

    reveals: function () {
      var els = KM.$$('.reveal, .reveal-mask');
      if (!('IntersectionObserver' in window) || KM.reducedMotion()) {
        els.forEach(function (el) { el.classList.add('is-in'); });
        return;
      }
      /* A fully clipped element (clip-path inset 100%) never reports an
         intersection, so masked reveals are observed through their parent. */
      var map = new Map();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          (map.get(en.target) || []).forEach(function (el) { el.classList.add('is-in'); });
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
      els.forEach(function (el) {
        var t = el.classList.contains('reveal-mask') ? el.parentElement : el;
        if (!map.has(t)) { map.set(t, []); io.observe(t); }
        map.get(t).push(el);
      });
    },

    /* [data-progress]         --p: 0 when the element's top is at 70% of the viewport, 1 when its bottom is.
       [data-progress="enter"] --p: 0 as it enters from the bottom, 1 once its top is ~15% from the top. */
    progress: function () {
      var els = KM.$$('[data-progress]');
      if (KM.reducedMotion()) { els.forEach(function (el) { el.style.setProperty('--p', 1); }); return; }
      KM.onScroll(function () {
        var vh = window.innerHeight;
        for (var i = 0; i < els.length; i++) {
          var el = els[i], r = el.getBoundingClientRect();
          if (r.bottom < -vh || r.top > vh * 2) continue;
          var p = el.getAttribute('data-progress') === 'enter'
            ? (vh - r.top) / (vh * 0.85)
            : (vh * 0.7 - r.top) / (r.height || 1);
          el.style.setProperty('--p', clamp(p, 0, 1).toFixed(4));
        }
      });
    },

    /* [data-fill] paragraphs: words light up one by one as you scroll. */
    fill: function () {
      KM.$$('[data-fill]').forEach(function (el) {
        var words = el.textContent.trim().split(/\s+/);
        el.innerHTML = words.map(function (w, i) { return '<span class="fw" style="--wi:' + i + '">' + KM.esc(w) + '</span>'; }).join(' ');
        el.style.setProperty('--n', words.length);
        el.classList.add('fill');
        if (KM.reducedMotion()) { el.style.setProperty('--fp', 1); return; }
        KM.onScroll(function () {
          var r = el.getBoundingClientRect(), vh = window.innerHeight;
          var p = clamp((vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.5), 0, 1);
          el.style.setProperty('--fp', p.toFixed(4));
        });
      });
    },

    /* Opening curtain: the monogram writes itself, then the guest chooses to
       enter with or without music. Shown once per visit. */
    intro: function () {
      try { if (sessionStorage.getItem('km-intro')) { if (KM.Music) { KM.Music.mountButton(); KM.Music.autostart(); } return; } } catch (err) {}
      var W = window.WEDDING;
      var el = document.createElement('div');
      el.className = 'intro on-dark';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'Welcome');
      el.innerHTML =
        '<span class="intro__orb intro__orb--a" aria-hidden="true"></span><span class="intro__orb intro__orb--b" aria-hidden="true"></span>' +
        '<div class="intro__dust" aria-hidden="true">' + (function () {
          var h = '';
          for (var i = 0; i < 28; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (2 + Math.random() * 4).toFixed(1) + 'px;--du:' + (7 + Math.random() * 8).toFixed(1) + 's;--dl:' + (-Math.random() * 12).toFixed(1) + 's;--dx:' + ((Math.random() - 0.5) * 80).toFixed(0) + 'px"></i>';
          return h;
        })() + '</div>' +
        '<div class="intro__rings" aria-hidden="true"><i></i><i></i><i></i></div>' +
        '<div class="intro__inner">' +
        '<div class="intro__mono" aria-hidden="true">' + KM.Logo.monogram({ decorative: true, className: 'is-animated' }) + '</div>' +
        '<p class="intro__deva deva" lang="hi">॥ जय श्री कृष्ण ॥</p>' +
        '<p class="intro__names">' + KM.esc(W.couple.bride.name) + ' <em>&amp;</em> ' + KM.esc(W.couple.groom.name) + '</p>' +
        '<p class="intro__date">' + KM.esc(W.hero.dateLabel || '') + '</p>' +
        '<div class="intro__actions"><button type="button" class="intro__btn intro__btn--main" data-enter>Tap to enter</button></div>' +
        '</div>';
      document.body.appendChild(el);
      root.classList.add('intro-on');
      var done = false;
      function lift(withMusic) {
        if (done) return; done = true;
        try { sessionStorage.setItem('km-intro', '1'); } catch (err) {}
        if (KM.Music) { KM.Music.play(); KM.Music.mountButton(); }
        el.classList.add('is-out');
        root.classList.remove('intro-on');
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1500);
      }
      KM.$$('[data-enter]', el).forEach(function (b) {
        b.addEventListener('click', function () { lift(true); });
      });
      var first = KM.$('[data-enter]', el);
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 900);
    },

    /* Sparkle cursor: a glowing star follows the pointer, leaving a trail of
       gold & rose sparks; a tap sets off a little firework. */
    touchFx: function () {
      if (!window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
      var cv = document.createElement('canvas');
      cv.className = 'fx-canvas'; cv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cv);
      var cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), ps = [], run = false;
      function size() { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size(); window.addEventListener('resize', size);
      var cols = ['#e7c987', '#d9a441', '#f2e2b8', '#c26a7a', '#ffffff'];
      function spawn(x, y, n, sp) {
        for (var i = 0; i < n; i++) {
          var a = Math.random() * 6.283, v = (Math.random() * 0.6 + 0.4) * sp;
          ps.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.4, l: 1, r: Math.random() * 2 + 1, c: cols[(Math.random() * cols.length) | 0] });
        }
        if (!run) { run = true; requestAnimationFrame(loop); }
      }
      function loop() {
        cx.clearRect(0, 0, innerWidth, innerHeight);
        ps = ps.filter(function (p) { return p.l > 0; });
        ps.forEach(function (p) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.l -= 0.022;
          cx.globalAlpha = Math.max(p.l, 0); cx.fillStyle = p.c;
          cx.beginPath(); cx.arc(p.x, p.y, p.r * p.l + 0.4, 0, 6.283); cx.fill();
        });
        if (ps.length) requestAnimationFrame(loop); else run = false;
      }
      var lt = 0;
      window.addEventListener('touchmove', function (ev) { var t = ev.touches[0], n = Date.now(); if (n - lt > 40) { lt = n; spawn(t.clientX, t.clientY, 2, 1.1); } }, { passive: true });
      window.addEventListener('touchstart', function (ev) { var t = ev.touches[0]; spawn(t.clientX, t.clientY, 26, 3.4); if (navigator.vibrate) navigator.vibrate(6); }, { passive: true });
    },

    cursor: function () {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      var cv = document.createElement('canvas');
      cv.className = 'fx-canvas'; cv.setAttribute('aria-hidden', 'true');
      var head = document.createElement('div');
      head.className = 'fx-head'; head.setAttribute('aria-hidden', 'true');
      head.innerHTML = '<svg viewBox="-12 -12 24 24"><path d="M0,-11 C1,-3 3,-1 11,0 C3,1 1,3 0,11 C-1,3 -3,1 -11,0 C-3,-1 -1,-3 0,-11Z"/></svg>';
      document.body.appendChild(cv); document.body.appendChild(head);
      root.classList.add('fx-cursor');
      var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0;
      function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size(); window.addEventListener('resize', size);
      var COLORS = ['#e9b949', '#d99430', '#cdad74', '#e8b9b0', '#c9506b', '#f3dfb8', '#a85a63'];
      var ps = [], raf = 0, lx = -1, ly = -1, over = false;
      function spark(x, y, o) {
        ps.push({ x: x, y: y, vx: o.vx, vy: o.vy, g: o.g || 0, life: 0, max: o.max, r: o.r, c: COLORS[(Math.random() * COLORS.length) | 0], star: o.star, rot: Math.random() * 3, line: o.line });
      }
      function draw() {
        ctx.clearRect(0, 0, W, H);
        for (var i = ps.length - 1; i >= 0; i--) {
          var p = ps[i]; p.life += 16;
          var k = p.life / p.max;
          if (k >= 1) { ps.splice(i, 1); continue; }
          var px = p.x, py = p.y;
          p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g; p.x += p.vx; p.y += p.vy;
          ctx.globalAlpha = (1 - k) * (1 - k); ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
          if (p.line) {
            ctx.lineWidth = p.r * (1 - k) + 0.4; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(p.x, p.y); ctx.stroke();
          } else if (p.star) {
            var s = p.r * (1 - k * 0.6);
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + k * 2);
            ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.12, -s * 0.12, s, 0); ctx.quadraticCurveTo(s * 0.12, s * 0.12, 0, s);
            ctx.quadraticCurveTo(-s * 0.12, s * 0.12, -s, 0); ctx.quadraticCurveTo(-s * 0.12, -s * 0.12, 0, -s); ctx.fill(); ctx.restore();
          } else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, 6.283); ctx.fill(); }
        }
        ctx.globalAlpha = 1;
        raf = ps.length ? requestAnimationFrame(draw) : 0;
        if (!raf) ctx.clearRect(0, 0, W, H);
      }
      function kick() { if (!raf) raf = requestAnimationFrame(draw); }
      document.addEventListener('pointermove', function (e) {
        head.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
        head.classList.add('is-on');
        var t = e.target.closest && e.target.closest('a, button, [role="button"], label');
        if (!!t !== over) { over = !!t; head.classList.toggle('is-link', over); }
        if (lx >= 0) {
          var dx = e.clientX - lx, dy = e.clientY - ly, d = Math.sqrt(dx * dx + dy * dy);
          var n = Math.min(4, 1 + Math.floor(d / 14));
          for (var i = 0; i < n; i++) {
            var f = Math.random();
            spark(lx + dx * f, ly + dy * f, { vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.2) * 0.7, g: 0.012, max: 650 + Math.random() * 500, r: 1.4 + Math.random() * (over ? 3.4 : 2.6), star: Math.random() < 0.45 });
          }
          kick();
        }
        lx = e.clientX; ly = e.clientY;
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', function () { head.classList.remove('is-on'); lx = -1; });
      document.addEventListener('pointerdown', function (e) {
        head.classList.add('is-down');
        var n = 34;
        for (var i = 0; i < n; i++) {
          var a = (i / n) * 6.283 + Math.random() * 0.2, v = 2.2 + Math.random() * 4.2;
          spark(e.clientX, e.clientY, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.07, max: 750 + Math.random() * 600, r: 1.2 + Math.random() * 2.2, line: i % 3 !== 0, star: i % 3 === 0 });
        }
        kick();
      });
      document.addEventListener('pointerup', function () { head.classList.remove('is-down'); });
    },

    /* Stacked function cards: each card settles over the previous one, which
       recedes slightly (desktop only; on phones the cards simply follow on). */
    stack: function () {
      var cards = KM.$$('.fcard');
      if (cards.length < 2) return;
      var mq = window.matchMedia('(min-width: 900px) and (min-height: 600px)');
      KM.onScroll(function () {
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i], nx = cards[i + 1];
          if (!mq.matches || !nx) { c.style.setProperty('--k', 0); continue; }
          var r = c.getBoundingClientRect(), n = nx.getBoundingClientRect();
          var span = r.height * 0.85;
          var k = clamp(1 - (n.top - r.top - 26) / span, 0, 1);
          c.style.setProperty('--k', k.toFixed(3));
        }
      });
    },

    /* Gallery tiles, venue maps & polaroids tilt toward the pointer, with a soft glare. */
    tilt: function () {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      KM.$$('.g-item__btn, .venue__map, .polaroid').forEach(function (el) {
        el.classList.add('tilt');
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
          el.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2) + 'deg');
          el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
          el.classList.add('is-tilting');
        });
        el.addEventListener('pointerleave', function () {
          el.classList.remove('is-tilting');
          el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
        });
      });
    },

    /* The gallery leans slightly with scroll speed, then springs back. */
    skew: function () {
      var grid = KM.$('.gallery__grid');
      if (!grid || !window.matchMedia('(min-width: 760px)').matches) return;
      var last = window.scrollY, cur = 0, raf = 0;
      function loop() {
        var y = window.scrollY, target = clamp((y - last) * 0.1, -3, 3);
        last = y;
        cur += (target - cur) * 0.12;
        if (Math.abs(cur) > 0.01 || Math.abs(target) > 0.01) {
          grid.style.setProperty('--sk', cur.toFixed(3) + 'deg');
          raf = requestAnimationFrame(loop);
        } else { raf = 0; grid.style.setProperty('--sk', '0deg'); }
      }
      window.addEventListener('scroll', function () { if (!raf) { last = window.scrollY; raf = requestAnimationFrame(loop); } }, { passive: true });
    },

    /* A shower of marigold & rose petals (used when the invitation opens). */
    petals: function (host, count) {
      if (KM.reducedMotion() || !host) return;
      var box = document.createElement('div');
      box.className = 'petals';
      box.setAttribute('aria-hidden', 'true');
      var colors = ['var(--marigold)', 'var(--haldi)', 'var(--blush)', 'var(--terracotta-soft)', 'var(--gold-soft)'];
      var html = '';
      for (var i = 0; i < (count || 36); i++) {
        html += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;--c:' + colors[i % colors.length] +
          ';--dl:' + (Math.random() * 0.9).toFixed(2) + 's;--du:' + (2.6 + Math.random() * 2.2).toFixed(2) +
          's;--dx:' + ((Math.random() - 0.5) * 220).toFixed(0) + 'px;--r:' + (Math.random() * 720 - 360).toFixed(0) +
          'deg;--s:' + (0.6 + Math.random() * 0.8).toFixed(2) + '"></i>';
      }
      box.innerHTML = html;
      host.appendChild(box);
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 6000);
    },

    /* Desktop: the hero pins and the camera flies into the terracotta arch. */
    hero: function () {
      var hero = KM.$('.hero'), wrap = KM.$('.hero__arch-wrap'), arch = KM.$('.hero__arch');
      if (!hero || !wrap) return;
      var mq = window.matchMedia('(min-width: 1000px) and (min-height: 600px)');
      var geo = null;
      function measure() {
        var on = mq.matches;
        root.classList.toggle('hero-pinned', on);
        arch.style.transform = '';
        if (!on) { geo = null; hero.style.removeProperty('--hp'); return; }
        var r = wrap.getBoundingClientRect(), s = KM.$('.hero__sticky').getBoundingClientRect();
        var vw = window.innerWidth, vh = window.innerHeight;
        geo = {
          dx: vw / 2 - (r.left - s.left + r.width / 2),
          dy: vh / 2 - (r.top - s.top + r.height * 0.72),
          s: Math.max((vw * 1.08) / r.width, (vh * 1.15) / (r.height * 0.56)),
        };
      }
      measure();
      window.addEventListener('resize', measure);
      KM.onScroll(function () {
        if (!geo) return;
        var r = hero.getBoundingClientRect();
        var p = clamp(-r.top / (r.height - window.innerHeight), 0, 1);
        hero.style.setProperty('--hp', p.toFixed(4));
        var q = ease(clamp(p / 0.72, 0, 1));
        arch.style.transformOrigin = '50% 72%';
        arch.style.transform = 'translate3d(' + (geo.dx * q).toFixed(1) + 'px,' + (geo.dy * q).toFixed(1) + 'px,0) scale(' + (1 + (geo.s - 1) * Math.pow(q, 1.6)).toFixed(3) + ')';
      });
    },

    /* Desktop: vertical scroll drives a horizontal filmstrip ([data-hscroll]). */
    hscroll: function () {
      KM.$$('[data-hscroll]').forEach(function (el) {
        var track = KM.$('.chapters__track', el);
        var mq = window.matchMedia('(min-width: 900px)');
        var dist = 0;
        function measure() {
          var on = mq.matches;
          el.classList.toggle('is-horizontal', on);
          track.style.transform = '';
          if (!on) { el.style.height = ''; return; }
          dist = Math.max(0, track.scrollWidth - window.innerWidth);
          el.style.height = (dist + window.innerHeight) + 'px';
        }
        measure();
        window.addEventListener('resize', measure);
        window.addEventListener('load', measure);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
        KM.onScroll(function () {
          if (!el.classList.contains('is-horizontal')) return;
          var r = el.getBoundingClientRect();
          var p = dist ? clamp(-r.top / dist, 0, 1) : 0;
          track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
          el.style.setProperty('--hp', p.toFixed(4));
        });
      });
    },

    /* data-parallax="0.08" → drifts by 8% of its distance from the viewport centre. */
    parallax: function () {
      var els = KM.$$('[data-parallax]');
      var mq = window.matchMedia('(min-width: 760px)');
      KM.onScroll(function () {
        var vh = window.innerHeight;
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (!mq.matches) { el.style.translate = ''; continue; }
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          var off = (r.top + r.height / 2 - vh / 2) * (parseFloat(el.getAttribute('data-parallax')) || 0);
          el.style.translate = '0 ' + off.toFixed(1) + 'px';
        }
      });
    },

    /* data-spin="0.06" → rotates with scroll. */
    spin: function () {
      var els = KM.$$('[data-spin]');
      KM.onScroll(function (y) {
        els.forEach(function (el) { el.style.rotate = (y * parseFloat(el.getAttribute('data-spin'))).toFixed(2) + 'deg'; });
      });
    },

    /* Marquee: drifts on its own, accelerates and reverses with scroll velocity. */
    marquee: function () {
      var track = KM.$('.marquee__track');
      if (!track) return;
      root.classList.add('marquee-js');
      var x = 0, dir = -1, half = 0;
      function measure() { half = track.scrollWidth / 2; }
      measure();
      window.addEventListener('resize', measure);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      var visible = true;
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(track);
      (function loop() {
        if (visible && half) {
          var v = KM.scrollVelocity();
          if (Math.abs(v) > 1) dir = v > 0 ? -1 : 1;
          x += dir * (0.6 + Math.min(Math.abs(v) * 0.35, 14));
          if (x <= -half) x += half;
          if (x > 0) x -= half;
          track.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
        }
        requestAnimationFrame(loop);
      })();
    },

    /* Gentle pointer drift on the hero artwork (fine pointers only). */
    pointer: function () {
      var hero = KM.$('.hero');
      if (!hero || !window.matchMedia('(pointer: fine)').matches) return;
      var targets = KM.$$('[data-drift]', hero), raf;
      hero.addEventListener('pointermove', function (e) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
          targets.forEach(function (t) {
            var s = parseFloat(t.getAttribute('data-drift'));
            t.style.transform = 'translate3d(' + (x * s).toFixed(2) + 'px,' + (y * s).toFixed(2) + 'px,0)';
          });
        });
      });
      hero.addEventListener('pointerleave', function () { targets.forEach(function (t) { t.style.transform = ''; }); });
    },

    /* Buttons lean a few pixels toward the pointer. */
    magnetic: function () {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      document.addEventListener('pointermove', function (e) {
        var b = e.target.closest && e.target.closest('.btn');
        if (!b) return;
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.translate = (x * 8).toFixed(1) + 'px ' + (y * 6).toFixed(1) + 'px';
        if (!b._mag) { b._mag = true; b.addEventListener('pointerleave', function () { b.style.translate = ''; }); }
      });
    },
  };
})(window.KM);
