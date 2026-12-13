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

// Get FULL response without truncation
const resp = await page.evaluate(() =>
  fetch('/api/statistics/competence-progress?competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m')
    .then(r => r.text())
);
console.log('Response length:', resp.length);
console.log('First 200:', resp.slice(0, 200));

// Save full response
writeFileSync('data/reference/statistics__competence-progress.json', resp);
writeFileSync('data/reference/api__statistics__competence-progress.json', resp);

// Verify
const json = JSON.parse(resp);
console.log('\nParsed OK!');
console.log('competence:', json.competence?.title);
console.log('sessions:', json.sessionsAllTime);
console.log('reports:', json.reportsAvailable);
console.log('sessions array:', json.sessions?.length);

await browser.close();
