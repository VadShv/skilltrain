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

// Go to sessions
await page.goto('https://astra.skillstrainer.ru/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);

// Click Start
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(5000);
console.log('URL:', page.url());

// Click View Scenario
apiCalls.length = 0;
const viewBtn = await page.$('button:has-text("Посмотреть сценарий")');
if (viewBtn) {
  await viewBtn.click();
  await page.waitForTimeout(5000);
  
  console.log('API calls:', apiCalls);
  
  // Check modal
  const modal = await page.evaluate(() => {
    const overlays = document.querySelectorAll('.v-overlay__content, [role="dialog"], [class*="modal"]');
    return Array.from(overlays).filter(o => o.offsetParent !== null && o.textContent?.trim()).map(o => ({
      class: o.className?.slice(0, 60),
      text: o.textContent?.trim().slice(0, 200),
      hasImage: !!o.querySelector('img'),
      hasLoading: !!o.querySelector('[class*="indeterminate"]'),
    }));
  });
  console.log('Modal:', JSON.stringify(modal, null, 2));
  
  // Check loading
  const loading = await page.evaluate(() => {
    const loaders = document.querySelectorAll('[class*="progress-linear__indeterminate"]');
    return Array.from(loaders).filter(l => l.offsetParent !== null).length;
  });
  console.log('Loading indicators:', loading);
  
  await page.screenshot({ path: 'docs/screenshots/orig-scenario-modal.png', fullPage: true });
}

await browser.close();
