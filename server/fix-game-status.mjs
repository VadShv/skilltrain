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

const gameId = '01a26436-38cf-7386-9243-904633aff01d';

const detail = await page.evaluate(id => fetch('/api/games/' + id).then(r => r.json()), gameId);
console.log('status:', detail.status, 'startedAt:', detail.startedAt, 'endedAt:', detail.endedAt);
writeFileSync('data/reference/api__games__' + gameId + '.json', JSON.stringify(detail));
writeFileSync('data/reference/games__' + gameId + '.json', JSON.stringify(detail));
console.log('Saved game detail with correct status');

console.log('\n=== Progress page API calls ===');
const apis = [];
page.on('response', r => { if (r.url().includes('/api/')) apis.push(r.url().replace('https://astra.skillstrainer.ru', '') + ' -> ' + r.status()); });
await page.goto('https://astra.skillstrainer.ru/progress', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);
[...new Set(apis)].forEach(a => console.log('  ' + a));

for (const api of apis) {
  if (api.includes('competence-progress')) {
    const url = api.split(' -> ')[0];
    const resp = await page.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, b: t.slice(0, 1000)}))), 'https://astra.skillstrainer.ru' + url);
    console.log('\ncompetence-progress:', resp.s);
    console.log(resp.b?.slice(0, 500));
    if (resp.s === 200 && resp.b?.startsWith('{')) {
      writeFileSync('data/reference/statistics__competence-progress.json', resp.b);
      writeFileSync('data/reference/api__statistics__competence-progress.json', resp.b);
      console.log('Saved!');
    }
    break;
  }
}

await browser.close();
