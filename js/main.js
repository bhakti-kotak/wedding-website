/* Boot: bind config text, render components, start motion. */
(function (KM) {
  var W = window.WEDDING;
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  if (KM.editMode) root.classList.add('edit-mode');

  // 1. Static hero text ← config (static HTML stays as an SEO/no-JS fallback)
  KM.$$('[data-bind]').forEach(function (el) {
    var v = KM.get(el.getAttribute('data-bind'));
    if (typeof v === 'string' && v) el.textContent = v;
  });
  KM.$$('[data-if-unconfirmed]').forEach(function (el) { el.hidden = !!W.hero.weddingDateConfirmed; });
  document.title = W.site.title;

  // 2. Hero artwork
  KM.$('[data-slot="hero-mono"]').innerHTML = KM.Logo.monogram({ className: 'is-animated', title: W.couple.groom.name + ' & ' + W.couple.bride.name + ' monogram' });
  KM.$('[data-slot="hero-pond"]').innerHTML = KM.Art.lotusPond();
  KM.$('[data-slot="hero-cow"]').innerHTML = KM.Art.cow();
  var img = W.blessing.shreenathjiImage;
  KM.$('[data-slot="niche"]').innerHTML = img && img.src
    ? '<img src="' + KM.esc(img.src) + '" alt="' + KM.esc(img.alt) + '">'
    : KM.Art.peacockFeather();

  // 3. Sections
  var sections = [
    ['nav', KM.Nav], ['marquee', KM.Marquee], ['story', KM.Story], ['childhood', KM.Childhood], ['celebrations', KM.Events],
    ['gallery', KM.Gallery], ['invitation', KM.Invitation], ['venues', KM.Venues], ['footer', KM.Footer],
  ];
  sections.forEach(function (s) {
    var el = document.querySelector('[data-component="' + s[0] + '"]');
    if (!el) return;
    try { s[1].render(el); } catch (err) { console.error('Could not render ' + s[0], err); }
  });

  // 4. Buttons → pill with rolling label and an icon chip
  KM.$$('.btn').forEach(function (b) {
    if (KM.$('.btn__label', b)) return;
    var icon = KM.$('svg.icon', b);
    if (icon) b.removeChild(icon);
    var text = b.textContent.replace(/\s+/g, ' ').trim();
    b.textContent = '';
    var label = document.createElement('span'); label.className = 'btn__label';
    var roll = document.createElement('span'); roll.className = 'btn__roll';
    roll.textContent = text; roll.setAttribute('data-text', text);
    label.appendChild(roll); b.appendChild(label);
    if (icon) {
      var chip = document.createElement('span'); chip.className = 'btn__chip'; chip.setAttribute('aria-hidden', 'true');
      chip.appendChild(icon); b.appendChild(chip); b.classList.add('btn--chip');
    }
  });

  // 4b. Soft line-art figures that drift behind sections
  [['story', 'lotus', 'right'], ['gallery', 'feather', 'left'], ['venues', 'lotus', 'right']].forEach(function (f) {
    var host = document.getElementById(f[0]);
    if (!host) return;
    var d = document.createElement('div');
    d.className = 'fig fig--' + f[2];
    d.setAttribute('aria-hidden', 'true');
    d.setAttribute('data-parallax', f[2] === 'left' ? '-0.06' : '0.07');
    d.innerHTML = f[1] === 'feather' ? KM.Art.peacockFeather() : KM.Art.lotus('art-lotus--line');
    host.insertBefore(d, host.firstChild);
  });

  // 5. Motion
  KM.Motion.init();
  requestAnimationFrame(function () { root.classList.add('is-loaded'); });
})(window.KM);
