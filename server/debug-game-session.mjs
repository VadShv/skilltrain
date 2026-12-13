import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const apiCalls = [];
const wsEvents = [];
page.on('response', r => { if (r.url().includes('/api/')) apiCalls.push(`${r.status()} ${r.url().replace(BASE, '').split('?')[0]}`); });
page.on('console', m => { 
  const t = m.text();
  if (t.includes('Connection') || t.includes('WebSocket') || t.includes('reconnect') || t.includes('error') || t.includes('STT') || t.includes('[voice'))
    wsEvents.push(`[${m.type()}] ${t.slice(0, 200)}`);
});

await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Go to game session
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(10000);

console.log('URL:', page.url());
console.log('\n=== API calls ===');
apiCalls.forEach(c => console.log('  ' + c));
console.log('\n=== WS/Connection events ===');
wsEvents.forEach(e => console.log('  ' + e));

// Check what the page shows
const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
console.log('\n=== Page content ===');
console.log(text);

// Check for Connection lost text
const hasConnLost = await page.evaluate(() => document.body.textContent?.includes('Connection lost') || document.body.textContent?.includes('reconnect'));
console.log('\nHas "Connection lost":', hasConnLost);

// Check buttons
const btns = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 40))
);
console.log('Buttons:', btns);

await page.screenshot({ path: 'docs/screenshots/debug-game-session-full.png', fullPage: true });

await browser.close();
