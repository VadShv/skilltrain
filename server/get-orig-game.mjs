import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(3000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

const gamesResp = await page.evaluate(() => fetch('/api/games/my?statuses%5B%5D=waiting_for_start&perPage=4').then(r => r.json()));
const gameId = gamesResp.data[0].id;

// Get full game detail
const gameDetail = await page.evaluate(id => fetch('/api/games/' + id).then(r => r.json()), gameId);
console.log('=== /api/games/:id ===');
console.log(JSON.stringify(gameDetail, null, 2).slice(0, 2000));

// Get preparation
const prep = await page.evaluate(id => fetch('/api/games/' + id + '/preparation').then(r => r.json()).catch(e => ({ error: e.message })), gameId);
console.log('\n=== /api/games/:id/preparation ===');
console.log(JSON.stringify(prep, null, 2).slice(0, 2000));

// Get scenario full
const scenarioId = gamesResp.data[0].scenario.id;
const scenario = await page.evaluate(sid => fetch('/api/scenarios/' + sid).then(r => r.json()), scenarioId);
console.log('\n=== /api/scenarios/:id ===');
console.log(JSON.stringify(scenario, null, 2).slice(0, 2000));

await browser.close();
