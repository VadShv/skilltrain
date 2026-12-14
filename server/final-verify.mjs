import { chromium } from 'playwright';
const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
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
  return page;
}

async function check(op, cp, path, name) {
  await op.goto(ORIG + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await op.waitForTimeout(4000);
  await cp.goto(CLONE + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cp.waitForTimeout(4000);
  const o = await op.evaluate(() => document.body?.innerText?.trim().length || 0);
  const c = await cp.evaluate(() => document.body?.innerText?.trim().length || 0);
  const r = Math.min(o, c) / Math.max(o, c, 1);
  console.log(`${name.padEnd(16)} o=${String(o).padStart(6)} c=${String(c).padStart(6)} r=${r.toFixed(2)} ${c > 500 ? 'OK' : 'CHK'}`);
}

console.log('=== PLAYER ===');
const op = await login(ORIG, 'vserzhantov@astralinux.ru');
const cp = await login(CLONE, 'vserzhantov@astralinux.ru');
await check(op, cp, '/dashboards/player', 'Dashboard');
await check(op, cp, '/progress', 'Progress');
await check(op, cp, '/games/my', 'Games');
await check(op, cp, '/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail');
await check(op, cp, '/notifications', 'Notifications');
await check(op, cp, '/help-center', 'HelpCenter');

console.log('\n=== MANAGER ===');
const om = await login(ORIG, 'ddobrianskaia@astralinux.ru');
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru');
await check(om, cm, '/dashboards/manager', 'Dashboard');
await check(om, cm, '/users', 'Users');
await check(om, cm, '/scenarios', 'Scenarios');
await check(om, cm, '/competences', 'Competences');
await check(om, cm, '/analytics', 'Analytics');
await check(om, cm, '/progress', 'Progress');

await browser.close();
console.log('\n=== DONE ===');
