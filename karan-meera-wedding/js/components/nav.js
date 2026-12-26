/* Navigation: fixed bar, scroll progress, active section, mobile menu. */
(function (KM) {
  var LINKS = [
    { href: '#story', label: 'Our Story' },
    { href: '#celebrations', label: 'Celebrations' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#invitation', label: 'Invitation' },
    { href: '#venues', label: 'Venues' },
  ];

  KM.Nav = {
    render: function (mount) {
      var W = window.WEDDING;
      var g = KM.esc(W.couple.bride.name), b = KM.esc(W.couple.groom.name); // bride's side: Meera first
      mount.innerHTML =
        '<div class="nav__bar wrap">' +
        '<a class="nav__brand" href="#top" aria-label="' + g + ' and ' + b + ' — back to top">' +
        KM.Logo.monogram({ decorative: true, className: 'nav__mono' }) +
        '<span class="nav__brand-text">' + g + ' <i>&amp;</i> ' + b + '</span></a>' +
        '<nav class="nav__links" aria-label="Primary"><ul>' +
        LINKS.filter(function (l) { return l.href !== '#invitation'; }).map(function (l) { return '<li><a href="' + l.href + '">' + l.label + '</a></li>'; }).join('') +
        '</ul></nav>' +
        '<a class="btn btn--sm nav__cta" href="#invitation">Invitation</a>' +
        '<button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu"><span class="nav__toggle-lines" aria-hidden="true"><i></i><i></i></span><span class="visually-hidden">Open menu</span></button>' +
        '</div>' +
        '<div class="nav__progress" aria-hidden="true"><span></span></div>';

      var menu = document.getElementById('menu');
      menu.innerHTML =
        '<div class="menu__inner wrap">' +
        '<div class="menu__mark" aria-hidden="true">' + KM.Logo.monogram({ decorative: true }) + '</div>' +
        '<nav aria-label="Menu"><ol class="menu__list">' +
        LINKS.map(function (l, i) {
          return '<li><a href="' + l.href + '"><span class="menu__num">0' + (i + 1) + '</span><span class="menu__label">' + l.label + '</span></a></li>';
        }).join('') +
        '</ol></nav>' +
        '<p class="menu__blessing"><span class="deva" lang="hi">' + KM.esc(W.blessing.greetingDevanagari) + '</span></p>' +
        '</div>';

      var tabs = document.createElement('nav');
      tabs.className = 'tabbar'; tabs.setAttribute('aria-label', 'Sections');
      var TI = { '#story': 'story', '#celebrations': 'calendar', '#gallery': 'image', '#invitation': 'mail', '#venues': 'pin' };
      var TL = { '#story': 'Story', '#celebrations': 'Events', '#gallery': 'Gallery', '#invitation': 'Invite', '#venues': 'Venues' };
      tabs.innerHTML = '<span class="tabbar__dot" aria-hidden="true"></span>' + LINKS.map(function (l) {
        return '<a href="' + l.href + '" data-tab="' + l.href + '">' + KM.Art.icon(TI[l.href]) + '<span>' + TL[l.href] + '</span></a>';
      }).join('');
      document.body.appendChild(tabs);
      var tl = KM.$$('a', tabs), dot = KM.$('.tabbar__dot', tabs), lastY = window.scrollY;
      function mark(href) {
        tl.forEach(function (a, i) {
          var on = a.getAttribute('data-tab') === href;
          a.classList.toggle('is-on', on);
          if (on) dot.style.setProperty('--i', i);
        });
        dot.classList.toggle('is-off', !href);
      }
      var secs = LINKS.map(function (l) { return document.querySelector(l.href); }).filter(Boolean);
      window.addEventListener('scroll', function () {
        var y = window.scrollY, cur = '';
        secs.forEach(function (sec) { var r = sec.getBoundingClientRect(); if (r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.35) cur = '#' + sec.id; });
        mark(cur);
        tabs.classList.toggle('is-hidden', y > lastY + 6 && y > 400);
        if (y < lastY - 6 || y < 400) tabs.classList.remove('is-hidden');
        lastY = y;
      }, { passive: true });
      tabs.addEventListener('click', function () { if (navigator.vibrate) navigator.vibrate(8); });
      mark('');

      this.bind(mount, menu);
    },

    bind: function (nav, menu) {
      var toggle = KM.$('.nav__toggle', nav);
      var label = KM.$('.visually-hidden', toggle);
      function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        label.textContent = open ? 'Close menu' : 'Open menu';
        document.documentElement.classList.toggle('menu-open', open);
        if (open) {
          menu.hidden = false;
          requestAnimationFrame(function () { menu.classList.add('is-open'); });
          var first = KM.$('a', menu);
          if (first) setTimeout(function () { first.focus(); }, 50);
        } else {
          menu.classList.remove('is-open');
          setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 500);
        }
      }
      toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
      });
      window.addEventListener('resize', function () { if (window.innerWidth >= 1100 && menu.classList.contains('is-open')) setOpen(false); });

      // Hide on scroll down / show on scroll up, solid after hero.
      var lastY = window.scrollY, bar = KM.$('.nav__progress span', nav);
      KM.onScroll(function (y) {
        nav.classList.toggle('is-solid', y > 40);
        var goingDown = y > lastY + 4, goingUp = y < lastY - 4;
        if (goingDown && y > window.innerHeight * 0.8 && !document.documentElement.classList.contains('menu-open')) nav.classList.add('is-hidden');
        else if (goingUp || y < 100) nav.classList.remove('is-hidden');
        lastY = y;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0).toFixed(4) + ')';
      });
      nav.addEventListener('focusin', function () { nav.classList.remove('is-hidden'); });

      // Active section
      var links = KM.$$('a[href^="#"]', nav).concat(KM.$$('a[href^="#"]', menu));
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var id = '#' + en.target.id;
            links.forEach(function (a) {
              if (a.classList.contains('nav__brand')) return;
              var on = a.getAttribute('href') === id;
              a.classList.toggle('is-active', on);
              if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
            });
          });
        }, { rootMargin: '-45% 0px -50% 0px' });
        LINKS.forEach(function (l) { var s = document.querySelector(l.href); if (s) io.observe(s); });
      }
    },
  };
})(window.KM);
