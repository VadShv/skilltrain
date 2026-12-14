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
const { page: op, ctx: opCtx } = await login(ORIG, 'vserzhantov@astralinux.ru');

// Check console errors on clone progress page
const errors = [];
cp.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
cp.on('pageerror', err => errors.push(err.message));

await cp.goto(CLONE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);

console.log('=== CONSOLE ERRORS ===');
errors.forEach(e => console.log('  ' + e.slice(0, 200)));
if (errors.length === 0) console.log('  None');

// Compare exact API responses
console.log('\n=== API COMPARISON ===');
const apis = [
  '/api/statistics/played-competencies',
  '/api/statistics/competence-progress?competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m',
  '/api/scenarios/library?excludeUpcoming=1&competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b',
  '/api/games/my?competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b&statuses%5B%5D=time_scheduling&statuses%5B%5D=waiting_for_start&statuses%5B%5D=in_progress&sort=next&perPage=50',
];

for (const api of apis) {
  const origResp = await op.evaluate(u => fetch(u).then(r => r.text()), ORIG + api);
  const cloneResp = await cp.evaluate(u => fetch(u).then(r => r.text()), CLONE + api);
  
  const origJson = JSON.parse(origResp);
  const cloneJson = JSON.parse(cloneResp);
  
  console.log(`\n${api.split('?')[0]}:`);
  console.log(`  ORIG keys: ${Object.keys(origJson).join(', ')}`);
  console.log(`  CLONE keys: ${Object.keys(cloneJson).join(', ')}`);
  
  // Check specific fields
  if (api.includes('competence-progress')) {
    console.log(`  ORIG competence: ${JSON.stringify(origJson.competence)}`);
    console.log(`  CLONE competence: ${JSON.stringify(cloneJson.competence)}`);
    console.log(`  ORIG sessionsAllTime: ${origJson.sessionsAllTime}`);
    console.log(`  CLONE sessionsAllTime: ${cloneJson.sessionsAllTime}`);
    console.log(`  ORIG reportsAvailable: ${origJson.reportsAvailable}`);
    console.log(`  CLONE reportsAvailable: ${cloneJson.reportsAvailable}`);
    console.log(`  ORIG sessions.length: ${origJson.sessions?.length}`);
    console.log(`  CLONE sessions.length: ${cloneJson.sessions?.length}`);
  }
  
  if (api.includes('scenarios/library')) {
    console.log(`  ORIG total: ${origJson.total}, items: ${origJson.items?.length}`);
    console.log(`  CLONE total: ${cloneJson.total}, items: ${cloneJson.items?.length}`);
    console.log(`  ORIG first item: ${origJson.items?.[0]?.title}`);
    console.log(`  CLONE first item: ${cloneJson.items?.[0]?.title}`);
  }
  
  const match = origResp === cloneResp;
  console.log(`  Exact match: ${match}`);
  if (!match) {
    // Find first difference
    for (let i = 0; i < Math.min(origResp.length, cloneResp.length); i++) {
      if (origResp[i] !== cloneResp[i]) {
        console.log(`  First diff at char ${i}: ORIG="${origResp.slice(Math.max(0,i-20), i+20)}" CLONE="${cloneResp.slice(Math.max(0,i-20), i+20)}"`);
        break;
      }
    }
    console.log(`  ORIG length: ${origResp.length}, CLONE length: ${cloneResp.length}`);
  }
}

await cpCtx.close();
await opCtx.close();
await browser.close();
