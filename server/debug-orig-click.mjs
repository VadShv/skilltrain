import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const apiCalls = [];
page.on('response', r => { if (r.url().includes('/api/')) apiCalls.push(r.url().replace('https://astra.skillstrainer.ru', '').split('?')[0] + ' -> ' + r.status()); });

await page.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(3000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

await page.goto('https://astra.skillstrainer.ru/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(5000);
console.log('Game URL:', page.url());

// Get all buttons before click
const btnsBefore = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 40))
);
console.log('Buttons:', btnsBefore);

// Click View Scenario
apiCalls.length = 0;
await page.$('button:has-text("Посмотреть сценарий")').then(b => b?.click());
await page.waitForTimeout(5000);

console.log('URL after click:', page.url());
console.log('API calls:', apiCalls);

// Check what's visible
const text = await page.evaluate(() => document.body.textContent?.trim().slice(0, 500));
console.log('Body text:', text?.slice(0, 300));

// Check for new page/dialog
const newBtns = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 40))
);
console.log('Buttons after:', newBtns);

// Check for any new elements
const newElements = await page.evaluate(() => {
  // Check for route change
  const main = document.querySelector('main');
  return main?.textContent?.trim().slice(0, 300);
});
console.log('Main text:', newElements);

await page.screenshot({ path: 'docs/screenshots/orig-after-view.png', fullPage: true });

await browser.close();
