import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

// Login as player
await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Go to sessions and start a game
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(5000);
console.log('Game page:', page.url());

// Click "Посмотреть сценарий"
const viewBtn = await page.$('button:has-text("Посмотреть сценарий")');
if (viewBtn) {
  await viewBtn.click();
  await page.waitForTimeout(5000);
  
  // Check for loading indicators
  const loading = await page.evaluate(() => {
    const loaders = document.querySelectorAll('[class*="progress-linear__indeterminate"], [class*="loading"], [class*="spinner"]');
    return Array.from(loaders).filter(l => l.offsetParent !== null).length;
  });
  console.log('Loading indicators:', loading);
  
  // Check modal content
  const modal = await page.evaluate(() => {
    const overlay = document.querySelector('.v-overlay__content');
    if (!overlay || overlay.offsetParent === null) return null;
    return {
      text: overlay.textContent?.trim().slice(0, 300),
      hasImage: !!overlay.querySelector('img'),
      hasLoading: !!overlay.querySelector('[class*="progress-linear__indeterminate"]'),
    };
  });
  console.log('Modal:', JSON.stringify(modal, null, 2));
  
  await page.screenshot({ path: 'docs/screenshots/verify-scenario-modal.png', fullPage: true });
}

// Also check the Start button error
console.log('\n=== Checking Start button ===');
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);

// Click "Начать" and then "Предоставить доступ к микрофону" or "Готов"
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(5000);

// Check what's on the game preparation page
const prepText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300));
console.log('Preparation page:', prepText);

// Check all buttons
const btns = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim())
    .map(e => ({ text: e.textContent?.trim().slice(0, 40), class: e.className?.slice(0, 50) }))
);
console.log('Buttons:', btns);

await browser.close();
