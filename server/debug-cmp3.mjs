import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function loginAndCheck(base, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message.slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text().slice(0, 200)); });
  
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  const mainHTML = await page.evaluate(() => {
    const main = document.querySelector('main');
    return main ? main.innerHTML.slice(0, 1000) : 'no main';
  });
  
  const visibleText = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return 'no main';
    // Get text from visible elements only
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    let text = '';
    let node;
    while (node = walker.nextNode()) {
      if (node.parentElement?.offsetParent !== null) {
        text += node.textContent + ' ';
      }
    }
    return text.trim().slice(0, 500);
  });
  
  console.log(`\n=== ${label} ===`);
  console.log('URL:', page.url());
  console.log('Errors:', errors.length);
  errors.forEach(e => console.log('  ', e));
  console.log('Visible text:', visibleText);
  console.log('Main HTML (first 300):', mainHTML.slice(0, 300));
  
  await page.screenshot({ path: `docs/screenshots/debug-${label}-player.png`, fullPage: true });
  return page;
}

const origPage = await loginAndCheck('https://astra.skillstrainer.ru', 'orig');
const clonePage = await loginAndCheck('https://176.108.250.112:3360', 'clone');

await browser.close();
