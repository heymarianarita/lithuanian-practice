// Screenshots of the Home page in candidate palettes: node themes.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL = pathToFileURL(path.join(root, 'index.html')).href;
const OUT = path.join(root, 'tests', 'output');

const base = `
.hero { background: var(--hero-bg, var(--card)); border-color: var(--hero-line, var(--line)); }
.brand span { background: var(--brand-bg, var(--amber)); color: var(--brand-ink, var(--ink)); }
.grp.zodynas { border-top: 5px solid var(--vocab); } .grp.gramatika { border-top: 5px solid var(--gram); }
`;

// A solid-colour score card: white text, its own button colour.
const solid = (bg, btn, btnDark, btnInk, eye) => `
.hero { background: ${bg}; border: 0; color: #fff; box-shadow: 0 12px 30px -14px rgba(0,0,0,.45); }
.hero .eyebrow { color: ${eye}; } .hero .score-sub, .hero .mode legend, .hero .gbar-n, .hero-text { color: rgba(255,255,255,.8); }
.hero .gbar-n strong, .hero .verdict-line, .hero h1 { color: #fff; }
.hero .gbar-track { background: rgba(255,255,255,.18); }
.hero .gdot { box-shadow: 0 0 0 2px #fff; }
.hero .btn.primary { background: ${btn}; border-color: ${btn}; color: ${btnInk}; box-shadow: 0 4px 0 ${btnDark}; }
.hero .btn:not(.primary) { background: transparent; color: #fff; border-color: rgba(255,255,255,.45); box-shadow: none; }
.hero .btn:not(.primary):hover { background: rgba(255,255,255,.12); }
.hero .mode { border-top-color: rgba(255,255,255,.18); }
.hero .seg { background: rgba(255,255,255,.12); border-color: rgba(255,255,255,.2); }
.hero .seg span { color: rgba(255,255,255,.8); } .hero .seg input:checked + span { background: #fff; color: #111; }
`;

const T = {
  now: { vars: {} },
  flag: {
    vars: {
      paper: '#fbf8f1', ink: '#14231b', muted: '#5b665f', soft: '#f5efe2', line: '#ece4d3', 'line-dark': '#dccfb4',
      primary: '#fdb913', 'primary-dark': '#c98a00', 'primary-hover': '#ffc93d', 'primary-ink': '#14231b',
      accent: '#006a44', 'accent-line': '#7cc4a4', 'accent-bg': '#e7f4ee',
      vocab: '#00875a', 'vocab-ink': '#006a44', 'vocab-bg': '#e3f3ea',
      gram: '#c1272d', 'gram-ink': '#a51f24', 'gram-bg': '#fbe9e9',
      good: '#00875a', low: '#c1272d', progress: 'linear-gradient(90deg,#fdb913,#00875a)',
      'hero-bg': 'linear-gradient(135deg,#fff3cc,#fffdf7 65%)', 'hero-line': '#f1d98a', 'brand-bg': '#fdb913'
    },
    extra: `.top { border-top: 0; } body::before { content: ""; display: block; height: 6px; background: linear-gradient(#fdb913 0 33%, #006a44 33% 66%, #c1272d 66%); }`
  },
  tomato: {
    vars: {
      paper: '#fbf5ec', ink: '#1f1a17', muted: '#6b5f55', soft: '#f6ecdf', line: '#efe3d3', 'line-dark': '#e0cdb5',
      primary: '#ff5a36', 'primary-dark': '#c63d1d', 'primary-hover': '#ff7454', 'primary-ink': '#1f1a17',
      accent: '#2b3a8c', 'accent-line': '#a5b0e6', 'accent-bg': '#eef0fb',
      vocab: '#1f8a7a', 'vocab-ink': '#13675b', 'vocab-bg': '#e2f3ef',
      gram: '#7c3aed', 'gram-ink': '#6d28d9', 'gram-bg': '#f1eafd',
      good: '#1f8a7a', low: '#e23d28', progress: 'linear-gradient(90deg,#ff5a36,#ffb020)',
      'hero-bg': '#fff0e4', 'hero-line': '#ffd2bd', 'brand-bg': '#ff5a36'
    }
  },
  grape: {
    vars: {
      paper: '#f6f3ff', ink: '#1e1036', muted: '#62577a', soft: '#efeafb', line: '#e6e0f5', 'line-dark': '#d4caef',
      primary: '#6d28d9', 'primary-dark': '#4c1d95', 'primary-hover': '#7c3aed', 'primary-ink': '#ffffff',
      accent: '#6d28d9', 'accent-line': '#c4b5fd', 'accent-bg': '#f1ebff',
      vocab: '#65a30d', 'vocab-ink': '#3f6212', 'vocab-bg': '#ecfccb',
      gram: '#db2777', 'gram-ink': '#be185d', 'gram-bg': '#fce7f3',
      good: '#65a30d', low: '#e11d48', progress: 'linear-gradient(90deg,#6d28d9,#a3e635)',
      'hero-bg': 'linear-gradient(135deg,#ebe1ff,#fbf9ff 70%)', 'hero-line': '#d8c8fb', 'brand-bg': '#bef264', 'brand-ink': '#1e1036'
    }
  },
  sunset: {
    vars: {
      paper: '#fff8f1', ink: '#2a1446', muted: '#6d5c7e', soft: '#fbeee2', line: '#f3e3d4', 'line-dark': '#ead1bb',
      primary: '#ff7a1a', 'primary-dark': '#c2510a', 'primary-hover': '#ff9142', 'primary-ink': '#2a1446',
      accent: '#5b21b6', 'accent-line': '#c4b5fd', 'accent-bg': '#f3edff',
      vocab: '#0e9f8e', 'vocab-ink': '#0b7a6e', 'vocab-bg': '#e0f5f2',
      gram: '#e0457b', 'gram-ink': '#b8285b', 'gram-bg': '#fde8ef',
      good: '#0e9f8e', low: '#e0245e', progress: 'linear-gradient(90deg,#ff7a1a,#e0457b,#5b21b6)',
      'hero-bg': 'linear-gradient(135deg,#ffe6cf,#ffe3ee)', 'hero-line': '#ffcfb8', 'brand-bg': '#2a1446', 'brand-ink': '#fff'
    }
  }
};

T.grapeBold = { vars: T.grape.vars, extra: solid('linear-gradient(135deg,#4c1d95,#7c3aed)', '#bef264', '#65a30d', '#1e1036', '#d9f99d') };
T.flagBold = { vars: T.flag.vars, extra: T.flag.extra + solid('linear-gradient(135deg,#004d33,#00875a)', '#fdb913', '#b07800', '#14231b', '#fde68a') };
T.sunsetBold = { vars: T.sunset.vars, extra: solid('linear-gradient(135deg,#2a1446,#6b2a7a 60%,#c2416f)', '#ff9a3c', '#c2510a', '#2a1446', '#ffd3a8') };

function seed() {
  const A = window.LT_AREAS || [];
  const byArea = {};
  A.forEach((a, i) => { byArea[a.id] = a.group === 'zodynas' ? [i % 2, 3] : [3, 3]; });
  const mk = (id, days, c) => ({
    id, t: new Date(Date.now() - days * 864e5).toISOString(), mode: 'mock', label: 'Mock test',
    total: 40, correct: c, pct: Math.round(c / 40 * 100), secs: 1500, missed: [],
    byGroup: { zodynas: [c - 24, 16], gramatika: [24, 24] }, byArea, byTopic: {}
  });
  if (!localStorage.getItem('ltA1.history.v2')) {
    localStorage.setItem('ltA1.history.v2', JSON.stringify([mk(1, 3, 30), mk(2, 1, 34)]));
    location.reload();
  }
}

const browser = await chromium.launch();
for (const [name, t] of Object.entries(T)) {
  const page = await browser.newPage({ viewport: { width: 900, height: 1150 } });
  await page.addInitScript(() => Object.defineProperty(window, 'LT_SYNC_CONFIG', { get: () => ({}), set: () => {} }));
  await page.goto(URL);
  await page.evaluate(seed);
  await page.waitForSelector('#hero-h');
  const vars = Object.entries(t.vars).map(([k, v]) => `--${k}:${v}`).join(';');
  await page.addStyleTag({ content: `:root{${vars}} ${base} ${t.extra || ''}` });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `theme-${name}.png`) });
  await page.close();
}
await browser.close();
console.log('done');
