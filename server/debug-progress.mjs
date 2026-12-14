import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const ORIG = 'https://astra.skillstrainer.ru';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const apis = [];
  page.on('response', r => { if (r.url().includes('/api/')) apis.push({url: r.url().replace(base, ''), status: r.status()}); });
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  return { page, ctx, apis };
}

const { page: cp, ctx: cpCtx, apis: cpApis } = await login(CLONE, 'vserzhantov@astralinux.ru');
cpApis.length = 0;
await cp.goto(CLONE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);

const cloneText = await cp.evaluate(() => document.body?.innerText || '');
console.log('=== CLONE PROGRESS ===');
console.log('Length:', cloneText.length);
console.log(cloneText.slice(0, 1500));
console.log('\nAPI calls:');
[...new Set(cpApis.map(a => a.url.split('?')[0] + ' -> ' + a.status))].forEach(a => console.log('  ' + a));

for (const api of [...new Set(cpApis.map(a => a.url))]) {
  if (api.includes('progress') || api.includes('competence') || api.includes('played') || api.includes('statistics')) {
    const resp = await cp.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, t: t.slice(0, 300)}))), CLONE + api);
    console.log(`\n  ${api}: ${resp.s}`);
    console.log(`  ${resp.t}`);
  }
}

await cp.screenshot({ path: 'docs/screenshots/clone-progress-debug.png', fullPage: true });

const { page: op, ctx: opCtx, apis: opApis } = await login(ORIG, 'vserzhantov@astralinux.ru');
opApis.length = 0;
await op.goto(ORIG + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);

const origText = await op.evaluate(() => document.body?.innerText || '');
console.log('\n\n=== ORIG PROGRESS ===');
console.log('Length:', origText.length);
console.log(origText.slice(0, 1500));
console.log('\nAPI calls:');
[...new Set(opApis.map(a => a.url.split('?')[0] + ' -> ' + a.status))].forEach(a => console.log('  ' + a));

await op.screenshot({ path: 'docs/screenshots/orig-progress-debug.png', fullPage: true });

await cpCtx.close();
await opCtx.close();
await browser.close();
