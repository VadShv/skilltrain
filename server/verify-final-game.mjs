import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404') && !m.text().includes('media')) errors.push(m.text().slice(0, 150)); });

// Login as player
await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Go to sessions and click Start
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(8000);

console.log('URL after Start:', page.url());
console.log('Errors:', errors.length);
errors.forEach(e => console.log('  ', e));

// Check page content
const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
console.log('Content:', text);

// Check buttons
const btns = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 40))
);
console.log('Buttons:', btns);

// Check for loading indicators
const loading = await page.evaluate(() => 
  Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]')).filter(l => l.offsetParent !== null).length
);
console.log('Loading indicators:', loading);

await page.screenshot({ path: 'docs/screenshots/verify-final-game.png', fullPage: true });

await browser.close();
