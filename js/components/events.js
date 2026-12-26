/* Celebrations: the journey timeline, completed memories and upcoming
   functions — each upcoming function has its own art-directed layout. */
(function (KM) {
  var e = KM.esc;

  /* ------------------------------------------------------------ shared */
  function details(ev, opts) {
    opts = opts || {};
    var d = KM.date(ev.date), v = KM.venue(ev.venueId);
    var items = [];
    items.push(
      '<div class="details__item details__item--date"><dt class="label">Date</dt><dd>' +
        (d ? '<span class="details__day">' + d.day + '</span><span class="details__dm">' + d.month + ' ' + d.year + '<br><span class="details__wd">' + d.weekday + '</span></span>'
           : '<span class="details__dm">To be announced</span>') +
        '</dd></div>'
    );
    items.push('<div class="details__item"><dt class="label">Time</dt><dd>' + (ev.timeLabel ? e(ev.timeLabel) : 'To be announced') + '</dd></div>');
    items.push(
      '<div class="details__item details__item--venue"><dt class="label">Venue</dt><dd>' +
        (v ? '<strong>' + e(v.name) + '</strong>' + [v.address, v.city].filter(Boolean).map(function (x) { return '<br>' + e(x); }).join('')
           : 'To be announced') +
        '</dd></div>'
    );
    return '<dl class="details' + (opts.className ? ' ' + opts.className : '') + '">' + items.join('') + '</dl>';
  }

  function flag(ev) {
    if (ev.confirmed) return '';
    return (
      '<p class="event__flag"><span class="tag tag--tbc">To be confirmed</span>' +
      '<span class="event__flag-text">From the printed invitation — date, time &amp; venue awaiting confirmation.</span></p>'
    );
  }

  function actions(ev, dark) {
    var v = KM.venue(ev.venueId);
    if (!v) return '';
    return (
      '<div class="event__actions"><a class="go" href="' + e(KM.directionsUrl(v)) + '" target="_blank" rel="noopener" aria-label="Get directions to ' + e(v.name) + '">' +
      '<span>Get directions</span>' + KM.Art.icon('arrow') + '</a></div>'
    );
  }

  function videoTile(ev, tone) {
    if (!ev.video || !ev.video.src) return '';
    return (
      '<button class="film" type="button" data-film="' + e(ev.id) + '">' +
      KM.media({ src: ev.video.poster, alt: ev.name + ' film', file: ev.video.poster }, { tone: tone, ratio: '16/9', label: 'Film' }) +
      '<span class="film__play">' + KM.Art.icon('play') + '<span>Watch the film</span></span></button>'
    );
  }

  /* ------------------------------------------------------------ journey */
  function journey(all) {
    var doneCount = all.filter(function (x) { return x.status === 'completed'; }).length;
    return (
      '<ol class="journey reveal" data-progress="enter" style="--done:' + doneCount + ';--total:' + all.length + '">' +
      all.map(function (ev) {
        var d = KM.date(ev.date);
        var when = ev.status === 'completed' ? (d ? d.day + ' ' + d.monthShort + ' ' + d.year : 'Celebrated') : ev.theme === 'placeholder' ? 'To follow' : d ? d.day + ' ' + d.monthShort : 'To be announced';
        return (
          '<li class="journey__item' + (ev.status === 'completed' ? ' is-done' : '') + '">' +
          '<a href="#ev-' + e(ev.id) + '"><span class="journey__dot" aria-hidden="true"></span>' +
          '<span class="journey__name">' + e(KM.eventLabel(ev)) + '</span>' +
          '<span class="journey__when">' + e(when) + (ev.status !== 'completed' && ev.theme !== 'placeholder' && !ev.confirmed ? '<abbr title="To be confirmed">*</abbr>' : '') + '</span></a></li>'
        );
      }).join('') +
      '</ol>'
    );
  }

  function countdown() {
    var w = (window.WEDDING.events.filter(function (x) { return x.id === 'wedding'; })[0] || {}).date;
    if (!w) return '';
    return (
      '<div class="countdown reveal" data-countdown="' + e(w) + 'T17:00:00" role="timer" aria-label="Time until the wedding">' +
      ['days', 'hours', 'minutes', 'seconds'].map(function (u) {
        return '<div class="countdown__cell"><b data-u="' + u + '">00</b><small>' + u + '</small></div>';
      }).join('') +
      '</div>'
    );
  }

  /* ------------------------------------------------------------ memories */
  function memory(ev, i) {
    var meethi = ev.theme === 'meethi';
    var tone = meethi ? 'blush' : 'wine';
    var photos = ev.photos.slice(0, 3).map(function (p, k) {
      var m = KM.media(p, { tone: k === 1 ? (meethi ? 'haldi' : 'blush') : tone });
      return meethi
        ? '<figure class="polaroid polaroid--' + (k + 1) + ' reveal" style="--d:' + (0.1 + k * 0.12) + 's">' + m + '<figcaption>' + e(p.caption || ev.name) + '</figcaption></figure>'
        : '<figure class="memory__ph memory__ph--' + (k + 1) + ' reveal-mask" data-parallax="' + [0, 0.05, -0.04][k] + '" style="--d:' + (k * 0.12) + 's">' + m + '</figure>';
    }).join('');
    var d = KM.date(ev.date);
    var dateText = ev.dateLabel || (d ? d.full : '');
    return (
      '<article class="memory memory--' + ev.theme + (i % 2 ? ' memory--alt' : '') + '" id="ev-' + e(ev.id) + '" aria-labelledby="t-' + e(ev.id) + '">' +
      '<div class="memory__text reveal">' +
      '<div class="memory__motif" aria-hidden="true">' + (meethi ? KM.Art.mithai() : KM.Art.rings()) + '</div>' +
      '<span class="tag tag--done">Celebrated</span>' +
      '<h4 class="memory__title" id="t-' + e(ev.id) + '">' + e(ev.name) + '</h4>' +
      '<p class="memory__kicker script">' + e(ev.kicker) + '</p>' +
      (dateText || ev.venue ? '<p class="memory__date label">' + e(dateText) + (dateText && ev.venue ? ' · ' : '') + e(ev.venue || '') + '</p>' : '') +
      '<p class="memory__desc">' + e(ev.description) + '</p>' +
      '</div>' +
      '<div class="memory__photos">' + photos + videoTile(ev, tone) + '</div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------ upcoming */
  function index(n, total) {
    return '<p class="event__index label"><span>' + String(n).padStart(2, '0') + '</span> / ' + String(total).padStart(2, '0') + '</p>';
  }

  var layouts = {
    pithi: function (ev, n, total) {
      var parts = (ev.parts || []).map(function (p, k) {
        return (
          '<div class="part reveal" style="--d:' + (0.1 + k * 0.12) + 's">' +
          '<span class="part__num" aria-hidden="true">' + String(k + 1).padStart(2, '0') + '</span>' +
          '<h4 class="part__title">' + e(p.title) + '</h4>' +
          '<p class="part__of"><i>of</i> <span class="script">' + e(p.of) + '</span></p>' +
          (p.relation ? '<p class="part__rel label">' + e(p.relation) + '</p>' : '') +
          (p.note ? '<p class="part__note">' + e(p.note) + '</p>' : '') +
          '</div>'
        );
      }).join('');
      return (
        '<div class="wrap event__grid">' +
        '<div class="event__visual" aria-hidden="false">' +
        '<div class="event__art event__art--pithi reveal-mask"><div class="arch-ogee event__shape"><span class="event__art-orb"></span><div class="event__art-fig" data-spin="0.05">' + KM.Art.marigold() + '</div></div></div>' +
        '</div>' +
        '<div class="event__body">' +
        index(n, total) +
        '<p class="event__kicker script reveal">' + e(ev.kicker) + '</p>' +
        '<h3 class="visually-hidden" id="t-' + e(ev.id) + '">' + e(ev.name) + '</h3>' +
        '<div class="parts">' + parts + '</div>' +
        '<p class="event__desc reveal">' + e(ev.description) + '</p>' +
        details(ev) + flag(ev) + actions(ev) +
        '</div></div>'
      );
    },

    chundri: function (ev, n, total) {
      var p = (ev.parts || [])[0] || {};
      return (
        '<div class="wrap">' +
        '<header class="event__head">' +
        index(n, total) +
        '<p class="event__kicker script reveal">' + e(ev.kicker) + '</p>' +
        '<h3 class="event__title reveal" id="t-' + e(ev.id) + '"><em>' + e(ev.name) + '</em></h3>' +
        (p.of ? '<p class="event__of reveal"><i>of</i> ' + e(p.of) + '</p>' : '') +
        '</header>' +
        '<div class="event__tri">' +
        '<div class="event__side event__side--l reveal"><p class="event__desc">' + e(ev.description) + '</p></div>' +
        '<div class="event__art event__art--chundri reveal-mask"><div class="arch-round event__shape"><span class="event__art-orb"></span><div class="event__art-fig spin-wrap" data-spin="0.04">' + KM.Art.rosette() + '</div></div></div>' +
        '<div class="event__side event__side--r reveal" style="--d:.15s">' + details(ev, { className: 'details--stack' }) + '</div>' +
        '</div>' +
        '<div class="event__foot">' + flag(ev) + actions(ev) + '</div>' +
        '</div>'
      );
    },

    wedding: function (ev, n, total) {
      var p = (ev.parts || [])[0] || {};
      return (
        '<div class="event__watermark" aria-hidden="true" data-parallax="-0.06" data-progress="enter">' + KM.Logo.monogram({ decorative: true }) + '</div>' +
        '<div class="wrap">' +
        '<header class="event__head">' +
        '<div class="event__mandap" aria-hidden="true">' + KM.Art.mandap() + '</div>' +
        index(n, total) +
        '<p class="event__kicker reveal">' + e(ev.kicker) + '</p>' +
        '<h3 class="event__title" data-progress="enter" id="t-' + e(ev.id) + '"><span>The</span> <b>' + e(ev.name) + '</b></h3>' +
        (p.of ? '<p class="event__of script reveal">' + e(p.of) + '</p>' : '') +
        '</header>' +
        '<div class="event__emblem reveal" aria-hidden="true"><span class="event__art-orb"></span>' + KM.Art.rings() + '</div>' +
        '<p class="event__desc reveal">' + e(ev.description) + '</p>' +
        details(ev, { className: 'details--band' }) +
        '<div class="event__foot">' + flag(ev) + actions(ev, true) + '</div>' +
        '</div>' +
        '<div class="event__pond" aria-hidden="true">' + KM.Art.lotusPond() + '</div>'
      );
    },

    placeholder: function (ev) {
      return (
        '<div class="wrap event__tba reveal">' +
        '<div class="event__tba-arch" aria-hidden="true">' + KM.Art.lotus('art-lotus--line') + '</div>' +
        '<div><p class="event__kicker label">' + e(ev.kicker) + '</p>' +
        '<h3 class="event__title" id="t-' + e(ev.id) + '">' + e(ev.name) + '</h3>' +
        '<p class="event__desc">' + e(ev.description) + '</p></div>' +
        '</div>'
      );
    },
  };
  /* ------------------------------------------------------ upcoming: stacked cards
     Each function is a card that slides up and settles over the one before it. */
  var ART = {
    pithi: function () { return '<span class="fcard__orb"></span><div class="fcard__fig" data-spin="0.05">' + KM.Art.marigold() + '</div>'; },
    chundri: function () { return '<span class="fcard__orb"></span><div class="fcard__fig" data-spin="0.04">' + KM.Art.rosette() + '</div>'; },
    wedding: function () { return '<span class="fcard__orb"></span><div class="fcard__fig">' + KM.Art.rings() + '</div>'; },
  };

  function card(ev, n, total, i) {
    var d = KM.date(ev.date), v = KM.venue(ev.venueId);
    var theme = ev.theme;
    var parts = ev.parts || [];
    var multi = parts.length > 1;

    var text;
    if (multi) {
      text =
        '<h3 class="visually-hidden" id="t-' + e(ev.id) + '">' + e(ev.name) + '</h3>' +
        '<div class="fcard__parts">' +
        parts.map(function (p, k) {
          return (
            '<div class="fpart">' +
            '<span class="fpart__num" aria-hidden="true">' + String(k + 1).padStart(2, '0') + '</span>' +
            '<h4 class="fpart__title">' + e(p.title) + '</h4>' +
            '<p class="fpart__of"><i>of</i> <span class="script">' + e(p.of) + '</span>' + (p.relation ? ' <small>· ' + e(p.relation) + '</small>' : '') + '</p>' +
            (p.note ? '<p class="fpart__note">' + e(p.note) + '</p>' : '') +
            '</div>'
          );
        }).join('') +
        '</div>';
    } else {
      var p0 = parts[0] || {};
      text =
        '<h3 class="fcard__title" id="t-' + e(ev.id) + '">' + (theme === 'wedding' ? '<span>The</span> ' : '') + '<em>' + e(ev.name) + '</em></h3>' +
        (p0.of ? '<p class="fcard__of"><i>of</i> <span class="script">' + e(p0.of) + '</span></p>' : '') +
        '<p class="fcard__desc">' + e(ev.description) + '</p>';
    }

    return (
      '<article class="fcard fcard--' + e(theme) + (theme === 'wedding' ? ' on-dark' : '') + '" id="ev-' + e(ev.id) + '" aria-labelledby="t-' + e(ev.id) + '" style="--i:' + i + '">' +
      '<div class="fcard__inner reveal">' +
      '<span class="fcard__glow" aria-hidden="true"></span>' +
      '<header class="fcard__head">' +
      '<p class="fcard__kicker script">' + e(ev.kicker) + '</p>' +
      '</header>' +
      '<div class="fcard__main">' +
      '<div class="fcard__text">' + text + (multi ? '<p class="fcard__desc">' + e(ev.description) + '</p>' : '') + '</div>' +
      '<div class="fcard__art" aria-hidden="true">' + (ART[theme] || ART.pithi)() + '</div>' +
      '</div>' +
      '<footer class="fcard__foot">' +
      (d ? '<div class="fdate"><span class="fdate__day">' + d.day + '</span><span class="fdate__rest"><b>' + d.month + ' ' + d.year + '</b><small>' + d.weekday + '</small></span></div>' : '') +
      '<dl class="fmeta">' +
      '<div><dt class="label">Time</dt><dd>' + (ev.timeLabel ? e(ev.timeLabel) : '—') + '</dd></div>' +
      '<div><dt class="label">Venue</dt><dd>' + (v ? e(v.name) + '<small>' + [v.address, v.city].filter(Boolean).map(e).join(', ') + '</small>' : '—') + '</dd></div>' +
      '</dl>' +
      actions(ev, theme === 'wedding') +
      '</footer>' +
      '</div></article>'
    );
  }

  /* Any other theme name falls back to the Chundri-style centred layout. */
  function layoutFor(theme) { return layouts[theme] || layouts.chundri; }

  KM.Events = {
    render: function (mount) {
      var all = KM.events();
      var done = KM.events('completed');
      var ahead = KM.events('upcoming');
      var numbered = ahead;

      mount.innerHTML =
        '<div class="wrap celebrations__intro">' +
        '<p class="eyebrow reveal">The celebrations</p>' +
        '<h2 class="h2 reveal" id="celebrations-title">Every ritual, <em>a reason to gather.</em></h2>' +
        '<p class="lead reveal">From the first sweet bite of mithai to the final phera — every celebration of Meera &amp; Karan’s wedding, in one place.</p>' +
        countdown() +
        journey(all) +
        '</div>' +

        (done.length
          ? '<div class="memories"><div class="wrap">' +
            '<header class="chapter-head reveal"><p class="label">Chapter one</p><h3 class="chapter-head__title">Celebrated <em>so far</em></h3></header>' +
            done.map(memory).join('') +
            '</div></div>'
          : '') +

        '<div class="ahead">' +
        '<div class="wrap"><header class="chapter-head reveal"><p class="label">Chapter two</p><h3 class="chapter-head__title">The days <em>ahead</em></h3>' +
        '</header></div>' +
        '<p class="swipe-hint">Swipe through the days ahead →</p><div class="fstack">' + ahead.map(function (ev, i) { return card(ev, i + 1, ahead.length, i); }).join('') + '</div>' +
        '<div class="fstack-dots" aria-hidden="true">' + ahead.map(function (_, i) { return '<i' + (i ? '' : ' class="is-on"') + '></i>'; }).join('') + '</div>' +
        '</div>';

      this.bind(mount);
      var fs = KM.$('.fstack', mount), dots = KM.$$('.fstack-dots i', mount);
      if (fs && dots.length) fs.addEventListener('scroll', function () {
        var cards = KM.$$('.fcard', fs), mid = fs.scrollLeft + fs.clientWidth / 2, best = 0, bd = 1e9;
        cards.forEach(function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
        dots.forEach(function (d, i) { d.classList.toggle('is-on', i === best); });
      }, { passive: true });
      var cd = KM.$('[data-countdown]', mount);
      if (cd) {
        var target = new Date(cd.getAttribute('data-countdown')).getTime();
        var cells = {}; KM.$$('[data-u]', cd).forEach(function (n) { cells[n.getAttribute('data-u')] = n; });
        var tick = function () {
          var t = Math.max(0, target - Date.now());
          var v = { days: Math.floor(t / 864e5), hours: Math.floor(t / 36e5) % 24, minutes: Math.floor(t / 6e4) % 60, seconds: Math.floor(t / 1e3) % 60 };
          Object.keys(v).forEach(function (k) { cells[k].textContent = (v[k] < 10 ? '0' : '') + v[k]; });
        };
        tick(); setInterval(tick, 1000);
      }
    },

    bind: function (mount) {
      mount.addEventListener('click', function (evt) {
        var ics = evt.target.closest('[data-ics]');
        if (ics) {
          var ev = window.WEDDING.events.filter(function (x) { return x.id === ics.getAttribute('data-ics'); })[0];
          if (ev) { KM.downloadIcs(ev); KM.toast('Calendar file downloaded'); }
          return;
        }
        var mem = evt.target.closest('[data-memories]');
        if (mem) {
          var ev2 = window.WEDDING.events.filter(function (x) { return x.id === mem.getAttribute('data-memories'); })[0];
          var items = ev2.photos.map(function (p) { return Object.assign({ caption: p.caption || ev2.name }, p); });
          if (ev2.video && ev2.video.src) items.push(Object.assign({ type: 'video', caption: ev2.name + ' — film' }, ev2.video));
          KM.Lightbox.open(items, 0, mem);
          return;
        }
        var film = evt.target.closest('[data-film]');
        if (film) {
          var ev3 = window.WEDDING.events.filter(function (x) { return x.id === film.getAttribute('data-film'); })[0];
          KM.Lightbox.open([Object.assign({ type: 'video', caption: ev3.name + ' — film' }, ev3.video)], 0, film);
        }
      });
    },
  };
})(window.KM);
