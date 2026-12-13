import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return page;
}

// PLAYER TEST
console.log('=== PLAYER ===');
const player = await login('vserzhantov@astralinux.ru');

// Dashboard
await player.goto(BASE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await player.waitForTimeout(3000);
const dashText = await player.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 100) || '');
console.log('Dashboard:', /[А-Яа-я]{3,}/.test(dashText) ? '✅ RU' : '❌', dashText.slice(0, 60));

// Sessions
await player.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await player.waitForTimeout(3000);
const sessText = await player.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 100) || '');
console.log('Sessions:', /[А-Яа-я]{3,}/.test(sessText) ? '✅ RU' : '❌', sessText.slice(0, 60));

// Start game
await player.$('button:has-text("Начать")').then(b => b?.click());
await player.waitForTimeout(8000);
const gameUrl = player.url();
const gameBtns = await player.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 30))
);
const loading = await player.evaluate(() => 
  Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]')).filter(l => l.offsetParent !== null).length
);
console.log('Game URL:', gameUrl.includes('/games/session/') ? '✅' : '❌', gameUrl.replace(BASE, ''));
console.log('Game buttons:', gameBtns);
console.log('Loading:', loading === 0 ? '✅ none' : `❌ ${loading}`);

await player.screenshot({ path: 'docs/screenshots/final-player-game.png', fullPage: true });

// MANAGER TEST
console.log('\n=== MANAGER ===');
const manager = await login('ddobrianskaia@astralinux.ru');

const mgrPages = [
  '/dashboards/manager', '/games/list', '/games/tours', '/games/library/manage',
  '/games/knowledge-base', '/games/courses', '/games/scenarios/list',
  '/games/competencies/list', '/games/competencies/skills', '/games/competencies/rubrics',
  '/users/list', '/users/departments', '/users/positions', '/users/custom-fields',
  '/users/chat', '/reports/ranking', '/reports/analytics/tours',
  '/reports/analytics/competencies', '/organization/settings', '/faq/list',
];

let ok = 0;
for (const r of mgrPages) {
  await manager.goto(BASE + r, { waitUntil: 'networkidle', timeout: 8000 }).catch(() => {});
  await manager.waitForTimeout(2000);
  const t = await manager.evaluate(() => document.querySelector('main')?.textContent?.trim() || '');
  const ru = /[А-Яа-я]{3,}/.test(t);
  if (ru) ok++;
  console.log(`  ${ru ? '✅' : '❌'} ${r}`);
}
console.log(`Manager pages: ${ok}/${mgrPages.length} RU`);

await browser.close();
