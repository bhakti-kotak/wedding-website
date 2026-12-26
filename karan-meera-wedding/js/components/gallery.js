/* Gallery (filterable editorial grid) + Lightbox (native <dialog>). */
(function (KM) {
  var e = KM.esc;
  var TONES = { couple: 'blush', 'meethi-jibh': 'haldi', engagement: 'wine', family: 'sage', wedding: 'terracotta', bts: 'ivory' };

  KM.Gallery = {
    render: function (mount) {
      var G = window.WEDDING.gallery;
      var counts = {};
      G.items.forEach(function (it) { counts[it.category] = (counts[it.category] || 0) + 1; });
      var cats = G.categories.filter(function (c) { return c.id === 'all' || counts[c.id]; });

      mount.innerHTML =
        '<div class="wrap">' +
        '<header class="gallery__head">' +
        '<div><p class="eyebrow reveal">Gallery</p><h2 class="h2 reveal" id="gallery-title">' + e(G.title).replace(/,\s*(\S+)$/, ', <em>$1</em>') + '</h2></div>' +
        '<p class="lead reveal">' + e(G.intro) + '</p>' +
        '</header>' +
        '<div class="filters reveal" role="group" aria-label="Filter photographs">' +
        cats.map(function (c, i) {
          return '<button type="button" class="filter" data-filter="' + e(c.id) + '" aria-pressed="' + (i === 0) + '">' + e(c.label) +
            (c.id !== 'all' ? '<sup>' + counts[c.id] + '</sup>' : '') + '</button>';
        }).join('') +
        '</div>' +
        '<ul class="gallery__grid">' +
        G.items.map(function (it, i) {
          var isVideo = it.type === 'video';
          return (
            '<li class="g-item g-item--' + e(it.size || 'square') + ' reveal" data-cat="' + e(it.category) + '" data-parallax="' + (it.size === 'cinema' ? 0 : [0.02, -0.015, 0.03, -0.01][i % 4]) + '" style="--d:' + ((i % 4) * 0.06) + 's">' +
            '<button type="button" class="g-item__btn" data-index="' + i + '" aria-label="' + e((isVideo ? 'Play film: ' : 'Open photograph: ') + (it.alt || it.caption || 'photo')) + '">' +
            KM.media(it, { tone: TONES[it.category] || 'ivory', noRatio: true, label: isVideo ? 'Film to come' : 'Photograph to come' }) +
            (isVideo && it.src ? '<span class="g-item__play" aria-hidden="true">' + KM.Art.icon('play') + '</span>' : '') +
            (it.caption ? '<span class="g-item__cap">' + e(it.caption) + '</span>' : '') +
            '</button></li>'
          );
        }).join('') +
        '</ul>' +
        '<p class="gallery__empty" hidden>Photographs from this celebration will appear here soon.</p>' +
        '</div>';

      this.bind(mount, G);
    },

    bind: function (mount, G) {
      var items = KM.$$('.g-item', mount);
      var empty = KM.$('.gallery__empty', mount);
      KM.$$('.filter', mount).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var f = btn.getAttribute('data-filter');
          KM.$$('.filter', mount).forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
          var shown = 0;
          items.forEach(function (li) {
            var on = f === 'all' || li.getAttribute('data-cat') === f;
            li.hidden = !on;
            if (on) {
              shown++;
              li.classList.remove('is-in');
              void li.offsetWidth;
              li.classList.add('is-in');
            }
          });
          empty.hidden = shown > 0;
        });
      });
      mount.addEventListener('click', function (evt) {
        var b = evt.target.closest('.g-item__btn');
        if (!b) return;
        var visible = items.filter(function (li) { return !li.hidden; });
        var list = visible.map(function (li) { return G.items[+KM.$('.g-item__btn', li).getAttribute('data-index')]; });
        var idx = visible.indexOf(b.closest('.g-item'));
        KM.Lightbox.open(list, idx, b);
      });
    },
  };

  /* -------------------------------------------------------------- Lightbox */
  var dlg, stage, cap, count, list = [], cur = 0, opener;

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Photograph viewer');
    dlg.innerHTML =
      '<div class="lightbox__bar"><span class="lightbox__count label" aria-live="polite"></span>' +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close viewer">' + KM.Art.icon('close') + '</button></div>' +
      '<figure class="lightbox__fig"><div class="lightbox__stage"></div><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button type="button" class="lightbox__btn lightbox__nav lightbox__nav--prev" aria-label="Previous">' + KM.Art.icon('prev') + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__nav lightbox__nav--next" aria-label="Next">' + KM.Art.icon('next') + '</button>';
    document.body.appendChild(dlg);
    stage = KM.$('.lightbox__stage', dlg);
    cap = KM.$('.lightbox__cap', dlg);
    count = KM.$('.lightbox__count', dlg);
    KM.$('.lightbox__close', dlg).addEventListener('click', close);
    KM.$('.lightbox__nav--prev', dlg).addEventListener('click', function () { go(-1); });
    KM.$('.lightbox__nav--next', dlg).addEventListener('click', function () { go(1); });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) close(); });
    dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); close(); });
    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') go(-1);
      if (ev.key === 'ArrowRight') go(1);
    });
    var sx = null;
    dlg.addEventListener('touchstart', function (ev) { sx = ev.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (ev) {
      if (sx == null) return;
      var dx = ev.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      sx = null;
    });
  }

  function show() {
    var it = list[cur];
    var isVideo = it.type === 'video';
    var ratio = it.ratio || ({ tall: '3/4', wide: '3/2', square: '1/1', feature: '4/3', cinema: '21/9' }[it.size] || (isVideo ? '16/9' : '4/5'));
    var html;
    if (isVideo && it.src) {
      html = '<video src="' + KM.esc(it.src) + '" controls playsinline' + (it.poster ? ' poster="' + KM.esc(it.poster) + '"' : '') + '></video>';
    } else {
      html = KM.media(it, { tone: TONES[it.category] || 'ivory', ratio: ratio, eager: true, label: isVideo ? 'Film to come' : 'Photograph to come' });
    }
    stage.classList.remove('is-in');
    stage.innerHTML = html;
    var rp = ratio.split('/');
    stage.style.setProperty('--rw', rp[0]);
    stage.style.setProperty('--rh', rp[1]);
    void stage.offsetWidth;
    stage.classList.add('is-in');
    cap.textContent = it.caption || it.alt || '';
    count.textContent = list.length > 1 ? (cur + 1) + ' / ' + list.length : '';
    dlg.classList.toggle('is-single', list.length < 2);
  }
  function go(d) { if (list.length < 2) return; cur = (cur + d + list.length) % list.length; show(); }
  function close() {
    var v = KM.$('video', stage); if (v) v.pause();
    dlg.classList.remove('is-open');
    setTimeout(function () { dlg.close(); document.documentElement.classList.remove('lb-open'); if (opener) opener.focus(); }, 250);
  }

  KM.Lightbox = {
    open: function (items, index, from) {
      if (!dlg) build();
      list = items; cur = Math.max(0, index || 0); opener = from;
      show();
      dlg.showModal();
      document.documentElement.classList.add('lb-open');
      requestAnimationFrame(function () { dlg.classList.add('is-open'); });
      KM.$('.lightbox__close', dlg).focus();
    },
  };
})(window.KM);
