import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function checkAll(email, label, routes) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  console.log(`\n=== ${label} ===`);
  let ok = 0, fail = 0;
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: 'networkidle', timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2500);
    const t = await page.evaluate(() => document.querySelector('main')?.textContent?.trim() || '');
    const ru = /[А-Яа-я]{3,}/.test(t);
    const icon = ru ? '✅' : '❌';
    if (ru) ok++; else fail++;
    console.log(`  ${icon} ${r.padEnd(35)} ${ru?'RU':'EMPTY'} ${t.slice(0,50)}`);
  }
  return { ok, fail };
}

const mgr = await checkAll('ddobrianskaia@astralinux.ru', 'MANAGER', [
  '/dashboards/manager', '/games/list', '/games/tours', '/games/library/manage',
  '/games/knowledge-base', '/games/courses', '/games/scenarios/list',
  '/games/competencies/list', '/games/competencies/skills', '/games/competencies/rubrics',
  '/users/list', '/users/departments', '/users/positions', '/users/custom-fields',
  '/users/chat', '/reports/ranking', '/reports/analytics/tours',
  '/reports/analytics/competencies', '/organization/settings', '/faq/list',
]);

const player = await checkAll('vserzhantov@astralinux.ru', 'PLAYER', [
  '/dashboards/player', '/games/list', '/games/library', '/progress', '/faq/list',
]);

console.log(`\n=== TOTALS ===`);
console.log(`Manager: ${mgr.ok}✅ ${mgr.fail}❌`);
console.log(`Player:  ${player.ok}✅ ${player.fail}❌`);
console.log(`Total:   ${mgr.ok+player.ok}✅ ${mgr.fail+player.fail}❌`);

await browser.close();
