import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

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
console.log('URL:', page.url());

// Check loading BEFORE
const before = await page.evaluate(() => 
  Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]')).filter(l => l.offsetParent !== null).length
);
console.log('Loading before:', before);

// Click View Scenario
await page.$('button:has-text("Посмотреть сценарий")').then(b => b?.click());
await page.waitForTimeout(5000);

const after = await page.evaluate(() => 
  Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]')).filter(l => l.offsetParent !== null).length
);
console.log('Loading after:', after);

// Check dialog
const dialog = await page.$('.v-dialog').then(d => d?.evaluate(e => ({
  visible: e.offsetParent !== null,
  text: e.textContent?.trim().slice(0, 300),
  hasImage: !!e.querySelector('img'),
  imgSrc: e.querySelector('img')?.src?.slice(0, 50),
})));
console.log('Dialog:', JSON.stringify(dialog, null, 2));

await page.screenshot({ path: 'docs/screenshots/orig-modal.png', fullPage: true });

await browser.close();
