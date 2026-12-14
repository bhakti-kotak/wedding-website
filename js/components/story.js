/* Their story: the two-worlds diptych, a scroll-drawn thread and chapters. */
(function (KM) {
  KM.Story = {
    render: function (mount) {
      var W = window.WEDDING, S = W.story, c = W.couple, e = KM.esc;

      function about(p, mod, world, tone, n) {
        var meta = [p.role, p.place].filter(Boolean).map(e).join('<span class="person__sep" aria-hidden="true"></span>');
        return (
          '<section class="about about--' + mod + '" aria-labelledby="about-' + mod + '">' +
          '<span class="about__orb" aria-hidden="true"></span>' +
          '<figure class="about__frame reveal-mask" data-parallax="' + (mod === 'g' ? '-0.03' : '0.03') + '">' +
          KM.media(p.photo, { tone: tone, className: 'about__photo', label: p.name + '’s family photo' }) +
          (p.photoCaption ? '<figcaption class="about__cap script">' + e(p.photoCaption) + '</figcaption>' : '') + '</figure>' +
          '<div class="about__text">' +
          '<p class="about__world label reveal">' + n + ' &nbsp;/&nbsp; ' + world + '</p>' +
          '<h3 class="about__name script reveal" id="about-' + mod + '">' + e(p.name) + '</h3>' +
          '<p class="about__meta label reveal">' + meta + '</p>' +
          (p.about ? '<p class="about__bio lead reveal" style="--d:.12s">' + e(p.about) + '</p>' : '') +
          '</div></section>'
        );
      }

      var chapters = S.chapters.map(function (ch, i) {
        var tone = ['blush', 'sage', 'ivory', 'terracotta'][i % 4];
        var rp = String((ch.image && ch.image.ratio) || '4/5').split('/');
        return (
          '<article class="chapter' + (i % 2 ? ' chapter--alt' : '') + '" style="--ar:' + (rp[0] / rp[1]).toFixed(4) + '">' +
          '<span class="chapter__dot" aria-hidden="true"></span>' +
          '<div class="chapter__media reveal-mask" style="--w:' + ['78%', '64%', '70%', '82%'][i % 4] + '">' +
          KM.media(ch.image, { tone: tone }) + '</div>' +
          '<div class="chapter__text reveal">' +
          '<span class="chapter__num" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" pathLength="1"/></svg><b>' + String(i + 1).padStart(2, '0') + '</b></span>' +
          '<h3 class="chapter__title">' + e(ch.title) + '</h3>' +
          '<p>' + e(ch.text) + '</p></div>' +
          '</article>'
        );
      }).join('');

      mount.innerHTML =
        '<div class="wrap">' +
        '<header class="story__head">' +
        '<p class="eyebrow reveal">' + e(S.eyebrow) + '</p>' +
        '<h2 class="story__title display" id="story-title">' +
        '<span class="story__line">' + e(S.title[0]) + '</span>' +
        '<span class="story__line story__line--2" style="--d:.15s"><em>' + e(S.title[1]) + '</em></span></h2>' +
        '<p class="story__intro lead" data-fill>' + e(S.intro) + '</p>' +
        '</header>' +

        '<div class="abouts">' +
        about(c.groom, 'g', 'His world', 'sage', '01') +
        about(c.bride, 'b', 'Her world', 'blush', '02') +
        '</div>' +

        '<div class="chapters" data-hscroll data-progress><div class="chapters__sticky">' +
        '<div class="chapters__line" aria-hidden="true"><span></span></div>' +
        '<div class="chapters__track">' +
        '<div class="chapters__intro" aria-hidden="true"><p class="label">Our story, in ' + ['one', 'two', 'three', 'four', 'five', 'six'][S.chapters.length - 1] + ' chapters</p>' +
        '<p class="chapters__intro-big">Keep scrolling<span>' + KM.Art.icon('arrow') + '</span></p></div>' +
        chapters +
        '<div class="chapters__end" aria-hidden="true">' + KM.Art.lotus('art-lotus--line') + '</div>' +
        '</div>' +
        '<ol class="chapters__nums" aria-hidden="true">' + S.chapters.map(function (c, i) { return '<li>' + String(i + 1).padStart(2, '0') + '</li>'; }).join('') + '</ol>' +
        '</div></div>' +

        '<blockquote class="story__quote reveal">' + KM.Art.lotus('art-lotus--line story__quote-lotus') +
        '<p>' + e(S.pullQuote) + '</p></blockquote>' +
        '</div>';
    },
  };
})(window.KM);
