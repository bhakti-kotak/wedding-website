/* Marquee band + footer. */
(function (KM) {
  var e = KM.esc;

  /* A scroll-driven lotus that opens as it enters, with the family's blessing. */
  function petals(n, len, w, rot, cls) {
    var out = '';
    for (var i = 0; i < n; i++) {
      var a = (360 / n) * i + rot;
      out += '<g transform="rotate(' + a.toFixed(1) + ')"><path class="bp ' + cls + '" style="--i:' + i + '" d="M0,0 C-' + w + ',-' + (len * 0.4) + ' -' + (w * 0.8) + ',-' + (len * 0.78) + ' 0,-' + len + ' C' + (w * 0.8) + ',-' + (len * 0.78) + ' ' + w + ',-' + (len * 0.4) + ' 0,0Z"/></g>';
    }
    return out;
  }

  KM.Marquee = {
    render: function (mount) {
      var W = window.WEDDING;
      mount.innerHTML =
        '<div class="bloom__stage" data-progress="enter">' +
        '<span class="bloom__orb bloom__orb--a" aria-hidden="true"></span><span class="bloom__orb bloom__orb--b" aria-hidden="true"></span>' +
        '<svg class="bloom__flower" viewBox="-110 -110 220 220" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="bg1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7d2133"/><stop offset="1" stop-color="#e8b9b0"/></linearGradient>' +
        '<linearGradient id="bg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b08a4c"/><stop offset="1" stop-color="#f3dfb8"/></linearGradient></defs>' +
        petals(12, 100, 20, 0, 'bp--o') + petals(12, 78, 17, 15, 'bp--m') + petals(8, 52, 13, 22.5, 'bp--i') +
        '<circle r="7" fill="#f7f0e3" opacity=".9"/></svg>' +
        '<p class="bloom__deva deva" lang="hi">॥ शुभ विवाह ॥</p>' +
        '<p class="bloom__line">' + e(W.blessing.closing) + '</p>' +
        '</div>';
    },
  };

  KM.Footer = {
    render: function (mount) {
      var W = window.WEDDING, F = W.footer;
      mount.innerHTML =
        '<div class="footer__pattern" aria-hidden="true"></div>' +
        '<div class="wrap footer">' +
        '<div class="footer__mark reveal">' + KM.Logo.monogram({ title: 'Karan & Meera' }) + '</div>' +
        '<p class="footer__greet deva reveal" lang="hi">' + e(W.blessing.greetingDevanagari) + '</p>' +
        '<p class="footer__names reveal">' + KM.Logo.wordmark({ groom: e(W.couple.groom.name), bride: e(W.couple.bride.name) }) + '</p>' +
        '<p class="footer__closing reveal">' + e(W.blessing.closing) + '</p>' +
        (W.site.hashtag ? '<p class="footer__tag label">' + e(W.site.hashtag) + '</p>' : '') +
        (F.contacts && F.contacts.length
          ? '<ul class="footer__contacts">' + F.contacts.map(function (c) {
              return '<li><span class="label">' + e(c.label) + '</span>' + e(c.name) + (c.phone ? ' — <a href="tel:' + e(c.phone.replace(/[^\d+]/g, '')) + '">' + e(c.phone) + '</a>' : '') + '</li>';
            }).join('') + '</ul>'
          : '') +
        '<nav class="footer__nav" aria-label="Footer"><a href="#story">Story</a><a href="#celebrations">Celebrations</a><a href="#gallery">Gallery</a><a href="#invitation">Invitation</a><a href="#venues">Venues</a></nav>' +
        (W.contact && W.contact.whatsapp ? '<a class="footer__wa" href="https://wa.me/' + e(W.contact.whatsapp) + '" target="_blank" rel="noopener">' + KM.Art.icon('whatsapp') + 'Questions? Message us on WhatsApp</a>' : '') +
        '<div class="footer__base"><p>' + e(F.signoff) + '</p><a class="text-link" href="#top">Back to top ' + KM.Art.icon('arrow') + '</a></div>' +
        '</div>';
    },
  };
})(window.KM);
