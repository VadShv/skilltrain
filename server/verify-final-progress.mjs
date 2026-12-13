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

// Progress page
console.log('=== Progress ===');
await page.goto(BASE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 600) || '');
console.log('Text:', text);

const has = {
  competence: text.includes('ОС Asrta'),
  score: text.includes('3,8') || text.includes('3.8'),
  level: text.includes('низкий'),
  skills: text.includes('Старт') || text.includes('Ф —') || text.includes('Д —'),
  empty: text.includes('После первой сессии'),
};
console.log('\nChecks:', has);
console.log('Has data:', !has.empty && (has.competence || has.score));

await page.screenshot({ path: 'docs/screenshots/final-progress.png', fullPage: true });

// Game Detail
console.log('\n=== Game Detail ===');
await page.goto(`${BASE}/games/detail/01a26436-38cf-7386-9243-904633aff01d`, { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

const detailText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 1000) || '');
console.log('Text:', detailText);

const detailHas = {
  scenario: detailText.includes('Сбой при ночной'),
  egor: detailText.includes('Егор'),
  score: detailText.includes('3,8') || detailText.includes('3.8'),
  level: detailText.includes('низкий'),
  skills: detailText.includes('Старт') && detailText.includes('Ф —'),
  bestSkill: detailText.includes('Лучше всего') || detailText.includes('Сильнее'),
  improve: detailText.includes('Над чем поработать'),
  comments: detailText.includes('Комментар') || detailText.includes('Расшифровка'),
};
console.log('\nDetail checks:', detailHas);

await page.screenshot({ path: 'docs/screenshots/final-game-detail.png', fullPage: true });

await browser.close();
