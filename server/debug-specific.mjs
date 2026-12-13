import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text().slice(0, 150)); });

await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

for (const r of ['/games/library/manage', '/games/scenarios/list']) {
  errors.length = 0;
  await page.goto('https://176.108.250.112:3360' + r, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  const t = await page.evaluate(() => document.querySelector('main')?.textContent?.trim() || '');
  console.log(`${r}: ${t.slice(0, 100)}`);
  console.log(`  Errors: ${errors.length}`);
  errors.forEach(e => console.log(`    ${e}`));
}

await browser.close();
