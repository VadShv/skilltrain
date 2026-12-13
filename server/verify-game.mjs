import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text().slice(0, 150)); });
page.on('pageerror', e => errors.push(e.message.slice(0, 150)));

// Login as player
await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Go to sessions
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);

// Click first "Начать" button
const startBtn = await page.$('button:has-text("Начать")');
if (startBtn) {
  await startBtn.click();
  await page.waitForTimeout(5000);
  console.log('URL after Start:', page.url());
  
  // Check if game detail loaded
  const gameId = page.url().split('/').pop();
  const gameDetail = await page.evaluate(id => 
    fetch('/api/games/' + id).then(r => ({ status: r.status, ok: r.ok })).catch(e => ({ status: 0, error: e.message }))
  , gameId);
  console.log('Game detail API:', gameDetail);
  
  // Check preparation
  const prep = await page.evaluate(id => 
    fetch('/api/games/' + id + '/preparation').then(r => ({ status: r.status, ok: r.ok })).catch(e => ({ status: 0, error: e.message }))
  , gameId);
  console.log('Preparation API:', prep);
  
  // Check page content
  const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300) || '');
  console.log('Content:', text);
  console.log('Errors:', errors.length);
  errors.forEach(e => console.log('  ', e));
  
  // Now click "Посмотреть сценарий" (View Scenario)
  console.log('\n=== Clicking View Scenario ===');
  errors.length = 0;
  const viewBtn = await page.$('button:has-text("Посмотреть сценарий"), a:has-text("Посмотреть сценарий")');
  if (viewBtn) {
    await viewBtn.click();
    await page.waitForTimeout(5000);
    console.log('URL after View Scenario:', page.url());
    const scenarioText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300) || '');
    console.log('Scenario content:', scenarioText);
    console.log('Errors:', errors.length);
    errors.forEach(e => console.log('  ', e));
    await page.screenshot({ path: 'docs/screenshots/verify-view-scenario.png', fullPage: true });
  } else {
    console.log('View Scenario button not found');
    // Check what buttons are available
    const btns = await page.$$eval('button, a', els => 
      els.filter(e => e.offsetParent !== null && e.textContent?.trim())
        .map(e => e.textContent?.trim().slice(0, 40))
    );
    console.log('Available buttons:', btns);
  }
  
  await page.screenshot({ path: 'docs/screenshots/verify-game-start.png', fullPage: true });
}

await browser.close();
