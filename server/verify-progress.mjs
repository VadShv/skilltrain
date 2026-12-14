import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const errors = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', err => errors.push(err.message));

await page.goto(CLONE + '/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

await page.goto(CLONE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

const text = await page.evaluate(() => document.body?.innerText || '');
console.log('Progress page length:', text.length);
console.log('\nText:');
console.log(text.slice(0, 2000));

console.log('\n\nConsole errors:');
errors.forEach(e => console.log('  ' + e.slice(0, 200)));
if (errors.length === 0) console.log('  None');

console.log('\nKey checks:');
console.log('  Has "3,8":', text.includes('3,8'));
console.log('  Has "из 10":', text.includes('из 10'));
console.log('  Has "низкий":', text.includes('низкий'));
console.log('  Has "Сильнее всего":', text.includes('Сильнее всего'));
console.log('  Has "Над чем поработать":', text.includes('Над чем поработать'));
console.log('  Has "Старт встречи":', text.includes('Старт встречи'));
console.log('  Has "ОС Asrta":', text.includes('Asrta'));
console.log('  Has "сессия":', text.includes('сессия'));

await page.screenshot({ path: 'docs/screenshots/clone-progress-fixed.png', fullPage: true });
await browser.close();
