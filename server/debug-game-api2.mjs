import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function check(base, email, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  const gamesResp = await page.evaluate(() => 
    fetch('/api/games/my?statuses%5B%5D=waiting_for_start&perPage=4').then(r => r.json())
  );
  const gameId = gamesResp.data[0].id;
  const scenarioId = gamesResp.data[0].scenario.id;
  console.log(`\n=== ${label} ===`);
  console.log(`Game: ${gameId}, Scenario: ${scenarioId}`);
  
  const endpoints = [
    `/api/games/${gameId}`,
    `/api/scenarios/${scenarioId}`,
    `/api/scenarios/${scenarioId}/full`,
    `/api/scenarios/${scenarioId}/details`,
    `/api/scenarios/${scenarioId}/edit`,
    `/api/games/${gameId}/scenario`,
    `/api/games/${gameId}/preparation`,
  ];
  
  for (const ep of endpoints) {
    const r = await page.evaluate(u => 
      fetch(u).then(r => r.text().then(t => ({ status: r.status, body: t.slice(0, 150) }))).catch(e => ({ status: 0, body: e.message }))
    , ep);
    console.log(`  ${r.status} ${ep}`);
    if (r.status === 200) console.log(`    Body: ${r.body}`);
  }
}

await check('https://176.108.250.112:3360', 'vserzhantov@astralinux.ru', 'CLONE');
await check('https://astra.skillstrainer.ru', 'vserzhantov@astralinux.ru', 'ORIGINAL');

await browser.close();
