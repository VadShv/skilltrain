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

const games = await page.evaluate(() => fetch('/api/games/my?statuses%5B%5D=waiting_for_start').then(r => r.json()));
const gameId = games.data[0].id;
console.log('Game ID:', gameId);

// Try to get agent-session
const result = await page.evaluate(id => 
  fetch('/api/voice-agent/agent-session/' + id, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({}) })
    .then(r => r.text().then(t => ({ status: r.status, body: t.slice(0, 500) })))
    .catch(e => ({ error: e.message }))
, gameId);
console.log('agent-session:', result);

await browser.close();
