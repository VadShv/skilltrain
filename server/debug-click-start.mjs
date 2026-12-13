import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message.slice(0, 200)));
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text().slice(0, 150)); });

await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

// Click the first "Начать" button
const startBtn = await page.$('button:has-text("Начать")');
if (startBtn) {
  console.log('Found Start button, clicking...');
  await startBtn.click();
  await page.waitForTimeout(5000);
  
  console.log('URL after click:', page.url());
  console.log('Errors:', errors.length);
  errors.forEach(e => console.log('  ', e));
  
  // Check what's visible now
  const text = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return '';
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    let t = '';
    let n;
    while (n = walker.nextNode()) { if (n.parentElement?.offsetParent !== null) t += n.textContent + ' '; }
    return t.trim().slice(0, 500);
  });
  console.log('Content after click:', text);
  
  // Check for dialog/modal
  const dialog = await page.evaluate(() => {
    const dialogs = document.querySelectorAll('[class*="dialog"], [class*="modal"], [role="dialog"], [class*="overlay"]');
    return Array.from(dialogs).filter(d => d.offsetParent !== null).map(d => ({
      class: d.className?.slice(0, 80),
      text: d.textContent?.trim().slice(0, 200),
    }));
  });
  console.log('Dialogs:', JSON.stringify(dialog, null, 2));
  
  await page.screenshot({ path: 'docs/screenshots/debug-after-start.png', fullPage: true });
}

// Also try clicking on the original for comparison
console.log('\n=== ORIGINAL ===');
const page2 = await (await browser.newContext({ ignoreHTTPSErrors: true })).newPage();
await page2.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page2.waitForTimeout(3000);
await page2.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page2.fill('input[type="password"]', 'Germany2026!');
await page2.click('button[type="submit"]');
await page2.waitForTimeout(8000);

const origBtn = await page2.$('button:has-text("Начать")');
if (origBtn) {
  await origBtn.click();
  await page2.waitForTimeout(5000);
  console.log('Original URL after click:', page2.url());
  const origDialog = await page2.evaluate(() => {
    const dialogs = document.querySelectorAll('[class*="dialog"], [class*="modal"], [role="dialog"], [class*="overlay"]');
    return Array.from(dialogs).filter(d => d.offsetParent !== null).map(d => ({
      class: d.className?.slice(0, 80),
      text: d.textContent?.trim().slice(0, 200),
    }));
  });
  console.log('Original dialogs:', JSON.stringify(origDialog, null, 2));
  const origText = await page2.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300));
  console.log('Original content:', origText);
  await page2.screenshot({ path: 'docs/screenshots/debug-orig-after-start.png', fullPage: true });
}

await browser.close();
