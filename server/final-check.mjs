import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

console.log('=== PROGRESS ===');
await page.goto(BASE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
let t = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 600) || '');
console.log(t);
console.log('\nHas competence:', t.includes('Asrta'));
console.log('Has score:', t.includes('3,8') || t.includes('3.8'));
console.log('Has skills:', t.includes('Старт') || t.includes('Ф —'));
console.log('Empty state:', t.includes('После первой'));
await page.screenshot({ path: 'docs/screenshots/final-progress-check.png', fullPage: true });

console.log('\n=== GAME DETAIL ===');
await page.goto(BASE + '/games/detail/01a26436-38cf-7386-9243-904633aff01d', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
t = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 800) || '');
console.log(t);
console.log('\nHas scenario:', t.includes('Сбой'));
console.log('Has Egor:', t.includes('Егор'));
console.log('Has score:', t.includes('3,8') || t.includes('3.8'));
console.log('Has skills:', t.includes('Старт') && t.includes('Ф —'));
console.log('Has comments:', t.includes('Комментар') || t.includes('Расшифровка'));
await page.screenshot({ path: 'docs/screenshots/final-detail-check.png', fullPage: true });

await browser.close();
