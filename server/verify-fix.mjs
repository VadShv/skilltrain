import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function check(base, email, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text().slice(0, 150)); });
  
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  const text = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return '';
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    let t = '';
    let n;
    while (n = walker.nextNode()) { if (n.parentElement?.offsetParent !== null) t += n.textContent + ' '; }
    return t.trim().slice(0, 400);
  });
  
  const hasRussian = /[А-Яа-я]{3,}/.test(text);
  const hasStart = /Начать|Старт|Запустить/.test(text);
  
  console.log(`\n=== ${label} ===`);
  console.log('URL:', page.url());
  console.log('Errors:', errors.length);
  console.log('Has Russian:', hasRussian);
  console.log('Has Start button:', hasStart);
  console.log('Text:', text.slice(0, 200));
  
  await page.screenshot({ path: `docs/screenshots/verify-${label}.png`, fullPage: true });
  return { hasRussian, hasStart, text };
}

const player = await check('https://176.108.250.112:3360', 'vserzhantov@astralinux.ru', 'player');
const manager = await check('https://176.108.250.112:3360', 'ddobrianskaia@astralinux.ru', 'manager');

console.log('\n=== SUMMARY ===');
console.log('Player: Russian:', player.hasRussian, 'Start:', player.hasStart);
console.log('Manager: Russian:', manager.hasRussian, 'Start:', manager.hasStart);

await browser.close();
