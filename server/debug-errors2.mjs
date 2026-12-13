import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text()); });
await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);
console.log('JS Errors:', errors.length);
errors.forEach(e => console.log('  ', e.slice(0, 300)));
const mainHTML = await page.evaluate(() => document.querySelector('main')?.innerHTML?.slice(0, 800));
console.log('Main HTML:', mainHTML);
// Check the page-content div
const pageContent = await page.evaluate(() => {
  const pc = document.querySelector('.page-content-container, [class*="page-content"], .layout-page-content');
  return pc ? { class: pc.className, html: pc.innerHTML.slice(0, 500), visible: pc.offsetParent !== null } : 'not found';
});
console.log('Page content:', JSON.stringify(pageContent, null, 2));
await browser.close();
