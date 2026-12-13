import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function check(base, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const apiCalls = [];
  page.on('response', r => { if (r.url().includes('/api/')) apiCalls.push(r.url().replace(base, '').split('?')[0] + ' -> ' + r.status()); });
  
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  // Go to sessions and start a game
  await page.goto(base + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  await page.$('button:has-text("Начать")').then(b => b?.click());
  await page.waitForTimeout(5000);
  
  console.log(`\n=== ${label} ===`);
  console.log('Game page URL:', page.url());
  
  // Click "Посмотреть сценарий"
  apiCalls.length = 0;
  const viewBtn = await page.$('button:has-text("Посмотреть сценарий")');
  if (viewBtn) {
    await viewBtn.click();
    await page.waitForTimeout(5000);
    
    console.log('URL after click:', page.url());
    console.log('API calls after click:');
    apiCalls.forEach(c => console.log('  ' + c));
    
    // Check for dialog/modal
    const modal = await page.evaluate(() => {
      const dialogs = document.querySelectorAll('[class*="dialog"], [role="dialog"], [class*="modal"], [class*="popup"], [class*="overlay"]:not([class*="v-btn"])');
      return Array.from(dialogs).filter(d => d.offsetParent !== null && d.textContent?.trim()).map(d => ({
        class: d.className?.slice(0, 80),
        text: d.textContent?.trim().slice(0, 200),
      }));
    });
    console.log('Modals:', JSON.stringify(modal, null, 2));
    
    // Check for loading indicators
    const loading = await page.evaluate(() => {
      const loaders = document.querySelectorAll('[class*="loading"], [class*="spinner"], [class*="progress"], [class*="skeleton"]');
      return Array.from(loaders).filter(l => l.offsetParent !== null).map(l => l.className?.slice(0, 60));
    });
    console.log('Loading:', loading);
    
    // Check full page text
    const text = await page.evaluate(() => document.body.textContent?.trim().slice(0, 500));
    console.log('Page text:', text?.slice(0, 200));
    
    await page.screenshot({ path: `docs/screenshots/verify-${label}-scenario.png`, fullPage: true });
  }
}

await check('https://176.108.250.112:3360', 'clone');
await check('https://astra.skillstrainer.ru', 'orig');

await browser.close();
