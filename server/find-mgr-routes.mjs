import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto(CLONE + '/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);
console.log('After login:', page.url().replace(CLONE, ''));

// Get all nav links
const links = await page.evaluate(() => {
  return [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h && h.startsWith('/') && !h.startsWith('/api'));
});
console.log('Nav links:', [...new Set(links)].slice(0, 20).join(', '));

// Check each
for (const link of [...new Set(links)].filter(h => h.startsWith('/') && !h.startsWith('/api')).slice(0, 15)) {
  await page.goto(CLONE + link, { waitUntil: 'networkidle', timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(3000);
  const len = await page.evaluate(() => document.body?.innerText?.trim().length || 0);
  if (len > 200) console.log(`  ${link.padEnd(30)} len=${len} OK`);
}
await browser.close();
