import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
const ORIG = 'https://astra.skillstrainer.ru';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto(ORIG + '/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

// Get all dashboard API responses
const apis = [];
page.on('response', async r => {
  if (r.url().includes('/api/')) {
    const url = r.url().replace(ORIG, '');
    const text = await r.text().catch(() => '');
    apis.push({ url, status: r.status(), body: text });
  }
});
await page.goto(ORIG + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

// Save key API responses
for (const api of apis) {
  const path = api.url.split('?')[0];
  if (path === '/api/games/my/summary' || path === '/api/statistics/competence-progress' || path === '/api/scenarios/library' || path === '/api/games/my' || path === '/api/statistics/played-competencies') {
    const fname = 'data/reference/' + path.replace(/^\//, '').replace(/\//g, '__') + '.json';
    writeFileSync(fname, api.body);
    console.log(`Saved ${fname} (${api.body.length} bytes)`);
    console.log(`  ${api.body.slice(0, 200)}`);
    console.log();
  }
}

// Also get the notifications
const notif = await page.evaluate(() => fetch('/api/notifications/?perPage=100').then(r => r.json()));
writeFileSync('data/reference/notifications.json', JSON.stringify(notif));
console.log('Notifications:', JSON.stringify(notif).slice(0, 300));

await browser.close();
