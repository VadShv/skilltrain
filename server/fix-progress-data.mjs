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

// Fetch FULL competence-progress response
const resp = await page.evaluate(() =>
  fetch('/api/statistics/competence-progress?competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m')
    .then(r => r.text())
);
const json = JSON.parse(resp);
console.log('Keys:', Object.keys(json));
console.log('competence:', json.competence?.title);
console.log('sessionsAllTime:', json.sessionsAllTime);
console.log('reportsAvailable:', json.reportsAvailable);
console.log('sessions.length:', json.sessions?.length);
console.log('skills?.length:', json.skills?.length);
console.log('gap:', json.gap);
console.log('Size:', resp.length);

writeFileSync('data/reference/statistics__competence-progress.json', resp);
writeFileSync('data/reference/api__statistics__competence-progress.json', resp);
console.log('Saved!');

// Also fetch scenarios/library with competenceId filter
const libFiltered = await page.evaluate(() =>
  fetch('/api/scenarios/library?excludeUpcoming=1&competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b')
    .then(r => r.text())
);
const libJson = JSON.parse(libFiltered);
console.log('\nLibrary filtered: total=' + libJson.total + ' items=' + libJson.items?.length);

// And without competenceId
const libAll = await page.evaluate(() =>
  fetch('/api/scenarios/library?excludeUpcoming=1')
    .then(r => r.text())
);
const libAllJson = JSON.parse(libAll);
console.log('Library all: total=' + libAllJson.total + ' items=' + libAllJson.items?.length);

// Save both versions
writeFileSync('data/reference/scenarios__library.json', libAll);
writeFileSync('data/reference/api__scenarios__library.json', libAll);
console.log('Saved library (all):', libAll.length, 'bytes');

// Save filtered version with a special name that includes the competenceId
// serveReference strips query params, so we need to handle this in the route handler
writeFileSync('data/reference/scenarios__library__filtered.json', libFiltered);
console.log('Saved library (filtered):', libFiltered.length, 'bytes');

await browser.close();
