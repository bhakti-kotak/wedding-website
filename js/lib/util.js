/* Small shared helpers. No dependencies. */
(function (root) {
  var KM = (root.KM = root.KM || {});

  KM.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  KM.$ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  KM.$$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  KM.editMode = /[?&]edit\b/.test(location.search);
  KM.reducedMotion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* Read a dotted path from the config: KM.get('couple.groom.name') */
  KM.get = function (path, obj) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj || window.WEDDING);
  };

  /* ---------------------------------------------------------- Media
     Renders a real image/video when `src` is set, otherwise a designed
     placeholder that keeps the intended aspect ratio.                  */
  KM.media = function (item, opts) {
    item = item || {};
    opts = opts || {};
    var ratio = opts.ratio || item.ratio || '4/5';
    var cls = 'media' + (opts.className ? ' ' + opts.className : '');
    var style = opts.noRatio ? '' : ' style="--ratio:' + ratio.replace('/', ' / ') + '"';
    var inner;
    if (item.src && (item.type === 'video')) {
      inner = '<video src="' + KM.esc(item.src) + '"' + (item.poster ? ' poster="' + KM.esc(item.poster) + '"' : '') + ' muted playsinline preload="metadata"></video>';
    } else if (item.src) {
      inner =
        '<img src="' + KM.esc(item.src) + '"' +
        (item.srcset ? ' srcset="' + KM.esc(item.srcset) + '" sizes="' + KM.esc(opts.sizes || '(min-width: 900px) 50vw, 100vw') + '"' : '') +
        ' alt="' + KM.esc(item.alt || '') + '" loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async">';
    } else {
      var label = opts.label || (item.type === 'video' ? 'Film to come' : 'Photograph to come');
      inner =
        '<div class="ph ph--' + (opts.tone || 'ivory') + '" role="img" aria-label="' + KM.esc((item.alt || 'Photo') + ' — placeholder') + '">' +
        '<div class="ph__inner">' + KM.Art.placeholderMotif() +
        '<span class="ph__label">' + KM.esc(label) + '</span>' +
        '<span class="ph__file">' + KM.esc(item.file || '') + '</span>' +
        '</div></div>';
    }
    return '<div class="' + cls + '"' + style + ' data-file="' + KM.esc(item.file || '') + '">' + inner + '</div>';
  };

  /* ---------------------------------------------------------- Dates */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  KM.date = function (iso) {
    if (!iso) return null;
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return {
      day: String(p[2]),
      month: MONTHS[p[1] - 1],
      monthShort: MONTHS[p[1] - 1].slice(0, 3),
      year: String(p[0]),
      weekday: DAYS[d.getDay()],
      full: DAYS[d.getDay()] + ', ' + p[2] + ' ' + MONTHS[p[1] - 1] + ' ' + p[0],
      short: p[2] + ' ' + MONTHS[p[1] - 1].slice(0, 3) + ' ' + p[0],
    };
  };

  /* ---------------------------------------------------------- Venues */
  KM.venue = function (id) { return (id && window.WEDDING.venues[id]) || null; };
  function venueQuery(v) { return v.destination || [v.name, v.address, v.city].filter(Boolean).join(', '); }
  KM.mapsUrl = function (v) {
    if (!v) return '';
    return v.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(venueQuery(v));
  };
  KM.directionsUrl = function (v) {
    if (!v) return '';
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(venueQuery(v));
  };

  /* ---------------------------------------------------------- Calendar (.ics) */
  KM.downloadIcs = function (ev) {
    var v = KM.venue(ev.venueId) || {};
    var d = ev.date.replace(/-/g, '');
    var t = (ev.time || '09:00').replace(':', '') + '00';
    var endH = String(Math.min(23, parseInt((ev.time || '09:00').split(':')[0], 10) + 4)).padStart(2, '0');
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Karan & Meera//Wedding//EN', 'BEGIN:VEVENT',
      'UID:' + ev.id + '-' + d + '@karan-meera',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART:' + d + 'T' + t,
      'DTEND:' + d + 'T' + endH + (ev.time || '09:00').split(':')[1] + '00',
      'SUMMARY:' + ev.name + ' — Karan & Meera',
      'LOCATION:' + [v.name, v.address, v.city].filter(Boolean).join(', ').replace(/,/g, '\\,'),
      'DESCRIPTION:' + (ev.description || '').replace(/\n/g, '\\n').replace(/,/g, '\\,'),
      'END:VEVENT', 'END:VCALENDAR',
    ];
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = ev.id + '.ics';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  /* ---------------------------------------------------------- Toast */
  var toastEl, toastTimer;
  KM.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2800);
  };

  KM.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  };

  KM.shareUrl = function (hash) {
    var base = window.WEDDING.site.url || (location.protocol.indexOf('http') === 0 ? location.origin + location.pathname : '');
    return base ? base.replace(/#.*$/, '') + (hash || '') : '';
  };

  /* Events helpers */
  KM.events = function (status) {
    return window.WEDDING.events.filter(function (e) {
      return e.visible !== false && (!status || e.status === status);
    });
  };
  KM.eventLabel = function (ev) { return ev.shortName || ev.name; };
})(window);
