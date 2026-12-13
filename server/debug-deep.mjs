import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return page;
}

const orig = await login('https://astra.skillstrainer.ru');
const clone = await login('https://176.108.250.112:3360');

const ep = '/api/games/my?statuses%5B%5D=time_scheduling&statuses%5B%5D=waiting_for_start&statuses%5B%5D=in_progress&statuses%5B%5D=protocol_approval&sort=next&perPage=4&excludeProgramSteps=1';

const oResp = JSON.parse(await orig.evaluate(u => fetch(u).then(r => r.text()), ep));
const cResp = JSON.parse(await clone.evaluate(u => fetch(u).then(r => r.text()), ep));

console.log('=== ORIG data[0] keys ===');
console.log(Object.keys(oResp.data[0]).sort().join(', '));
console.log('\n=== CLONE data[0] keys ===');
console.log(Object.keys(cResp.data[0]).sort().join(', '));

// Find keys missing in clone
const oKeys = Object.keys(oResp.data[0]);
const cKeys = Object.keys(cResp.data[0]);
const missing = oKeys.filter(k => !cKeys.includes(k));
const extra = cKeys.filter(k => !oKeys.includes(k));
console.log('\nMissing in clone:', missing);
console.log('Extra in clone:', extra);

// Deep compare first item
console.log('\n=== ORIG data[0] ===');
console.log(JSON.stringify(oResp.data[0], null, 2).slice(0, 2000));
console.log('\n=== CLONE data[0] ===');
console.log(JSON.stringify(cResp.data[0], null, 2).slice(0, 2000));

// Check for null values where arrays expected
function findNullArrays(obj, path = '') {
  for (const [k, v] of Object.entries(obj)) {
    if (v === null) console.log(`  NULL: ${path}.${k}`);
    if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'object') {
      findNullArrays(v[0], `${path}.${k}[0]`);
    }
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      findNullArrays(v, `${path}.${k}`);
    }
  }
}

console.log('\n=== NULL fields in ORIG ===');
findNullArrays(oResp.data[0], 'orig');
console.log('\n=== NULL fields in CLONE ===');
findNullArrays(cResp.data[0], 'clone');

await browser.close();
