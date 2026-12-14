import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const ORIG = 'https://astra.skillstrainer.ru';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  return { page, ctx };
}

const { page: cp, ctx: cpCtx } = await login(CLONE, 'vserzhantov@astralinux.ru');

console.log('========== FINAL VERIFICATION ==========\n');

// 1. IMAGES
console.log('1. IMAGES');
await cp.goto(CLONE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const libImgs = await cp.evaluate(() => 
  [...document.querySelectorAll('img')].filter(i => i.src && !i.src.includes('data:')).map(i => ({complete: i.complete, w: i.naturalWidth, h: i.naturalHeight}))
);
const allComplete = libImgs.every(i => i.complete && i.w > 0);
console.log(`   Library: ${libImgs.length} images, all complete: ${allComplete}`);
libImgs.forEach(i => console.log(`     ${i.w}x${i.h} complete=${i.complete}`));

await cp.goto(CLONE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const dashImgs = await cp.evaluate(() => 
  [...document.querySelectorAll('img')].filter(i => i.src && !i.src.includes('data:')).map(i => ({complete: i.complete, w: i.naturalWidth, h: i.naturalHeight}))
);
const dashComplete = dashImgs.every(i => i.complete && i.w > 0);
console.log(`   Dashboard: ${dashImgs.length} images, all complete: ${dashComplete}`);
dashImgs.forEach(i => console.log(`     ${i.w}x${i.h} complete=${i.complete}`));

// 2. DASHBOARD PROGRESS
console.log('\n2. DASHBOARD PROGRESS');
const dashText = await cp.evaluate(() => document.body?.innerText || '');
console.log(`   "3,8" (score): ${dashText.includes('3,8')}`);
console.log(`   "из 10" (10-point scale): ${dashText.includes('из 10')}`);
console.log(`   "уровень: низкий" (level): ${dashText.includes('уровень: низкий')}`);
console.log(`   "ПЕРВАЯ СЕССИЯ" (first session): ${dashText.includes('ПЕРВАЯ СЕССИЯ')}`);
console.log(`   "Обратная связь" (feedback): ${dashText.includes('Обратная связь')}`);
console.log(`   "Сильнее всего" (strongest): ${dashText.includes('Сильнее всего')}`);
console.log(`   "Над чем поработать" (to improve): ${dashText.includes('Над чем поработать')}`);
console.log(`   "Старт встречи" (skill 1): ${dashText.includes('Старт встречи')}`);
console.log(`   "12 дек." (date): ${dashText.includes('12 дек')}`);

// 3. ENGLISH TEXT
console.log('\n3. ENGLISH TEXT');
const engWords = (dashText.match(/[A-Za-z]{3,}/g) || [])
  .filter(w => !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART', 'Astra', 'Linux', 'PRO', 'AI', 'FAQ', 'system', 'SkillsTrainer'].includes(w));
console.log(`   Dashboard English (excl. brands): ${[...new Set(engWords)].join(', ') || 'NONE'}`);

// Check library
await cp.goto(CLONE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const libText = await cp.evaluate(() => document.body?.innerText || '');
const libEng = (libText.match(/[A-Za-z]{3,}/g) || [])
  .filter(w => !['GMT', 'UTC', 'JSON', 'API', 'HTML', 'CSS', 'URL', 'SMART', 'Astra', 'Linux', 'PRO', 'AI', 'FAQ', 'system', 'SkillsTrainer'].includes(w));
console.log(`   Library English (excl. brands): ${[...new Set(libEng)].join(', ') || 'NONE'}`);

// 4. NOTIFICATIONS
console.log('\n4. NOTIFICATIONS');
const notif = await cp.evaluate(() => fetch('/api/notifications/').then(r => r.json()));
console.log(`   Count: ${notif.length}`);
if (notif.length > 0) {
  console.log(`   Type: ${notif[0].type}`);
  console.log(`   Title: ${notif[0].title}`);
  console.log(`   isSeen: ${notif[0].isSeen}`);
}
const unread = await cp.evaluate(() => fetch('/api/notifications/unread-count').then(r => r.json()));
console.log(`   Unread count: ${JSON.stringify(unread)}`);

// Check notification bell on dashboard
await cp.goto(CLONE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const bellText = await cp.evaluate(() => {
  const bell = document.querySelector('[class*=notif], [class*=bell], [data-notif]');
  return bell ? bell.textContent?.trim() : 'no bell found';
});
console.log(`   Bell: ${bellText}`);

// Summary
const summary = await cp.evaluate(() => fetch('/api/games/my/summary').then(r => r.json()));
console.log(`\n5. SUMMARY: ${JSON.stringify(summary)}`);

await cpCtx.close();
await browser.close();
console.log('\n========== ALL CHECKS DONE ==========');
