import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const apiCalls = [];
const errors = [];
page.on('response', resp => {
  if (resp.url().includes('/api/')) {
    let body = '';
    resp.text().then(t => body = t.slice(0, 100)).catch(() => {});
    apiCalls.push({ url: resp.url().replace(BASE, ''), status: resp.status(), body: () => body });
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
await page.waitForTimeout(6000);

// Go to Sessions
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

console.log('=== Sessions page ===');
console.log('URL:', page.url());

// Find all buttons/links with "scenario" or "сценарий" text
const allBtns = await page.$$eval('button, a, [role="button"]', els =>
  els.filter(e => e.offsetParent !== null && e.textContent?.trim())
    .map(e => ({ tag: e.tagName, text: e.textContent?.trim().slice(0, 50), href: e.getAttribute('href'), class: e.className?.slice(0, 60) }))
);
console.log('All buttons:');
allBtns.forEach(b => console.log(`  ${b.tag} "${b.text}" href=${b.href}`));

// Look for View Scenario / Посмотреть сценарий / Весь сценарий
const scenarioBtn = await page.$('text=сценарий');
console.log('\nScenario text found:', !!scenarioBtn);

// Try clicking on a session row to see actions
const sessionRows = await page.$$('tr, [class*="row"], [class*="session"]');
console.log('Session rows:', sessionRows.length);

// Check for dropdown menus or action buttons in session rows
const actions = await page.$$eval('[class*="action"], [class*="menu"], [class*="dropdown"]', els =>
  els.filter(e => e.offsetParent !== null)
    .map(e => ({ class: e.className?.slice(0, 60), text: e.textContent?.trim().slice(0, 50) }))
);
console.log('Action elements:', actions.slice(0, 10));

await page.screenshot({ path: 'docs/screenshots/debug-sessions-actions.png', fullPage: true });

// Now try clicking "Начать" (Start) button
console.log('\n=== Clicking Start ===');
apiCalls.length = 0;
errors.length = 0;
const startBtn = await page.$('button:has-text("Начать")');
if (startBtn) {
  await startBtn.click();
  await page.waitForTimeout(8000);
  console.log('URL after Start:', page.url());
  console.log('API calls:');
  apiCalls.forEach(c => console.log(`  ${c.status} ${c.url}`));
  console.log('Errors:', errors.length);
  errors.forEach(e => console.log(`  ${e}`));
  
  const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
  console.log('Content:', text);
  await page.screenshot({ path: 'docs/screenshots/debug-start-error.png', fullPage: true });
}

await browser.close();
