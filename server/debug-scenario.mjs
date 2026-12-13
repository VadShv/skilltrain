import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

// Capture ALL API calls and errors
const apiCalls = [];
const errors = [];
page.on('response', resp => {
  if (resp.url().includes('/api/')) {
    apiCalls.push({ url: resp.url().replace(BASE, ''), status: resp.status() });
  }
});
page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
page.on('pageerror', e => errors.push(e.message.slice(0, 200)));

// Login as player
await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

console.log('=== Player dashboard ===');
console.log('URL:', page.url());

// Find and click "Посмотреть сценарий" (View Scenario) or "Весь сценарий" (Full scenario)
const viewScenarioBtn = await page.$('button:has-text("Посмотреть сценарий"), button:has-text("Весь сценарий"), a:has-text("Посмотреть сценарий"), a:has-text("Весь сценарий")');
if (viewScenarioBtn) {
  const btnText = await viewScenarioBtn.textContent();
  console.log('Found button:', btnText?.trim());
  
  apiCalls.length = 0;
  errors.length = 0;
  await viewScenarioBtn.click();
  await page.waitForTimeout(8000);
  
  console.log('\n=== After click "View Scenario" ===');
  console.log('URL:', page.url());
  console.log('API calls:');
  apiCalls.forEach(c => console.log(`  ${c.status} ${c.url}`));
  console.log('Errors:', errors.length);
  errors.forEach(e => console.log(`  ${e}`));
  
  // Check what's visible
  const text = await page.evaluate(() => {
    const main = document.querySelector('main');
    return main?.textContent?.trim().slice(0, 500) || '';
  });
  console.log('Content:', text);
  
  // Check for loading indicators
  const loading = await page.evaluate(() => {
    const loaders = document.querySelectorAll('[class*="loading"], [class*="spinner"], [class*="progress"], [class*="skeleton"]');
    return Array.from(loaders).filter(l => l.offsetParent !== null).map(l => l.className?.slice(0, 60));
  });
  console.log('Loading indicators:', loading);
  
  await page.screenshot({ path: 'docs/screenshots/debug-view-scenario.png', fullPage: true });
} else {
  console.log('No "View Scenario" button found');
  // List all buttons
  const btns = await page.$$eval('button, a', els => 
    els.filter(e => e.offsetParent !== null && e.textContent?.trim())
      .map(e => e.textContent?.trim().slice(0, 40))
  );
  console.log('All buttons:', btns);
}

await browser.close();
