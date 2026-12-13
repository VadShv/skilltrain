import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message.slice(0, 200)));
page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text().slice(0, 200)); });

await page.route('**/api/programs/my**', route => route.fulfill({ status: 404, body: '{"message":"Not found"}' }));
await page.route('**/api/quizzes/my**', route => route.fulfill({ status: 404, body: '{"message":"Not found"}' }));

await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

const visibleText = await page.evaluate(() => {
  const main = document.querySelector('main');
  if (!main) return 'no main';
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  let text = '';
  let node;
  while (node = walker.nextNode()) {
    if (node.parentElement?.offsetParent !== null) text += node.textContent + ' ';
  }
  return text.trim().slice(0, 500);
});

console.log('Errors:', errors.length);
errors.forEach(e => console.log('  ', e));
console.log('Visible text:', visibleText);
await page.screenshot({ path: 'docs/screenshots/debug-intercepted.png', fullPage: true });
await browser.close();
