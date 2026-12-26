/* ==========================================================================
   Meera & Karan — Wedding identity
   --------------------------------------------------------------------------
   The primary monogram is drawn from scratch (no font): a tall,
   high-contrast Didone K with a shorter M tucked in on the same baseline.
   The K's leg runs straight on as the M's heavy diagonal — two letters,
   one continuous line — the K's arm ends in a ball terminal and the M's
   hairline stem finishes in a small curl.

   This file is the single source of truth for the mark. It is used inline
   on the page (so it can be recoloured with CSS `color` and animated) and
   by tools/export-brand.js to write the standalone files in assets/brand/.
   ========================================================================== */
(function (root) {
  var KM = (root.KM = root.KM || {});

  var VIEWBOX = '26 28 120 152';

  var SHAPES =
    // K — tall heavy stem with hairline serifs
    '<rect class="km-s" x="46" y="40" width="9.5" height="110"/>' +
    '<rect class="km-s" x="38" y="38" width="26" height="2.2"/>' +
    '<rect class="km-s" x="36.5" y="148" width="28" height="2.2"/>' +
    // K arm — hairline rising to a small ball terminal
    '<path class="km-s" d="M55.5,99 C63,80 71,64 78.6,50.6 L80.8,51.6 C72,67 64,84 55.5,106Z"/>' +
    '<path class="km-s" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M79.7,51.1 C82,46.5 86.5,44.6 89.5,46.6 C91.6,48 90.6,51.2 88.2,50.8"/>' +
    // K leg — a heavy stroke that runs on as the M's first diagonal
    '<path class="km-s km-swash" d="M55.5,92 C73,116 91,141 104.6,169 L98.6,169 C86,147 70,124 55.5,108Z"/>' +
    // M — shorter, sharing the K's baseline; hairline left stem ending in a curl
    '<rect class="km-s" x="75.6" y="87" width="2.5" height="64"/>' +
    '<rect class="km-s" x="69" y="85" width="15" height="2.2"/>' +
    '<path class="km-s km-curl" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M76.85,150 C77,161 71,167 63,165.5 C58.5,164.6 57.5,160.5 60.5,159"/>' +
    // M — hairline right diagonal, heavy right stem
    '<polygon class="km-s" points="100.6,168 118.4,87 120.8,87.6 104,169"/>' +
    '<rect class="km-s" x="117.5" y="87" width="9.5" height="66"/>' +
    '<rect class="km-s" x="111.5" y="85" width="22" height="2.2"/>' +
    '<rect class="km-s" x="110" y="151" width="25" height="2.2"/>';

  function monogram(opts) {
    opts = opts || {};
    var title = opts.title || 'Meera & Karan monogram';
    var cls = 'km-monogram' + (opts.className ? ' ' + opts.className : '');
    return (
      '<svg class="' + cls + '" viewBox="' + VIEWBOX + '" xmlns="http://www.w3.org/2000/svg" fill="currentColor"' +
      (opts.decorative ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + title + '"') + '>' +
      SHAPES + '</svg>'
    );
  }

  /* Compact mark for favicons / app icons (square, optional background). */
  function mark(opts) {
    opts = opts || {};
    var bg = opts.background, fg = opts.color || 'currentColor';
    return (
      '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="' + fg + '" stroke="' + fg + '" stroke-width="' + (opts.weight || 2.2) + '" stroke-linejoin="round">' +
      (bg ? '<rect width="320" height="320" fill="' + bg + '" stroke="none"/>' : '') +
      '<g transform="translate(160 160) scale(1.9) translate(-86 -104)">' + SHAPES.replace(/currentColor/g, fg) + '</g></svg>'
    );
  }

  /* Secondary wordmark (live type, so it stays crisp and editable). */
  function wordmark(opts) {
    opts = opts || {};
    var g = opts.groom || 'Karan';
    var b = opts.bride || 'Meera';
    return (
      '<span class="km-wordmark' + (opts.className ? ' ' + opts.className : '') + '">' +
      '<span class="km-wordmark__name">' + g + '</span>' +
      '<span class="km-wordmark__amp" aria-label="and">&amp;</span>' +
      '<span class="km-wordmark__name">' + b + '</span>' +
      '</span>'
    );
  }

  KM.Logo = { monogram: monogram, mark: mark, wordmark: wordmark };
  if (typeof module !== 'undefined' && module.exports) module.exports = KM.Logo;
})(typeof window !== 'undefined' ? window : globalThis);
