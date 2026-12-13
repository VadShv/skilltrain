import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const errors = [];
page.on('pageerror', e => errors.push(e.message.slice(0, 200)));
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text().slice(0, 150)); });

await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

for (const route of ['/users/positions', '/users/custom-fields']) {
  errors.length = 0;
  await page.goto('https://176.108.250.112:3360' + route, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  
  const info = await page.evaluate(() => {
    const main = document.querySelector('main');
    return {
      text: main?.textContent?.trim().slice(0, 200) || '',
      html: main?.innerHTML?.slice(0, 300) || '',
    };
  });
  
  console.log(`\n=== ${route} ===`);
  console.log('Text:', info.text);
  console.log('HTML:', info.html);
  console.log('Errors:', errors);
}

await browser.close();
