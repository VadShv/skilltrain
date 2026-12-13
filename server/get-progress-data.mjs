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

const cp = await page.evaluate(() =>
  fetch('/api/statistics/competence-progress?competence=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m&author=ai')
    .then(r => r.text()).catch(e => 'ERR: ' + e.message)
);
console.log('=== competence-progress ===');
console.log(cp.slice(0, 3000));
writeFileSync('data/reference/api__statistics__competence-progress.json', cp);

const gameId = '01a26436-38cf-7386-9243-904633aff01d';
const endpoints = [
  `/api/game-results/${gameId}/participant-protocol`,
  `/api/games/${gameId}`,
  `/api/evaluations/${gameId}`,
  `/api/evaluations/${gameId}/get-requests`,
];

for (const ep of endpoints) {
  const r = await page.evaluate(u =>
    fetch(u).then(r => r.text().then(t => ({ s: r.status, b: t.slice(0, 500) }))).catch(e => ({ s: 0, b: e.message }))
  , ep);
  console.log(`\n=== ${ep} (${r.s}) ===`);
  console.log(r.b);
  if (r.s === 200) {
    const fname = `data/reference/${ep.replace(/^\//, '').replace(/\?.*$/, '').replace(/\//g, '__')}.json`;
    try { writeFileSync(fname, r.b); } catch(e) {}
  }
}

console.log('\n=== Game detail page API calls ===');
const detailApis = [];
page.on('response', r => { if (r.url().includes('/api/')) detailApis.push(r.url().replace('https://astra.skillstrainer.ru', '').split('?')[0] + ' -> ' + r.status()); });
await page.goto(`https://astra.skillstrainer.ru/games/detail/${gameId}`, { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
detailApis.forEach(a => console.log('  ' + a));

const resultText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 1000) || '');
console.log('\nGame detail text:', resultText);

await page.screenshot({ path: 'docs/screenshots/analyze-game-detail.png', fullPage: true });
await browser.close();
