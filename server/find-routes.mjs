import { chromium } from 'playwright';
const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

for (const [base, label] of [[ORIG, 'ORIG'], [CLONE, 'CLONE']]) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  console.log(`${label} after login: ${page.url().replace(base, '')}`);
  
  // Try various routes
  for (const p of ['/dashboard', '/home', '/', '/player', '/games', '/games/list', '/sessions', '/session', '/my-games', '/my-sessions']) {
    await page.goto(base + p, { waitUntil: 'domcontentloaded', timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(3000);
    const url = page.url().replace(base, '');
    const len = await page.evaluate(() => document.body?.innerText?.trim().length || 0);
    const is404 = await page.evaluate(() => document.body?.innerText?.includes('404') || false);
    if (!is404 && len > 200) console.log(`  ${label} ${p.padEnd(15)} -> ${url} len=${len} OK`);
  }
  await ctx.close();
}
await browser.close();
