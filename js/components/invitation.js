/* Digital invitation: carved doors slide open inside a mehrab to reveal the card. */
(function (KM) {
  var e = KM.esc;

  KM.Invitation = {
    render: function (mount) {
      var W = window.WEDDING, I = W.invitation, B = W.blessing;
      var ev = W.events.filter(function (x) { return x.id === I.eventId; })[0] || {};
      var d = KM.date(ev.date), v = KM.venue(ev.venueId);
      var niche = B.shreenathjiImage && B.shreenathjiImage.src
        ? '<img class="invite__deity" src="' + e(B.shreenathjiImage.src) + '" alt="' + e(B.shreenathjiImage.alt) + '">'
        : KM.Art.peacockFeather('invite__feather');

      var when = [d ? d.full : '', ev.timeLabel].filter(Boolean).map(e).join(' <span aria-hidden="true">·</span> ');
      var where = v ? [v.name, v.address, v.city].filter(Boolean).map(e).join(', ') : '';

      mount.innerHTML =
        '<div class="invite__bg" aria-hidden="true"></div>' +
        '<div class="wrap invite">' +
        '<header class="invite__head">' +
        '<p class="eyebrow eyebrow--center reveal">The invitation</p>' +
        '<h2 class="h2 reveal" id="invitation-title">You are <em>warmly invited</em></h2>' +
        '</header>' +

        '<div class="invite__stage" data-state="closed" data-progress="enter">' +
        '<button class="invite__cover" type="button" aria-expanded="false" aria-controls="invite-card">' +
        '<span class="invite__doors arch-ogee" aria-hidden="true">' +
        '<span class="invite__glow">' + KM.Art.diya() + '<span class="deva" lang="hi">शुभ विवाह</span></span>' +
        '<span class="invite__door invite__door--l"></span><span class="invite__door invite__door--r"></span>' +
        '</span>' +
        '<span class="invite__seal" aria-hidden="true">' + KM.Logo.monogram({ decorative: true }) + '</span>' +
        '<span class="invite__hint label">' + e(I.sealHint) + '</span>' +
        '</button>' +

        '<article class="invite__card" id="invite-card" aria-labelledby="invite-names" inert>' +
        '<div class="invite__crown">' + niche + '</div>' +
        '<div class="invite__body">' +
        '<p class="invite__greet deva" lang="hi">॥ ' + e(B.greetingDevanagari) + ' ॥</p>' +
        '<p class="invite__request">' + e(I.request) + '</p>' +
        '<h3 class="invite__names" id="invite-names"><span>' + e(W.couple.bride.name) + '</span><span class="amp" aria-hidden="true">&amp;</span><span class="visually-hidden">and</span><span>' + e(W.couple.groom.name) + '</span></h3>' +
        '<span class="invite__rule" aria-hidden="true"></span>' +
        (when ? '<p class="invite__when">' + when + '</p>' : '') +
        (where ? '<p class="invite__where">' + where + '</p>' : '') +
        '<div class="invite__families">' +
        I.families.map(function (f) { return '<div><p class="label">' + e(f.label) + '</p><p class="invite__family-names">' + e(f.names) + '</p></div>'; }).join('') +
        '</div>' +
        '</div>' +
        '</article>' +
        '</div>' +

        '<div class="invite__share">' +
        '<a class="btn btn--outline-light" data-share="whatsapp" target="_blank" rel="noopener" href="#">' + KM.Art.icon('whatsapp') + 'Message us on WhatsApp</a>' +
        '</div>' +
        '</div>';

      this.bind(mount);
    },

    bind: function (mount) {
      var W = window.WEDDING;
      var stage = KM.$('.invite__stage', mount);
      var cover = KM.$('.invite__cover', mount);
      var card = KM.$('.invite__card', mount);

      cover.addEventListener('click', function () {
        if (stage.getAttribute('data-state') !== 'closed') return;
        stage.setAttribute('data-state', 'opening');
        if (KM.Motion.petals) setTimeout(function () { KM.Motion.petals(stage, 44); }, 500);
        cover.setAttribute('aria-expanded', 'true');
        var delay = KM.reducedMotion() ? 0 : 1100;
        setTimeout(function () {
          stage.setAttribute('data-state', 'open');
          card.removeAttribute('inert');
          var h = KM.$('#invite-names', card);
          h.setAttribute('tabindex', '-1');
          h.focus({ preventScroll: true });
          var top = stage.getBoundingClientRect().top + window.scrollY - 90;
          if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top: top, behavior: KM.reducedMotion() ? 'auto' : 'smooth' });
        }, delay);
      });

      var wa = KM.$('[data-share="whatsapp"]', mount);
      var C = W.contact || {};
      var text = 'Jai Shree Krishna! I have a question about the wedding of ' + W.couple.bride.name + ' & ' + W.couple.groom.name + '.';
      wa.href = 'https://wa.me/' + (C.whatsapp || '') + '?text=' + encodeURIComponent(C.whatsappGreeting || text);
    },
  };
})(window.KM);
