import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(CLONE + '/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

// Check dashboard
await page.goto(CLONE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
await page.screenshot({ path: 'docs/screenshots/sprint3/clone-dashboard-final.png', fullPage: true });
const dashText = await page.evaluate(() => document.body?.innerText || '');
console.log('Dashboard has "3,8":', dashText.includes('3,8'));
console.log('Dashboard has "из 10":', dashText.includes('из 10'));
console.log('Dashboard has "ПЕРВАЯ СЕССИЯ":', dashText.includes('ПЕРВАЯ СЕССИЯ'));
console.log('Dashboard has "Обратная связь":', dashText.includes('Обратная связь'));
console.log('Dashboard has "уровень: низкий":', dashText.includes('уровень: низкий'));

// Check library
await page.goto(CLONE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
await page.screenshot({ path: 'docs/screenshots/sprint3/clone-library-final.png', fullPage: true });
const libImgs = await page.evaluate(() => 
  [...document.querySelectorAll('img')].filter(i => i.src && !i.src.includes('data:')).map(i => ({src: i.src.replace(location.origin, ''), complete: i.complete, w: i.naturalWidth, h: i.naturalHeight}))
);
console.log('\nLibrary images:');
libImgs.forEach(i => console.log(`  ${i.src.slice(0, 60)} complete=${i.complete} ${i.w}x${i.h}`));

// Check session page for English
await page.goto(CLONE + '/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
await page.waitForTimeout(5000);
const sessText = await page.evaluate(() => document.body?.innerText || '');
const engWords = (sessText.match(/[A-Za-z]{3,}/g) || []).filter(w => !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART', 'Astra', 'Linux', 'PRO', 'AI', 'FAQ', 'system', 'SkillsTrainer'].includes(w));
console.log('\nSession English words:', [...new Set(engWords)].join(', ') || 'NONE');

await browser.close();
