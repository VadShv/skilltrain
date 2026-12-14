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

async function check(page, base, path) {
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(5000);
  return page.evaluate(() => document.body?.innerText?.trim().length || 0);
}

console.log('=== PLAYER ===');
const op = await login(ORIG, 'vserzhantov@astralinux.ru');
const cp = await login(CLONE, 'vserzhantov@astralinux.ru');
const player = [['/dashboard','Dash'],['/progress','Prog'],['/games','Games'],['/games/detail/01a26436-38cf-7386-9243-904633aff01d','Detail'],['/sessions','Sess'],['/notifications','Notif'],['/help-center','Help'],['/profile','Prof']];
for (const [p,n] of player) {
  const o = await check(op, ORIG, p);
  const c = await check(cp, CLONE, p);
  const r = Math.min(o,c)/Math.max(o,c,1);
  console.log(`${n.padEnd(6)} o=${String(o).padStart(6)} c=${String(c).padStart(6)} r=${r.toFixed(2)} ${c>500?'OK':'LOAD'}`);
}

console.log('\n=== MANAGER ===');
const om = await login(ORIG, 'ddobrianskaia@astralinux.ru');
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru');
const mgr = [['/dashboard','Dash'],['/users','Users'],['/scenarios','Scen'],['/competences','Comp'],['/analytics','Anal'],['/progress','Prog'],['/notifications','Notif']];
for (const [p,n] of mgr) {
  const o = await check(om, ORIG, p);
  const c = await check(cm, CLONE, p);
  const r = Math.min(o,c)/Math.max(o,c,1);
  console.log(`${n.padEnd(6)} o=${String(o).padStart(6)} c=${String(c).padStart(6)} r=${r.toFixed(2)} ${c>500?'OK':'LOAD'}`);
}
await browser.close();
