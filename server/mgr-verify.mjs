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

const om = await login(ORIG, 'ddobrianskaia@astralinux.ru');
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru');

for (const [p, n] of [['/dashboards/manager','Dashboard'],['/users','Users'],['/scenarios','Scenarios'],['/competences','Competences'],['/analytics','Analytics'],['/progress','Progress']]) {
  await om.goto(ORIG + p, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await om.waitForTimeout(4000);
  await cm.goto(CLONE + p, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cm.waitForTimeout(4000);
  const o = await om.evaluate(() => document.body?.innerText?.trim().length || 0);
  const c = await cm.evaluate(() => document.body?.innerText?.trim().length || 0);
  const r = Math.min(o, c) / Math.max(o, c, 1);
  console.log(`${n.padEnd(14)} o=${String(o).padStart(6)} c=${String(c).padStart(6)} r=${r.toFixed(2)} ${c > 500 ? 'OK' : 'CHK'}`);
}
await browser.close();
