import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  const page = await context.newPage();
  
  // Capture ALL console messages
  page.on('console', msg => {
    console.log(`[${msg.type()}]`, msg.text().slice(0, 200));
  });
  page.on('pageerror', err => {
    console.log('[PAGE-ERROR]', err.message.slice(0, 300));
  });
  page.on('requestfailed', req => {
    console.log('[REQ-FAIL]', req.url().slice(-60), req.failure()?.errorText);
  });
  
  // Login
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  console.log('\n=== URL:', page.url());
  
  // Check what routes are available
  const navLinks = await page.$$eval('a[href]', els => 
    els.map(e => ({ href: e.getAttribute('href'), text: e.textContent?.trim().slice(0, 30) }))
    .filter(l => l.href && !l.href.startsWith('http') && !l.href.startsWith('#'))
  );
  console.log('\n=== Nav links:');
  navLinks.forEach(l => console.log(`  ${l.href} → ${l.text}`));
  
  await page.screenshot({ path: 'docs/screenshots/debug-manager-home.png', fullPage: true });
  
  // Try clicking on "Сессии" (Sessions) or "Туры" (Tours)
  console.log('\n=== Trying to navigate to sessions/tours ===');
  for (const link of navLinks) {
    if (link.text?.match(/сесси|тур|игр|тренаж/i)) {
      console.log(`Trying: ${link.href} → ${link.text}`);
      await page.goto(`${BASE}${link.href}`, { waitUntil: 'networkidle', timeout: 10000 }).catch(e => console.log('Nav error:', e.message));
      await page.waitForTimeout(3000);
      const text = await page.textContent('body');
      const hasError = text?.includes('Приложение не загрузилось');
      const has404 = text?.includes('404') || text?.includes('не найдена');
      console.log(`  Error: ${hasError}, 404: ${has404}, textLen: ${text?.length}`);
      await page.screenshot({ path: `docs/screenshots/debug-${link.href.replace(/\//g, '-')}.png`, fullPage: true });
      break;
    }
  }
  
  await browser.close();
}

main().catch(console.error);
