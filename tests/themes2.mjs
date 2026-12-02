// Second round of palette screenshots (whole looks, not just hues): node themes2.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL = pathToFileURL(path.join(root, 'index.html')).href;
const OUT = path.join(root, 'tests', 'output');

const T = {
  // Thick black outlines, hard offset shadows, flat pastel fills.
  brutal: {
    vars: {
      paper: '#fff8e7', ink: '#111111', muted: '#4a4a4a', soft: '#fff1c9', line: '#111111', 'line-dark': '#111111',
      primary: '#111111', 'primary-dark': '#111111', 'primary-hover': '#333333', 'primary-ink': '#ffffff',
      accent: '#3b5bff', 'accent-line': '#111111', 'accent-bg': '#dfe5ff',
      vocab: '#00b894', 'vocab-ink': '#00684f', 'vocab-bg': '#c9f5e6',
      gram: '#ff5d8f', 'gram-ink': '#b3124a', 'gram-bg': '#ffd3e1',
      good: '#00b894', low: '#ff4d4d', amber: '#ffb020'
    },
    extra: `
      .hero { background: #ffd84d; border: 2.5px solid #111; border-radius: 18px; box-shadow: 6px 6px 0 #111; }
      .plan-list, .grp { border: 2.5px solid #111 !important; box-shadow: 5px 5px 0 #111; }
      .grp.zodynas { background: #c9f5e6; } .grp.gramatika { background: #ffd3e1; }
      .grp .area { border-top: 1.5px dashed rgba(0,0,0,.35) !important; }
      .btn { border: 2.5px solid #111 !important; box-shadow: 3px 3px 0 #111 !important; }
      .btn.primary { box-shadow: 3px 3px 0 #3b5bff !important; }
      .gbar-track { background: #fff; border: 2px solid #111; height: 1rem; }
      .seg { background: #fff; border: 2px solid #111; } .seg input:checked + span { background: #111; color: #fff; }
      .top { border-bottom: 2.5px solid #111; }
      .brand span { background: #ff5d8f; color: #111; border: 2px solid #111; }
      .nav a[aria-current="page"] { background: #111; color: #fff; }
      .hero .eyebrow { color: #111; }
      .delta.up { background: #fff; border: 2px solid #111; color: #111; }
    `
  },
  // Workbook paper: squared grid page, blue ink, highlighter yellow.
  notebook: {
    vars: {
      paper: '#fdfdfb', ink: '#1b2a4a', muted: '#5a6478', soft: '#f1f4fa', line: '#dfe5ef', 'line-dark': '#c7d0de',
      primary: '#2340d8', 'primary-dark': '#14269a', 'primary-hover': '#3452ee', 'primary-ink': '#ffffff',
      accent: '#2340d8', 'accent-line': '#9fb0ff', 'accent-bg': '#e9edff',
      vocab: '#0b9e6e', 'vocab-ink': '#08744f', 'vocab-bg': '#e2f6ee',
      gram: '#e3342f', 'gram-ink': '#b4231f', 'gram-bg': '#fde8e7',
      good: '#0b9e6e', low: '#e3342f'
    },
    extra: `
      body { background-color: #fdfdfb; background-image: linear-gradient(#e6ecf5 1px, transparent 1px), linear-gradient(90deg, #e6ecf5 1px, transparent 1px); background-size: 22px 22px; }
      .hero { background: #fff; border: 1px solid #c7d0de; border-left: 6px solid #e3342f; }
      .score-big { background: linear-gradient(transparent 55%, #fff176 55% 92%, transparent 92%); display: inline; padding: 0 .1em; }
      .brand span { background: #fff176; color: #1b2a4a; }
      .home-sec h2 { background: linear-gradient(transparent 60%, #fff176 60%); display: inline; }
      .grp, .plan-list { box-shadow: 0 2px 0 #c7d0de; }
    `
  },
  // The page itself is colour: deep teal background, white cards on top.
  teal: {
    vars: {
      paper: '#0f6e6a', ink: '#10292b', muted: '#5b6f70', soft: '#eef6f5', line: '#e2ecea', 'line-dark': '#c9dbd8',
      primary: '#ff7b54', 'primary-dark': '#d4552f', 'primary-hover': '#ff916f', 'primary-ink': '#10292b',
      accent: '#0f6e6a', 'accent-line': '#7fd1c9', 'accent-bg': '#e3f5f3',
      vocab: '#12a89f', 'vocab-ink': '#0c7a73', 'vocab-bg': '#e0f5f3',
      gram: '#ff7b54', 'gram-ink': '#c2410c', 'gram-bg': '#fff0ea',
      good: '#12a89f', low: '#e5484d'
    },
    extra: `
      .top { border-bottom-color: rgba(255,255,255,.15); } .brand, .nav a { color: #fff; }
      .nav a[aria-current="page"] { background: rgba(255,255,255,.18); color: #fff; }
      .brand span { background: #ffd166; color: #10292b; }
      .home-sec > h2, .sec-head h2, .sec-head p, .home-sec > p { color: #fff !important; }
      .hero { border: 0; box-shadow: 0 18px 40px -18px rgba(0,0,0,.5); }
      .grp, .plan-list { border: 0 !important; box-shadow: 0 10px 30px -16px rgba(0,0,0,.45); }
      .foot, .foot a { color: rgba(255,255,255,.8); }
    `
  },
  // Dark mode with glowing accents.
  neon: {
    vars: {
      paper: '#15112b', card: '#211c40', ink: '#f4f1ff', muted: '#a9a2c9', soft: '#2b2550', line: '#352e60', 'line-dark': '#463d7a',
      primary: '#ff4fa3', 'primary-dark': '#c2186f', 'primary-hover': '#ff6db4', 'primary-ink': '#15112b',
      accent: '#7ef0ff', 'accent-line': '#7ef0ff', 'accent-bg': '#2b2550',
      vocab: '#2de2e6', 'vocab-ink': '#7ef0ff', 'vocab-bg': '#1d3a4a',
      gram: '#ffb020', 'gram-ink': '#ffc857', 'gram-bg': '#3d2f1a',
      good: '#2de2e6', low: '#ff5c7a', 'right-bg': '#123a33', 'right-ink': '#7ff5c9'
    },
    extra: `
      .hero { background: linear-gradient(135deg,#2a1f5c,#211c40); border: 1px solid #463d7a; box-shadow: 0 0 0 1px rgba(255,79,163,.15), 0 20px 50px -20px rgba(255,79,163,.45); }
      .btn.primary { box-shadow: 0 4px 0 #c2186f, 0 0 24px -4px rgba(255,79,163,.7) !important; }
      .seg input:checked + span { background: #f4f1ff; color: #15112b; }
      .brand span { background: #ff4fa3; color: #15112b; }
      .nav a[aria-current="page"] { background: #2b2550; color: #7ef0ff; }
      .btn { box-shadow: 0 3px 0 #352e60 !important; }
    `
  },
  // Warm retro: mustard card, burnt orange, plum, rounded and soft.
  retro: {
    vars: {
      paper: '#f6ecd9', ink: '#3a2416', muted: '#7a6150', soft: '#efe1c6', line: '#e6d3b3', 'line-dark': '#d5bd96',
      primary: '#e4572e', 'primary-dark': '#a83a17', 'primary-hover': '#ef6d47', 'primary-ink': '#fff7ea',
      accent: '#8c2f5e', 'accent-line': '#d7a2bd', 'accent-bg': '#f5e1ea',
      vocab: '#2a9d8f', 'vocab-ink': '#1d6f65', 'vocab-bg': '#d9efe9',
      gram: '#8c2f5e', 'gram-ink': '#8c2f5e', 'gram-bg': '#f5e1ea',
      good: '#2a9d8f', low: '#c8341a', amber: '#e9a13b'
    },
    extra: `
      .hero { background: #f3b33d; border: 0; border-radius: 28px; box-shadow: none; }
      .hero .eyebrow { color: #3a2416; } .hero .score-sub, .hero .mode legend { color: #5a3a22; }
      .hero .gbar-track { background: rgba(58,36,22,.15); }
      .hero .btn:not(.primary) { background: transparent; border-color: #3a2416; box-shadow: none; }
      .hero .seg { background: rgba(255,255,255,.35); border-color: transparent; }
      .grp { border-radius: 24px; border: 0 !important; } .grp.zodynas { background: #d9efe9; } .grp.gramatika { background: #f5e1ea; }
      .grp .area { border-top-color: rgba(58,36,22,.12) !important; }
      .plan-list { border-radius: 24px; border: 0 !important; }
      .brand span { background: #e4572e; color: #fff7ea; border-radius: 99px; }
    `
  },
  // Soft candy gradient behind frosted white cards.
  candy: {
    vars: {
      paper: '#fdf2ff', ink: '#2b1840', muted: '#6e5a86', soft: '#f6eefe', line: '#ecdff8', 'line-dark': '#dcc7f1',
      primary: '#8b3dff', 'primary-dark': '#5a1fc0', 'primary-hover': '#9d5bff', 'primary-ink': '#ffffff',
      accent: '#8b3dff', 'accent-line': '#c9a8ff', 'accent-bg': '#f1e8ff',
      vocab: '#14b8c4', 'vocab-ink': '#0e7f88', 'vocab-bg': '#e0f7f9',
      gram: '#ff4f8b', 'gram-ink': '#c8185a', 'gram-bg': '#ffe6ef',
      good: '#14b8c4', low: '#ff4f6d'
    },
    extra: `
      body { background: linear-gradient(160deg, #ffd6ec 0%, #e9d8ff 40%, #cfefff 100%) fixed; }
      .hero, .grp, .plan-list { background: rgba(255,255,255,.72) !important; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.9) !important; box-shadow: 0 12px 40px -18px rgba(90,31,192,.35); }
      .btn.primary { background: linear-gradient(90deg,#8b3dff,#ff4f8b) !important; border: 0 !important; box-shadow: 0 4px 0 #5a1fc0 !important; }
      .score-big { background: linear-gradient(90deg,#8b3dff,#ff4f8b); -webkit-background-clip: text; color: transparent; }
      .top { border-bottom-color: rgba(255,255,255,.6); }
      .brand span { background: linear-gradient(90deg,#8b3dff,#ff4f8b); color: #fff; }
    `
  }
};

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
  await page.addStyleTag({ content: `:root{${vars}} ${t.extra || ''}` });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `theme2-${name}.png`) });
  await page.close();
}
await browser.close();
console.log('done');
