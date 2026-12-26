/* Dhyey: the little brother — a playful profile with a photo collage. */
(function (KM) {
  var e = KM.esc;
  KM.Dhyey = {
    render: function (mount) {
      var D = window.WEDDING.dhyey;
      if (!D || D.visible === false) { mount.remove(); return; }
      var tones = ['blush', 'sage', 'ivory'];
      mount.innerHTML =
        '<div class="wrap dhyey">' +
        '<div class="dhyey__photos" data-progress>' +
        (D.photos || []).slice(0, 3).map(function (ph, i) {
          return '<figure class="dhyey__ph dhyey__ph--' + (i + 1) + '">' + KM.media(ph, { tone: tones[i % 3], ratio: i === 0 ? '4/5' : '1/1', label: 'Dhyey' }) + '</figure>';
        }).join('') +
        '<span class="dhyey__star" aria-hidden="true">' + KM.Art.lotus() + '</span>' +
        '</div>' +
        '<div class="dhyey__text">' +
        '<p class="eyebrow reveal">' + e(D.eyebrow) + '</p>' +
        '<h2 class="h2 dhyey__title reveal" id="dhyey-title">' + e(D.title[0]) + ' <em class="script">' + e(D.title[1]) + '</em></h2>' +
        '<p class="lead reveal">' + e(D.lead) + '</p>' +
        '<ul class="dhyey__chips reveal">' + (D.chips || []).map(function (c) { return '<li>' + e(c) + '</li>'; }).join('') + '</ul>' +
        (D.paragraphs || []).map(function (t) { return '<p class="dhyey__p reveal">' + e(t) + '</p>'; }).join('') +
        (D.cta ? '<a class="go reveal" href="' + e(D.cta.href) + '"><span>' + e(D.cta.label) + '</span>' + KM.Art.icon('arrow') + '</a>' : '') +
        '</div>' +
        '</div>';
    },
  };
})(window.KM);
