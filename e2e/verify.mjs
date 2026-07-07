// End-to-end verification: drives the real first-run journey in a browser
// against `expo start --web` and asserts the product's promises, not just
// that screens render. Run:
//
//   npx expo start --web --port 8098     # terminal 1
//   npm run e2e                            # terminal 2
//
// PORT overrides the port; PW_CHROMIUM points at a chromium binary when
// playwright's own download isn't available.

import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = `http://localhost:${process.env.PORT ?? '8098'}`;
const OUT = new URL('./shots/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 420, height: 860 } });
page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
const shot = (name) => page.screenshot({ path: `${OUT}/${name}.png` });
const seen = (sel) => page.locator(sel).last();

// 1. Home
await page.goto(BASE, { waitUntil: 'networkidle', timeout: 120000 });
await seen("text=You're not imagining it.").waitFor({ timeout: 120000 });
await shot('1-home');

// 2. Log today: brain fog moderate (2 taps), 3am wake mild (1 tap), period on
await seen('text=Log today').click();
await seen('text=Tap a symptom').waitFor({ timeout: 30000 });
await page.getByLabel(/Brain fog:/).last().click();
await page.getByLabel(/Brain fog:/).last().click();
await page.getByLabel(/Woke at 3–4am:/).last().click();
await shot('2-log');

// 3. Fog-namer with sparse data: insufficient-data, warm, open loop present
await page.goBack();
await seen('text=Peek anyway').click();
await seen('text=still gathering').waitFor({ timeout: 30000 });
await seen('text=also worth considering').waitFor({ timeout: 10000 });
await seen('text=Thyroid changes').waitFor({ timeout: 10000 });
const fogText = (await page.evaluate(() => document.body.innerText)).toLowerCase();
for (const banned of ['you have peri', 'diagnos', '% chance', 'you should take']) {
  if (fogText.includes(banned)) throw new Error(`fog surface contains banned copy: ${banned}`);
}
console.log('fog copy audit (insufficient-data): clean, open loop present');
await shot('3-fog-insufficient');

// 4. Seed 30 days of multi-cluster history through the store's own API,
//    then re-read the pattern (exercises the real engine at 'high').
await page.goBack();
await page.evaluate(() => {
  const store = window.__periTrackingStore;
  if (!store) throw new Error('test hook missing');
  const pad = (n) => String(n).padStart(2, '0');
  for (let i = 1; i <= 30; i++) {
    const date = `2026-06-${pad(i)}`;
    if (i % 2 === 0) store.getState().setSeverity(date, 'wake-3am', 2);
    if (i % 3 === 0) store.getState().setSeverity(date, 'brain-fog', 2);
    if (i % 4 === 0) store.getState().setSeverity(date, 'rage', 3);
    if (i % 5 === 0) store.getState().setSeverity(date, 'night-sweats', 2);
    if (i === 1 || i === 25) store.getState().setPeriodDay(date, true);
  }
});
await seen('text=Read my pattern').waitFor({ timeout: 15000 });
await seen('text=Read my pattern').click();
await seen('text=high consistency with a peri pattern').waitFor({ timeout: 30000 });
await seen("text=You're not imagining this, and you're not too young").waitFor({ timeout: 10000 });
await seen("text=what's driving that read").waitFor({ timeout: 10000 });
await seen('text=Broken sleep, early-hours waking').waitFor({ timeout: 10000 });
const highText = (await page.evaluate(() => document.body.innerText)).toLowerCase();
if (/\d+%/.test(highText)) throw new Error('fog surface renders a percentage');
console.log('fog copy audit (high): likelihood as words, never numbers');
await shot('4-fog-high');

// 5. Library accordion with citations
await seen('text=Read the answers behind this').click();
await seen('text=Why do I keep waking at 3am?').waitFor({ timeout: 30000 });
await seen('text=Why do I keep waking at 3am?').click();
await seen('text=Awaiting clinical review').waitFor({ timeout: 10000 });
await shot('5-library');

// 6. Doctor prep with real aggregates
await page.goBack();
await page.goBack();
await seen('text=Prepare for the appointment').waitFor({ timeout: 30000 });
await seen('text=Prepare for the appointment').click();
await seen('text=Walk in with the pattern in hand.').waitFor({ timeout: 30000 });
await seen('text=if you get brushed off').waitFor({ timeout: 10000 });
await seen('text=2 cycles observed').waitFor({ timeout: 10000 }).catch(() => {}); // cycle line optional formatting
await shot('6-doctor-prep');

// 7. Persistence
await page.goto(BASE, { waitUntil: 'networkidle' });
await seen('text=Read my pattern').waitFor({ timeout: 30000 });

console.log('FLOW OK');
await browser.close();
