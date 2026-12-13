import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  
  // Capture ALL API calls
  const apiCalls = [];
  page.on('response', async resp => {
    if (resp.url().includes('/api/')) {
      const status = resp.status();
      let body = '';
      try { body = (await resp.text()).slice(0, 200); } catch(e) {}
      apiCalls.push({ url: resp.url().replace(BASE, ''), status, body });
    }
  });
  
  // Login as PLAYER
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  console.log('=== API calls on player dashboard ===');
  apiCalls.forEach(c => console.log(`  ${c.status} ${c.url}  Body: ${c.body}`));
  console.log(`Total: ${apiCalls.length}`);
  
  // Check what the original site returns for player
  console.log('\n=== Checking original site player API ===');
  const page2 = await context.newPage();
  apiCalls.length = 0;
  await page2.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 }).catch(e => console.log('Original login failed:', e.message));
  await page2.waitForTimeout(3000);
  await page2.fill('input[type="email"]', 'vserzhantov@astralinux.ru').catch(() => {});
  await page2.fill('input[type="password"]', 'Germany2026!').catch(() => {});
  await page2.click('button[type="submit"]').catch(() => {});
  await page2.waitForTimeout(8000);
  
  console.log('Original URL:', page2.url());
  console.log('Original API calls:');
  apiCalls.forEach(c => console.log(`  ${c.status} ${c.url}`));
  
  // Get original player dashboard content
  const origContent = await page2.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500)).catch(() => 'error');
  console.log('Original player main:', origContent);
  
  await page2.screenshot({ path: 'docs/screenshots/debug-original-player.png', fullPage: true }).catch(() => {});
  
  await browser.close();
}

main().catch(console.error);
