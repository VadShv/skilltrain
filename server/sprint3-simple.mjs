import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const ORIG = 'https://astra.skillstrainer.ru';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function check(base, email, path) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(4000);
  const text = await page.evaluate(() => document.body?.innerText || '');
  await ctx.close();
  return text;
}

const email = 'vserzhantov@astralinux.ru';
const pages = [
  ['/dashboards/player', 'Dashboard'],
  ['/games/list', 'Library'],
  ['/games/my', 'MyGames'],
  ['/progress', 'Progress'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail'],
  ['/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', 'Session'],
];

for (const [path, name] of pages) {
  const origText = await check(ORIG, email, path);
  const cloneText = await check(CLONE, email, path);
  
  // Find English words in clone that are NOT in original
  const cloneEng = new Set();
  const cloneWords = (cloneText.match(/[A-Za-z]{3,}/g) || []);
  for (const w of cloneWords) {
    if (!origText.includes(w) && !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART', 'Astra', 'Linux', 'PRO', 'AI', 'FAQ'].includes(w)) {
      cloneEng.add(w);
    }
  }
  
  // Also find English words in original that are NOT in clone
  const origEng = new Set();
  const origWords = (origText.match(/[A-Za-z]{3,}/g) || []);
  for (const w of origWords) {
    if (!cloneText.includes(w) && !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART', 'Astra', 'Linux', 'PRO', 'AI', 'FAQ'].includes(w)) {
      origEng.add(w);
    }
  }
  
  console.log(`${name}:`);
  if (cloneEng.size > 0) console.log(`  Clone-only English: ${[...cloneEng].join(', ')}`);
  if (origEng.size > 0) console.log(`  Orig-only English: ${[...origEng].join(', ')}`);
  if (cloneEng.size === 0 && origEng.size === 0) console.log(`  No English differences`);
}

await browser.close();
