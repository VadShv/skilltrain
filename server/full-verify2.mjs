import { chromium } from 'playwright';
const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email, pass) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', pass);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return page;
}

async function check(page, base, path) {
  await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(4000);
  return page.evaluate(() => document.body?.innerText?.trim().length || 0);
}

const player = [
  ['/dashboard', 'Dashboard'],
  ['/progress', 'Progress'],
  ['/games', 'Games'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail'],
  ['/sessions', 'Sessions'],
  ['/notifications', 'Notifications'],
  ['/help-center', 'Help'],
  ['/profile', 'Profile'],
  ['/settings', 'Settings'],
];

const manager = [
  ['/dashboard', 'Dashboard'],
  ['/users', 'Users'],
  ['/scenarios', 'Scenarios'],
  ['/competences', 'Competences'],
  ['/analytics', 'Analytics'],
  ['/progress', 'Progress'],
  ['/notifications', 'Notif'],
  ['/settings', 'Settings'],
];

console.log('=== PLAYER ===');
const op = await login(ORIG, 'vserzhantov@astralinux.ru', 'Germany2026!');
const cp = await login(CLONE, 'vserzhantov@astralinux.ru', 'Germany2026!');
for (const [p, n] of player) {
  const o = await check(op, ORIG, p);
  const c = await check(cp, CLONE, p);
  const r = Math.min(o, c) / Math.max(o, c, 1);
  console.log(`${n.padEnd(12)} orig=${String(o).padStart(6)} clone=${String(c).padStart(6)} r=${r.toFixed(2)} ${c > 200 ? 'OK' : 'EMPTY'}`);
}

console.log('\n=== MANAGER ===');
const om = await login(ORIG, 'ddobrianskaia@astralinux.ru', 'Germany2026!');
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru', 'Germany2026!');
for (const [p, n] of manager) {
  const o = await check(om, ORIG, p);
  const c = await check(cm, CLONE, p);
  const r = Math.min(o, c) / Math.max(o, c, 1);
  console.log(`${n.padEnd(12)} orig=${String(o).padStart(6)} clone=${String(c).padStart(6)} r=${r.toFixed(2)} ${c > 200 ? 'OK' : 'EMPTY'}`);
}

await browser.close();
