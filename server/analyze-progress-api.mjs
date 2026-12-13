import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(3000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

// Get all progress-related API responses
const endpoints = [
  '/api/statistics/played-competencies',
  '/api/statistics/competence-progress?competence=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m&author=ai',
  '/api/statistics/reports',
  '/api/statistics/get-player-summary',
  '/api/games/my/history',
];

for (const ep of endpoints) {
  try {
    const data = await page.evaluate(u => fetch(u).then(r => r.text()).catch(e => 'ERR: ' + e.message), ep);
    console.log(`\n=== ${ep.split('?')[0]} ===`);
    const parsed = JSON.parse(data);
    console.log(JSON.stringify(parsed, null, 2).slice(0, 2000));
    
    // Save for reference
    const fname = `data/reference/${ep.replace(/^\//, '').replace(/\?.*$/, '').replace(/\//g, '__')}.json`;
    writeFileSync(fname, JSON.stringify(parsed));
    console.log(`Saved: ${fname}`);
  } catch(e) {
    console.log(`\n=== ${ep} === ERROR: ${e.message}`);
  }
}

// Also check the report structure - click "Собрать отчёт"
console.log('\n=== Checking report structure ===');
await page.goto('https://astra.skillstrainer.ru/progress?competence=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m&author=ai', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

// Click on a session to see the game result/report
const gameLink = await page.$('a[href*="/games/detail/"]');
if (gameLink) {
  const href = await gameLink.getAttribute('href');
  console.log('Game detail link:', href);
  
  // Navigate to game detail
  await page.goto('https://astra.skillstrainer.ru' + href, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  console.log('Game detail URL:', page.url());
  
  const detailText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
  console.log('Game detail content:', detailText);
  
  // Get API calls for game detail
  // Check for report/protocol endpoints
  const gameId = href.split('/').pop();
  const reportEndpoints = [
    `/api/games/${gameId}`,
    `/api/game-results/${gameId}/participant-protocol`,
    `/api/evaluations/${gameId}`,
    `/api/evaluations/${gameId}/get-requests`,
    `/api/games/${gameId}/result`,
    `/api/games/${gameId}/report`,
    `/api/games/${gameId}/protocol`,
  ];
  
  for (const ep of reportEndpoints) {
    const r = await page.evaluate(u => fetch(u).then(r => ({ status: r.status, body: r.text().then(t => t.slice(0, 200)) })).catch(e => ({ status: 0, error: e.message })), ep);
    const body = r.body ? (typeof r.body === 'string' ? r.body : await r.body) : '';
    console.log(`  ${r.status} ${ep} ${body.slice(0, 100)}`);
  }
  
  await page.screenshot({ path: 'docs/screenshots/analyze-game-detail-orig.png', fullPage: true });
}

await browser.close();
