/* Venues: grouped from the events that use them. Only printed details are shown. */
(function (KM) {
  var e = KM.esc;
  /* A small, stylised city map — streets, a park and the ring road named
     on the invitation. Decorative: the real map opens on tap. */
  function mapArt(id, i, v) {
    var k = i % 2;
    var road = k ? 'M-30,70 C90,40 170,210 430,170' : 'M-30,190 C80,60 260,30 430,110';
    var park = k ? 'M290,30 c40,-10 80,10 76,44 c-4,30 -50,40 -80,22 c-24,-14 -22,-58 4,-66z' : 'M40,150 c34,-18 86,-4 88,30 c2,30 -48,50 -80,36 c-28,-12 -36,-50 -8,-66z';
    var streets = [
      'M0,' + (60 + k * 20) + ' L400,' + (40 + k * 30), 'M0,' + (150 - k * 10) + ' L400,' + (175 + k * 10),
      'M' + (110 + k * 40) + ',0 L' + (90 + k * 30) + ',240', 'M' + (250 - k * 20) + ',0 L' + (290 - k * 40) + ',240',
      'M' + (330 + k * 10) + ',0 L' + (360 - k * 30) + ',240', 'M0,215 L400,' + (205 - k * 20),
    ];
    var label = (v.address || '').toUpperCase();
    return (
      '<svg class="venue__map-art" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="400" height="240" class="m-bg"/>' +
      '<path class="m-park" d="' + park + '"/>' +
      streets.map(function (d) { return '<path class="m-street" d="' + d + '"/>'; }).join('') +
      '<path class="m-road-edge" d="' + road + '"/>' +
      '<path class="m-road" id="road-' + e(id) + '" d="' + road + '" pathLength="1"/>' +
      (label ? '<text class="m-label"><textPath href="#road-' + e(id) + '" startOffset="' + (k ? '12%' : '58%') + '">' + e(label) + '</textPath></text>' : '') +
      '</svg>'
    );
  }

  KM.Venues = {
    render: function (mount) {
      var W = window.WEDDING;
      var order = [], map = {};
      KM.events('upcoming').forEach(function (ev) {
        if (!ev.venueId || !W.venues[ev.venueId]) return;
        if (!map[ev.venueId]) { map[ev.venueId] = []; order.push(ev.venueId); }
        map[ev.venueId].push(ev);
      });

      var cards = order.map(function (id, i) {
        var v = W.venues[id];
        var unconfirmed = !v.confirmed || map[id].some(function (x) { return !x.confirmed; });
        return (
          '<article class="venue reveal" style="--d:' + i * 0.12 + 's" aria-labelledby="v-' + e(id) + '">' +
          '<a class="venue__map" href="' + e(KM.mapsUrl(v)) + '" target="_blank" rel="noopener" aria-label="View ' + e(v.name) + ' on Google Maps">' +
          mapArt(id, i, v) +
          '<span class="venue__pin" aria-hidden="true"><i></i><i></i>' + KM.Art.icon('pin') + '</span>' +
          '<span class="venue__map-cta" aria-hidden="true">View on map ' + KM.Art.icon('arrow') + '</span>' +
          '</a>' +
          '<div class="venue__body">' +
          '<div class="venue__top"><span class="venue__num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="venue__rosette" aria-hidden="true" data-spin="0.05">' + KM.Art.rosette() + '</span></div>' +
          '<h3 class="venue__name" id="v-' + e(id) + '">' + e(v.name) + '</h3>' +
          '<p class="venue__addr">' + [v.address, v.city].filter(Boolean).map(e).join(', ') + '</p>' +
          (v.notes ? '<p class="venue__notes">' + e(v.notes) + '</p>' : '') +
          '<ul class="venue__events">' +
          map[id].map(function (ev) {
            var d = KM.date(ev.date);
            return '<li><span class="venue__ev">' + e(KM.eventLabel(ev)) + '</span><span class="venue__when">' + (d ? d.short : '') + (ev.timeLabel ? ' · ' + e(ev.timeLabel) : '') + '</span></li>';
          }).join('') +
          '</ul>' +
          (unconfirmed ? '<p class="venue__flag"><span class="tag tag--tbc">To be confirmed</span></p>' : '') +
          '<div class="venue__actions">' +
          '<a class="btn" href="' + e(KM.directionsUrl(v)) + '" target="_blank" rel="noopener" aria-label="Get directions to ' + e(v.name) + ' in Google Maps">Get directions' + KM.Art.icon('arrow') + '</a>' +
          '<span class="venue__hint">Opens Google Maps from your location</span>' +
          '</div></div></article>'
        );
      }).join('');

      mount.innerHTML =
        '<div class="wrap">' +
        '<header class="venues__head">' +
        '<p class="eyebrow reveal">Venues</p>' +
        '<h2 class="h2 reveal" id="venues-title">Where to <em>find us</em></h2>' +
        '<p class="lead reveal">Tap <em>Get directions</em> and Google Maps will guide you there from wherever you are — or tap a map to explore the area.</p>' +
        '</header>' +
        '<div class="venues__grid">' + cards + '</div>' +
        '</div>';
    },
  };
})(window.KM);
