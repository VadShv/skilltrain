import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
const CLONE = 'https://176.108.250.112:3360';
const ORIG = 'https://astra.skillstrainer.ru';
mkdirSync('docs/screenshots/sprint3', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  return page;
}

// Take screenshots of all pages on clone to find English text
const cp = await login(CLONE, 'vserzhantov@astralinux.ru');
const op = await login(ORIG, 'vserzhantov@astralinux.ru');

const pages = [
  ['/dashboards/player', 'dashboard'],
  ['/games/list', 'library'],
  ['/games/my', 'mygames'],
  ['/progress', 'progress'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'gamedetail'],
  ['/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', 'session'],
  ['/games/tours', 'tours'],
  ['/games/ai-study-chat', 'aichat'],
  ['/faq/list', 'faq'],
];

for (const [path, name] of pages) {
  for (const [page, label, base] of [[op, 'orig', ORIG], [cp, 'clone', CLONE]]) {
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `docs/screenshots/sprint3/${label}-${name}.png`, fullPage: true });
  }
  
  // Compare text for English differences
  const origText = await op.evaluate(() => document.body?.innerText || '');
  const cloneText = await cp.evaluate(() => document.body?.innerText || '');
  
  // Find English words in clone that are NOT in original
  const cloneEng = new Set();
  const cloneWords = cloneText.match(/[A-Za-z]{3,}/g) || [];
  for (const w of cloneWords) {
    if (!origText.includes(w) && !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART'].includes(w)) {
      cloneEng.add(w);
    }
  }
  if (cloneEng.size > 0) {
    console.log(`${name}: English in clone NOT in original: ${[...cloneEng].join(', ')}`);
  }
}

// Also check manager pages
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru');
const om = await login(ORIG, 'ddobrianskaia@astralinux.ru');
const mgrPages = [
  ['/dashboards/manager', 'mgr-dashboard'],
  ['/games/list', 'mgr-games'],
  ['/games/scenarios/list', 'mgr-scenarios'],
  ['/users/list', 'mgr-users'],
];
for (const [path, name] of mgrPages) {
  for (const [page, label, base] of [[om, 'orig', ORIG], [cm, 'clone', CLONE]]) {
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `docs/screenshots/sprint3/${label}-${name}.png`, fullPage: true });
  }
  
  const origText = await om.evaluate(() => document.body?.innerText || '');
  const cloneText = await cm.evaluate(() => document.body?.innerText || '');
  const cloneEng = new Set();
  const cloneWords = cloneText.match(/[A-Za-z]{3,}/g) || [];
  for (const w of cloneWords) {
    if (!origText.includes(w) && !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART'].includes(w)) {
      cloneEng.add(w);
    }
  }
  if (cloneEng.size > 0) {
    console.log(`${name}: English in clone NOT in original: ${[...cloneEng].join(', ')}`);
  }
}

console.log('\n=== Screenshots saved to docs/screenshots/sprint3/ ===');
await browser.close();
