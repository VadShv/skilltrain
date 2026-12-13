import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

const ep = '/api/games/my?statuses%5B%5D=time_scheduling&statuses%5B%5D=waiting_for_start&statuses%5B%5D=in_progress&statuses%5B%5D=protocol_approval&sort=next&perPage=4&excludeProgramSteps=1';
const resp = JSON.parse(await page.evaluate(u => fetch(u).then(r => r.text()), ep));

console.log('Total games:', resp.data.length);
for (let i = 0; i < resp.data.length; i++) {
  const g = resp.data[i];
  console.log(`\nGame ${i}: ${g.scenario?.title} (status: ${g.status})`);
  console.log('  scenario:', JSON.stringify(g.scenario).slice(0, 100));
  console.log('  opponent:', JSON.stringify(g.opponent));
  console.log('  checklist:', JSON.stringify(g.checklist));
  console.log('  previousAttempt:', JSON.stringify(g.previousAttempt));
  console.log('  programStep:', JSON.stringify(g.programStep));
}

// Also check ALL API calls for non-array responses where arrays expected
console.log('\n=== Checking all API responses for null/undefined arrays ===');
const allApis = [
  '/api/games/my/summary',
  '/api/programs/my',
  '/api/quizzes/my',
  '/api/statistics/played-competencies',
  '/api/scenarios/library?excludeUpcoming=1&limit=50',
  '/api/tours/championship',
  '/api/notifications/',
  '/api/account/',
  '/api/maintenance/status',
  '/api/organizations/get-meta',
];

for (const api of allApis) {
  const r = await page.evaluate(u => fetch(u).then(r => r.text()).catch(e => 'ERR'), api);
  // Check if response has null where array expected
  try {
    const j = JSON.parse(r);
    for (const [k, v] of Object.entries(j)) {
      if (v === null) console.log(`  ${api} .${k} = null`);
    }
  } catch(e) {}
}

await browser.close();
