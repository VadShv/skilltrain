import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto(CLONE + '/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

for (const [path, name] of [['/dashboard','Dash'],['/games','Games'],['/sessions','Sess']]) {
  await page.goto(CLONE + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(5000);
  const url = page.url();
  const text = await page.evaluate(() => document.body?.innerText?.trim().slice(0, 200) || '');
  console.log(`${name}: url=${url.replace(CLONE,'')}`);
  console.log(`  text: ${text.slice(0, 150)}`);
  console.log('');
}
await browser.close();
