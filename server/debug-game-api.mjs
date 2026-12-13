import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function getGameId(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  // Get game ID from /api/games/my
  const gamesResp = await page.evaluate(() => 
    fetch('/api/games/my?statuses%5B%5D=waiting_for_start&perPage=4').then(r => r.json())
  );
  const gameId = gamesResp.data[0].id;
  const scenarioId = gamesResp.data[0].scenario.id;
  console.log(`Game ID: ${gameId}`);
  console.log(`Scenario ID: ${scenarioId}`);
  
  // Check /api/games/:id
  const gameDetail = await page.evaluate(id => 
    fetch('/api/games/' + id).then(r => ({ status: r.status, body: r.text() })).catch(e => ({ error: e.message }))
  , gameId);
  console.log(`/api/games/${gameId}:`, gameDetail.status);
  if (gameDetail.body) {
    const b = await gameDetail.body;
    console.log('  Body:', b.slice(0, 300));
  }
  
  // Check scenario endpoint
  const scenarioResp = await page.evaluate(sid => 
    fetch('/api/scenarios/' + sid).then(r => ({ status: r.status, ok: r.ok })).catch(e => ({ error: e.message }))
  , scenarioId);
  console.log(`/api/scenarios/${scenarioId}:`, scenarioResp);
  
  // Check what other game-related endpoints exist
  const endpoints = [
    `/api/games/${gameId}`,
    `/api/games/${gameId}/scenario`,
    `/api/scenarios/${scenarioId}`,
    `/api/scenarios/${scenarioId}/full`,
    `/api/scenarios/${scenarioId}/details`,
    `/api/games/${gameId}/preparation`,
    `/api/games/${gameId}/start`,
  ];
  
  for (const ep of endpoints) {
    const r = await page.evaluate(u => 
      fetch(u).then(r => ({ status: r.status, ct: r.headers.get('content-type') })).catch(e => ({ error: e.message }))
    , ep);
    console.log(`  ${r.status || r.error} ${ep}`);
  }
  
  return { gameId, scenarioId };
}

console.log('=== CLONE ===');
const clone = await getGameId('https://176.108.250.112:3360', 'vserzhantov@astralinux.ru');

console.log('\n=== ORIGINAL ===');
const orig = await getGameId('https://astra.skillstrainer.ru', 'vserzhantov@astralinux.ru');

await browser.close();
