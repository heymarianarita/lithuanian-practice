// Renders the favicon PNGs and the link preview image into icons/: node brand.mjs
// icons/favicon.svg is hand-written; the PNGs are drawn from the same design here.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'icons');
const svg = fs.readFileSync(path.join(OUT, 'favicon.svg'), 'utf8');

const font = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&display=block" rel="stylesheet">`;
const page0 = (w, h, body, css = '') => `<!doctype html><html><head><meta charset="utf-8">${font}<style>
  html, body { margin: 0; width: ${w}px; height: ${h}px; overflow: hidden; }
  body { font-family: Inter, Arial, sans-serif; color: #111; }
  ${css}</style></head><body>${body}</body></html>`;

const icon = (size, bg) => page0(size, size,
  `<div style="width:${size}px;height:${size}px;background:${bg || 'transparent'};display:grid;place-items:center">
     <div style="width:${bg ? Math.round(size * 0.8) : size}px;height:${bg ? Math.round(size * 0.8) : size}px">${svg}</div></div>`,
  'svg { width: 100%; height: 100%; display: block; }');

const preview = page0(1200, 630, `
<div class="wrap">
  <div class="left">
    <div class="brand">Lietuvių kalba <span>A1.1</span></div>
    <h1>Practise for the Lithuanian A1.1 written exam</h1>
    <p>Workbook-style mock tests, an explanation for every mistake, and a clear view of what to revise next.</p>
  </div>
  <div class="right">
    <div class="card ex">
      <div class="tag">Įrašykite tinkamą formą.</div>
      <div class="row"><span class="n">1.</span> Aš <b class="ok">gyvenu</b> Vilniuje.</div>
      <div class="row"><span class="n">2.</span> Mes geriame <b class="ok">kavą</b>.</div>
      <div class="row"><span class="n">3.</span> Čia <b class="ok">nėra</b> parduotuvės.</div>
    </div>
    <div class="card bars">
      <div class="bar"><span class="lab"><i class="dot z"></i>Žodynas</span><span class="track"><span style="width:82%"></span></span><b>82%</b></div>
      <div class="bar"><span class="lab"><i class="dot g"></i>Gramatika</span><span class="track"><span style="width:68%"></span></span><b>68%</b></div>
    </div>
    <div class="sticker">${svg}</div>
  </div>
</div>`, `
  body { background: #fff8e7; }
  .wrap { display: grid; grid-template-columns: 1.15fr 1fr; gap: 56px; padding: 70px 72px; height: 100%; box-sizing: border-box; align-items: center; }
  .brand { font-weight: 800; font-size: 30px; display: flex; align-items: center; gap: 12px; }
  .brand span { background: #ffd84d; border: 3px solid #111; border-radius: 10px; padding: 2px 12px; font-size: 26px; }
  h1 { font-size: 66px; line-height: 1.04; letter-spacing: -0.03em; margin: 34px 0 24px; font-weight: 800; }
  p { font-size: 27px; line-height: 1.35; color: #3a3a3a; margin: 0; font-weight: 500; }
  .right { position: relative; display: grid; gap: 26px; }
  .card { background: #fff; border: 4px solid #111; border-radius: 18px; box-shadow: 7px 7px 0 #111; padding: 24px 28px; }
  .ex { background: #fff0b3; }
  .tag { display: inline-block; background: #111; color: #fff; font-weight: 700; font-size: 20px; padding: 6px 12px; border-radius: 8px; margin-bottom: 14px; }
  .row { font-size: 27px; padding: 7px 0; font-weight: 500; }
  .n { font-weight: 800; margin-right: 6px; }
  .ok { border-bottom: 4px solid #1e9e55; }
  .bar { display: grid; grid-template-columns: 150px 1fr 64px; align-items: center; gap: 14px; font-size: 22px; padding: 6px 0; }
  .bar b { text-align: right; font-weight: 800; }
  .lab { font-weight: 700; display: flex; align-items: center; gap: 10px; }
  .dot { width: 16px; height: 16px; border-radius: 50%; border: 2.5px solid #111; display: inline-block; }
  .dot.z { background: #00b894; } .dot.g { background: #ff5d8f; }
  .track { height: 20px; border: 3px solid #111; border-radius: 99px; background: #fff; overflow: hidden; }
  .track span { display: block; height: 100%; background: #00b894; border-right: 3px solid #111; }
  .bar:nth-child(2) .track span { background: #ffb020; }
  .sticker { position: absolute; width: 118px; height: 118px; right: -26px; top: -58px; transform: rotate(10deg); }
  .sticker svg { width: 100%; height: 100%; display: block; }
`);

const browser = await chromium.launch();
const shot = async (html, w, h, file, transparent) => {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.setContent(html, { waitUntil: 'networkidle' }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(OUT, file), omitBackground: !!transparent });
  await p.close();
  console.log('wrote icons/' + file);
};
await shot(icon(32), 32, 32, 'favicon-32.png', true);
await shot(icon(180, '#fff8e7'), 180, 180, 'apple-touch-icon.png');
await shot(preview, 1200, 630, 'preview.png');
await browser.close();
