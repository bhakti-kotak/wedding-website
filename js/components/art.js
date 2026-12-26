/* ==========================================================================
   Custom SVG artwork — Pichwai-inspired, drawn for this site.
   All pieces inherit colour from CSS custom properties so each event can
   re-tint them without new files.
   ========================================================================== */
(function (root) {
  var KM = (root.KM = root.KM || {});

  function svg(viewBox, body, cls, label) {
    return (
      '<svg class="art ' + (cls || '') + '" viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg"' +
      (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"') +
      '>' + body + '</svg>'
    );
  }

  /* A single lotus bloom, base at (0,0), ~120 wide x 70 tall. */
  function lotusShape(x, y, s) {
    return (
      '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path class="l-out" d="M0,0 C-22,0 -38,-14 -44,-30 C-26,-28 -10,-16 0,0Z"/>' +
      '<path class="l-out" d="M0,0 C22,0 38,-14 44,-30 C26,-28 10,-16 0,0Z"/>' +
      '<path class="l-mid" d="M0,0 C-16,-8 -24,-28 -22,-46 C-10,-36 -2,-20 0,0Z"/>' +
      '<path class="l-mid" d="M0,0 C16,-8 24,-28 22,-46 C10,-36 2,-20 0,0Z"/>' +
      '<path class="l-in" d="M0,-60 C-12,-42 -12,-18 0,0 C12,-18 12,-42 0,-60Z"/>' +
      '<path class="l-vein" d="M0,-50 V-8" fill="none"/>' +
      '</g>'
    );
  }

  function bud(x, y, s, r) {
    return (
      '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + s + ')">' +
      '<path class="l-stem" d="M0,0 C1,24 -1,50 0,80" fill="none"/>' +
      '<path class="l-mid" d="M0,0 C-10,-8 -12,-26 0,-42 C12,-26 10,-8 0,0Z"/>' +
      '<path class="l-in" d="M0,-2 C-5,-10 -5,-26 0,-40 C5,-26 5,-10 0,-2Z"/>' +
      '</g>'
    );
  }

  function leaf(x, y, rx, ry, rot) {
    return (
      '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')">' +
      '<path class="l-leaf" d="M' + -rx + ',0 C' + -rx + ',' + -ry * 1.3 + ' ' + rx + ',' + -ry * 1.3 + ' ' + rx + ',0 C' + rx + ',' + ry * 0.7 + ' ' + -rx + ',' + ry * 0.7 + ' ' + -rx + ',0Z"/>' +
      '<path class="l-leaf-vein" fill="none" d="M0,' + -ry * 0.9 + ' V' + ry * 0.4 + ' M0,0 L' + -rx * 0.6 + ',' + -ry * 0.5 + ' M0,0 L' + rx * 0.6 + ',' + -ry * 0.5 + '"/>' +
      '</g>'
    );
  }

  var Art = {
    lotus: function (cls) {
      return svg('-60 -66 120 72', lotusShape(0, 0, 1), 'art-lotus ' + (cls || ''));
    },

    /* Lotus pond: layered blooms, buds and leaves — used along arch bases. */
    lotusPond: function (cls) {
      var b = '';
      b += leaf(70, 112, 70, 18, -4) + leaf(520, 114, 76, 18, 3) + leaf(300, 120, 90, 16, 0);
      b += bud(40, 52, 0.9, -8) + bud(565, 40, 1, 7) + bud(410, 64, 0.7, 4);
      b += lotusShape(150, 102, 0.95) + lotusShape(455, 104, 0.85);
      b += leaf(200, 122, 60, 14, 6) + leaf(400, 124, 64, 14, -6);
      b += lotusShape(300, 108, 1.25);
      return svg('0 0 600 128', b, 'art-pond ' + (cls || ''));
    },

    /* Mor pankh — the peacock feather of Shreenathji's shringar. */
    peacockFeather: function (cls) {
      var barbs = '';
      for (var y = 74; y <= 156; y += 7) {
        var l = Math.max(4, 16 - (y - 74) * 0.13);
        barbs += 'M30,' + y + ' q' + -l * 0.5 + ',-4 ' + -l + ',-10 M30,' + y + ' q' + l * 0.5 + ',-4 ' + l + ',-10 ';
      }
      return svg(
        '0 0 60 170',
        '<path class="pf-barbs" fill="none" d="' + barbs + '"/>' +
          '<path class="pf-quill" fill="none" d="M30,168 C30,130 31,96 30,60"/>' +
          '<path class="pf-outer" d="M30,2 C50,12 53,46 30,70 C7,46 10,12 30,2Z"/>' +
          '<path class="pf-ring" d="M30,16 C42,22 44,44 30,58 C16,44 18,22 30,16Z"/>' +
          '<ellipse class="pf-mid" cx="30" cy="40" rx="8.5" ry="12"/>' +
          '<ellipse class="pf-eye" cx="30" cy="42" rx="4.5" ry="6.5"/>',
        'art-feather ' + (cls || '')
      );
    },

    diya: function (cls) {
      return svg(
        '0 0 80 64',
        '<path class="diya-glow" d="M40,0 C26,16 28,34 40,40 C52,34 54,16 40,0Z"/>' +
          '<path class="diya-flame" d="M40,8 C33,20 34,30 40,34 C46,30 47,20 40,8Z"/>' +
          '<path class="diya-bowl" d="M6,38 C12,58 68,58 74,38 C60,44 20,44 6,38Z"/>' +
          '<path class="diya-rim" fill="none" d="M6,38 C20,44 60,44 74,38"/>',
        'art-diya ' + (cls || '')
      );
    },

    /* A humped cow in flat Pichwai style, facing right. */
    cow: function (cls) {
      return svg(
        '0 0 200 124',
        '<g class="cow">' +
          '<path d="M46,52 C46,40 60,36 92,37 L122,37 C127,27 138,25 143,35 C150,33 158,30 166,31 L177,40 C182,46 180,52 174,55 L164,57 C159,61 154,64 150,63 C150,72 146,80 134,82 L62,82 C50,82 46,72 46,52Z"/>' +
          '<path d="M165,33 C163,23 168,15 176,12 C172,19 171,25 171,33Z"/>' +
          '<path d="M158,39 L146,36 L153,45Z" class="cow-ear"/>' +
          '<path d="M58,78 L55,118 L62,118 L67,80Z M71,80 L72,118 L79,118 L81,80Z M124,80 L121,118 L128,118 L133,80Z M139,78 L144,118 L151,118 L148,76Z"/>' +
          '<path d="M47,50 C35,57 32,80 35,100 C31,105 37,111 40,105 C39,86 39,66 50,58Z"/>' +
          '</g>' +
          '<path class="cow-cloth" d="M76,40 L118,40 L116,72 C104,78 90,78 78,72Z"/>' +
          '<path class="cow-cloth-line" fill="none" d="M78,66 C92,72 104,72 116,66 M84,46 H110"/>' +
          '<circle class="cow-bell" cx="153" cy="67" r="3.4"/>',
        'art-cow ' + (cls || '')
      );
    },

    /* Toran: mango leaves and marigolds strung across a threshold. */
    toran: function (cls, n) {
      n = n || 16;
      var w = 1200, step = w / n, b = '<path class="toran-string" fill="none" d="M0,8 ' ;
      for (var i = 0; i < n; i++) b += 'Q' + (i * step + step / 2) + ',22 ' + (i + 1) * step + ',8 ';
      b += '"/>';
      for (var j = 0; j < n; j++) {
        var cx = j * step + step / 2;
        if (j % 2 === 0) {
          b += '<path class="toran-leaf" d="M' + cx + ',15 C' + (cx - 11) + ',30 ' + (cx - 8) + ',52 ' + cx + ',64 C' + (cx + 8) + ',52 ' + (cx + 11) + ',30 ' + cx + ',15Z"/>' +
            '<path class="toran-vein" fill="none" d="M' + cx + ',20 V58"/>';
        } else {
          b += '<line class="toran-string" x1="' + cx + '" y1="15" x2="' + cx + '" y2="30"/>' +
            '<circle class="toran-marigold" cx="' + cx + '" cy="36" r="9"/>' +
            '<circle class="toran-marigold-in" cx="' + cx + '" cy="36" r="4.5"/>' +
            '<circle class="toran-marigold" cx="' + cx + '" cy="52" r="6.5"/>';
        }
      }
      return svg('0 0 1200 70', b, 'art-toran ' + (cls || ''));
    },

    /* Event motifs ------------------------------------------------------- */
    mithai: function (cls) {
      return svg(
        '0 0 120 90',
        '<ellipse class="m-plate" cx="60" cy="76" rx="52" ry="9"/>' +
          '<ellipse class="m-plate-rim" cx="60" cy="73" rx="44" ry="6" fill="none"/>' +
          '<circle class="m-ladoo" cx="38" cy="58" r="14"/><circle class="m-ladoo" cx="66" cy="58" r="14"/><circle class="m-ladoo" cx="52" cy="36" r="14"/>' +
          '<circle class="m-ladoo m-ladoo--b" cx="86" cy="60" r="11"/>' +
          '<path class="m-leaf" d="M52,22 C50,12 56,6 64,6 C62,14 58,20 52,22Z"/>',
        'art-mithai ' + (cls || '')
      );
    },

    rings: function (cls) {
      return svg(
        '0 0 120 90',
        '<circle class="r-ring" cx="46" cy="52" r="26" fill="none"/>' +
          '<circle class="r-ring" cx="74" cy="52" r="26" fill="none"/>' +
          '<path class="r-gem" d="M46,14 L54,24 L46,30 L38,24Z"/>' +
          '<path class="r-spark" fill="none" d="M24,16 v8 M20,20 h8 M96,28 v6 M93,31 h6"/>',
        'art-rings ' + (cls || '')
      );
    },

    marigold: function (cls) {
      var p = '';
      for (var i = 0; i < 16; i++) {
        var a = (i / 16) * Math.PI * 2;
        p += '<circle class="mg-petal" cx="' + (40 + Math.cos(a) * 24).toFixed(1) + '" cy="' + (40 + Math.sin(a) * 24).toFixed(1) + '" r="9"/>';
      }
      for (var k = 0; k < 10; k++) {
        var a2 = (k / 10) * Math.PI * 2 + 0.3;
        p += '<circle class="mg-petal mg-petal--in" cx="' + (40 + Math.cos(a2) * 13).toFixed(1) + '" cy="' + (40 + Math.sin(a2) * 13).toFixed(1) + '" r="8"/>';
      }
      return svg('0 0 80 80', p + '<circle class="mg-core" cx="40" cy="40" r="7"/>', 'art-marigold ' + (cls || ''));
    },

    /* Eight-petal jaali rosette — delicate, for Chundri Vidhi. */
    rosette: function (cls) {
      var p = '';
      for (var i = 0; i < 8; i++) {
        p += '<path transform="rotate(' + i * 45 + ' 50 50)" d="M50,50 C42,38 44,18 50,8 C56,18 58,38 50,50Z"/>';
      }
      return svg(
        '0 0 100 100',
        '<g class="ro-petals" fill="none">' + p + '</g>' +
          '<circle class="ro-ring" cx="50" cy="50" r="46" fill="none"/>' +
          '<circle class="ro-core" cx="50" cy="50" r="4"/>',
        'art-rosette ' + (cls || '')
      );
    },

    /* Mandap: four pillars under a cusped canopy. */
    mandap: function (cls) {
      return svg(
        '0 0 200 160',
        '<g fill="none" class="md-line">' +
          '<path d="M20,64 C20,40 60,34 100,8 C140,34 180,40 180,64"/>' +
          '<path d="M14,64 H186 M20,72 H180"/>' +
          '<path d="M30,72 V150 M70,72 V150 M130,72 V150 M170,72 V150"/>' +
          '<path d="M22,150 H178 M14,156 H186"/>' +
          '<path d="M70,72 C70,96 100,92 100,110 C100,92 130,96 130,72"/>' +
          '</g>' +
          '<path class="md-fill" d="M100,0 C96,4 96,8 100,10 C104,8 104,4 100,0Z"/>' +
          '<circle class="md-fill" cx="100" cy="132" r="5"/>' +
          '<path class="md-fill" d="M92,140 C94,128 106,128 108,140Z"/>',
        'art-mandap ' + (cls || '')
      );
    },

    /* Thin ornamental divider with a lotus-gem at the centre. */
    divider: function (cls) {
      return svg(
        '0 0 240 20',
        '<path class="dv-line" fill="none" d="M0,10 H96 M144,10 H240"/>' +
          '<path class="dv-line" fill="none" d="M100,10 C108,10 112,4 120,2 C128,4 132,10 140,10 C132,10 128,16 120,18 C112,16 108,10 100,10Z"/>' +
          '<circle class="dv-dot" cx="120" cy="10" r="2.4"/>',
        'art-divider ' + (cls || '')
      );
    },

    /* Placeholder motif shown inside empty photo frames. */
    placeholderMotif: function () {
      return svg(
        '0 0 64 64',
        '<path fill="none" d="M10,60 V30 C10,20 18,16 24,13 C30,10 31,6 32,2 C33,6 34,10 40,13 C46,16 54,20 54,30 V60"/>' +
          '<g transform="translate(32 44) scale(.24)">' +
          '<path d="M0,0 C-22,0 -38,-14 -44,-30 C-26,-28 -10,-16 0,0Z M0,0 C22,0 38,-14 44,-30 C26,-28 10,-16 0,0Z M0,-60 C-12,-42 -12,-18 0,0 C12,-18 12,-42 0,-60Z"/></g>',
        'ph-motif'
      );
    },

    /* Small UI icons (stroke). */
    icon: function (name) {
      var d = {
        arrow: 'M5 12h14M13 6l6 6-6 6',
        story: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z M12 6v13',
        image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5h.01',
        mail: 'M3 6h18v12H3z M3 7l9 6.5L21 7',
        down: 'M12 5v14M6 13l6 6 6-6',
        pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 12.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z',
        calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
        clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
        share: 'M4 12v7h16v-7 M12 3v13 M7 8l5-5 5 5',
        link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
        close: 'M6 6l12 12M18 6L6 18',
        prev: 'M15 5l-7 7 7 7',
        next: 'M9 5l7 7-7 7',
        play: 'M8 5v14l11-7z',
        plus: 'M12 5v14M5 12h14',
        minus: 'M5 12h14',
        check: 'M5 12.5l4.5 4.5L19 7',
        dress: 'M9 3h6l-1 4 4 14H6l4-14z',
        expand: 'M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5',
        whatsapp: 'M4 20l1.3-4A8 8 0 1 1 8 18.7z M9 8.5c0 3.5 2.5 6.5 6.5 6.5l1-1.6-2-1-1 1c-1.2-.5-2.4-1.7-2.9-2.9l1-1-1-2L9 8.5z',
      }[name];
      return (
        '<svg class="icon icon--' + name + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'
      );
    },
  };

  KM.Art = Art;
})(window);
