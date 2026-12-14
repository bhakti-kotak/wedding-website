/* Childhood: two stacks of polaroids — little Karan and little Meera —
   that fan out as you scroll, then meet in the middle. */
(function (KM) {
  var e = KM.esc;

  function stack(p, side, tones) {
    var photos = (p.photos || []).slice(0, 3);
    return (
      '<figure class="kid kid--' + side + '">' +
      '<div class="kid__stack">' +
      photos.map(function (ph, i) {
        return (
          '<div class="polaroid" style="--k:' + i + '">' +
          KM.media(ph, { tone: tones[i % tones.length], ratio: '1/1', label: p.label }) +
          '<span class="polaroid__cap">' + (ph.caption ? e(ph.caption) : '&nbsp;') + '</span>' +
          '</div>'
        );
      }).join('') +
      '<span class="kid__tape" aria-hidden="true"></span>' +
      '</div>' +
      '<figcaption class="kid__label script reveal">' + e(p.label) + '</figcaption>' +
      '</figure>'
    );
  }

  KM.Childhood = {
    render: function (mount) {
      var C = window.WEDDING.childhood;
      if (!C || C.visible === false) { mount.remove(); return; }
      mount.innerHTML =
        '<div class="wrap">' +
        '<header class="childhood__head">' +
        '<p class="eyebrow eyebrow--center reveal">' + e(C.eyebrow) + '</p>' +
        '<h2 class="h2" id="childhood-title" data-split>' + e(C.title[0]) + ' <em>' + e(C.title[1]) + '</em></h2>' +
        '<p class="lead" data-fill>' + e(C.intro) + '</p>' +
        '</header>' +
        '<div class="childhood__stage" data-progress>' +
        stack(C.groom, 'g', ['sage', 'ivory', 'blush']) +
        '<div class="childhood__mid" aria-hidden="true">' +
        '<svg viewBox="0 0 200 60" preserveAspectRatio="none"><path pathLength="1" d="M0,30 C40,0 60,60 100,30 C140,0 160,60 200,30"/></svg>' +
        '<span class="childhood__heart">' + KM.Art.lotus() + '</span>' +
        '</div>' +
        stack(C.bride, 'b', ['blush', 'ivory', 'sage']) +
        '</div>' +
        (C.closing ? '<p class="childhood__closing reveal">' + e(C.closing) + '</p>' : '') +
        '</div>';
    },
  };
})(window.KM);
