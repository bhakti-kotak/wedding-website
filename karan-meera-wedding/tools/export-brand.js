/* Exports the brand kit to assets/brand/ from js/components/logo.js.
   Dev-only. Needs `playwright` (for PNGs) and `opentype.js` (to outline
   the wordmark). Run:  node tools/export-brand.js                       */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'assets', 'brand');
const L = require(path.join(root, 'js', 'components', 'logo.js'));
const opentype = require('opentype.js');
const { chromium } = require('playwright');

const C = { wine: '#5a1526', gold: '#b08a4c', goldPale: '#e8d6b0', ivory: '#f7f0e3', terracotta: '#7d2133', ink: '#24060e' };
const standalone = (color, bg) =>
  L.monogram({ title: 'Karan & Meera' })
    .replace('class="km-monogram"', 'width="344" height="452"')
    .replace(/currentColor/g, color);

fs.writeFileSync(path.join(out, 'monogram-wine.svg'), standalone(C.wine));
fs.writeFileSync(path.join(out, 'monogram-gold.svg'), standalone(C.gold));
fs.writeFileSync(path.join(out, 'monogram-ivory.svg'), standalone(C.ivory));
fs.writeFileSync(path.join(out, 'favicon.svg'), L.mark({ background: C.terracotta, color: C.ivory }));

/* Wordmark: "Karan & Meera" outlined from Cormorant Garamond (Light + Italic amp). */
function woff2ToFont(file) {
  // opentype.js reads WOFF/TTF, not WOFF2 — use the .woff shipped by @fontsource.
  const b = fs.readFileSync(file);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}
const fontDir = process.env.FONT_WOFF_DIR; // folder with @fontsource/cormorant-garamond/files
if (fontDir) {
  const light = woff2ToFont(path.join(fontDir, 'cormorant-garamond-latin-300-normal.woff'));
  const ital = woff2ToFont(path.join(fontDir, 'cormorant-garamond-latin-300-italic.woff'));
  const size = 120;
  const pK = light.getPath('Karan', 0, 0, size);
  const kw = light.getAdvanceWidth('Karan', size);
  const amp = ital.getPath('&', 0, 0, size);
  const aw = ital.getAdvanceWidth('&', size);
  const pM = light.getPath('Meera', 0, 0, size);
  const mw = light.getAdvanceWidth('Meera', size);
  const gap = 26;
  const x2 = kw + gap, x3 = x2 + aw + gap, W = x3 + mw;
  const tr = (p, x) => { p.commands.forEach((c) => { ['x', 'x1', 'x2'].forEach((k) => { if (c[k] != null) c[k] += x; }); }); return p.toPathData(2); };
  const word = (color, ampColor) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -110 ${Math.ceil(W) + 20} 190" role="img" aria-label="Karan &amp; Meera">` +
    `<path fill="${color}" d="${tr(pK, 0)}"/><path fill="${ampColor}" d="${tr(amp, x2)}"/><path fill="${color}" d="${tr(pM, x3)}"/>` +
    `<path fill="none" stroke="${ampColor}" stroke-width="1.2" d="M${W / 2 - 150},52 H${W / 2 - 14} M${W / 2 + 14},52 H${W / 2 + 150}"/>` +
    `<path fill="${ampColor}" d="M${W / 2},44 l8,8 -8,8 -8,-8z"/></svg>`;
  fs.writeFileSync(path.join(out, 'wordmark-wine.svg'), word(C.wine, C.gold));
  fs.writeFileSync(path.join(out, 'wordmark-ivory.svg'), word(C.ivory, C.goldPale));
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const tmp = path.join(require('os').tmpdir(), 'km-brand-' + process.pid + '.html');
  const shot = async (html, w, h, file) => {
    await p.setViewportSize({ width: w, height: h });
    fs.writeFileSync(tmp, `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0">${html}</body></html>`);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, file), omitBackground: false });
  };
  const icon = (s) => `<div style="width:${s}px;height:${s}px">${L.mark({ background: C.terracotta, color: C.ivory }).replace('<svg ', '<svg width="' + s + '" height="' + s + '" ')}</div>`;
  await shot(icon(32), 32, 32, 'favicon-32.png');
  await shot(icon(180), 180, 180, 'apple-touch-icon.png');
  await shot(icon(512), 512, 512, 'icon-512.png');

  // Share card (Open Graph) 1200 x 630
  const fontUrl = (f) => 'file://' + path.join(root, 'assets', 'fonts', f);
  const og = `
  <style>
  @font-face{font-family:C;font-weight:300;src:url('${fontUrl('cormorant-garamond-latin-300-normal.woff2')}')}
  @font-face{font-family:C;font-style:italic;font-weight:300;src:url('${fontUrl('cormorant-garamond-latin-300-italic.woff2')}')}
  @font-face{font-family:J;src:url('${fontUrl('jost-latin-500-normal.woff2')}')}
  @font-face{font-family:D;src:url('${fontUrl('tiro-devanagari-hindi-devanagari-400-normal.woff2')}')}
  .c{width:1200px;height:630px;display:grid;grid-template-columns:420px 1fr;background:${C.ivory};font-family:C;color:${C.wine};overflow:hidden}
  .l{background:${C.terracotta};display:grid;place-items:center;color:${C.goldPale};position:relative}
  .l div{width:200px}
  .r{display:grid;align-content:center;padding:0 80px;gap:14px}
  .d{font-family:D;color:${C.terracotta};font-size:30px}
  .n{font-size:118px;line-height:.9;font-weight:300}.n i{color:${C.gold};font-size:.6em}
  .t{font-family:J;letter-spacing:.3em;text-transform:uppercase;font-size:16px;color:#5d4a42;margin-top:14px}
  .s{font-style:italic;font-size:30px;color:#5d4a42}
  </style>
  <div class="c"><div class="l"><div>${L.monogram({ decorative: true })}</div></div>
  <div class="r"><div class="d">जय श्री कृष्ण</div><div class="n">Karan <i>&amp;</i><br>Meera</div>
  <div class="s">Two families, one beautiful beginning.</div><div class="t">The wedding celebrations</div></div></div>`;
  await shot(og, 1200, 630, 'og-image.png');
  fs.unlinkSync(tmp);
  await b.close();
  console.log('Brand kit exported to assets/brand/');
})();
