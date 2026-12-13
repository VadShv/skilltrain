import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  const page = await context.newPage();
  
  // Capture failed API calls
  const failedReqs = [];
  page.on('response', resp => {
    if (resp.status() >= 400 && resp.url().includes('/api/')) {
      failedReqs.push({ url: resp.url().replace(BASE, ''), status: resp.status() });
    }
  });
  page.on('requestfailed', req => {
    const url = req.url();
    if (url.includes(BASE) || url.includes('/api/') || url.includes('/assets/')) {
      failedReqs.push({ url: url.replace(BASE, ''), status: 'FAILED', error: req.failure()?.errorText });
    }
  });
  
  // Login
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  console.log('=== Failed requests on dashboard ===');
  failedReqs.forEach(r => console.log(`  ${r.status} ${r.url} ${r.error || ''}`));
  console.log(`Total failed: ${failedReqs.length}`);
  
  // Check if the error div is visible
  const errorVisible = await page.evaluate(() => {
    const el = document.querySelector('[class*="error"]') || document.querySelector('[class*="failed"]');
    const texts = Array.from(document.querySelectorAll('div')).filter(d => d.textContent?.includes('Приложение не загрузилось')).map(d => ({ 
      visible: d.offsetParent !== null, 
      class: d.className?.slice(0, 50),
      parent: d.parentElement?.className?.slice(0, 50)
    }));
    return texts;
  });
  console.log('\n=== Error elements ===');
  console.log(JSON.stringify(errorVisible, null, 2));
  
  // Check the actual DOM structure
  const domInfo = await page.evaluate(() => {
    const app = document.getElementById('app');
    return {
      appExists: !!app,
      appChildren: app?.children?.length ?? 0,
      appInnerHTML_length: app?.innerHTML?.length ?? 0,
      hasVueApp: !!app?.__vue_app__,
    };
  });
  console.log('\n=== DOM info ===');
  console.log(JSON.stringify(domInfo, null, 2));
  
  // Check the error message source - is it from a loading timeout?
  const loadingState = await page.evaluate(() => {
    // Check for loading spinners or skeletons
    const loaders = document.querySelectorAll('[class*="loading"], [class*="skeleton"], [class*="spinner"]');
    return {
      loaders: loaders.length,
      loaderClasses: Array.from(loaders).slice(0, 3).map(l => l.className?.slice(0, 60)),
    };
  });
  console.log('\n=== Loading state ===');
  console.log(JSON.stringify(loadingState, null, 2));
  
  // Try navigating to /games/tours and capture API calls
  console.log('\n=== Navigating to /games/tours ===');
  failedReqs.length = 0;
  await page.goto(`${BASE}/games/tours`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  console.log('Failed requests on tours:');
  failedReqs.forEach(r => console.log(`  ${r.status} ${r.url}`));
  
  // Check what the page shows
  const toursContent = await page.evaluate(() => {
    const main = document.querySelector('main, [class*="content"], [class*="page"]');
    return {
      mainText: main?.textContent?.trim().slice(0, 200) ?? 'no main',
      bodyText: document.body.textContent?.trim().slice(0, 200),
    };
  });
  console.log('\nTours content:', JSON.stringify(toursContent, null, 2));
  
  await browser.close();
}

main().catch(console.error);
