import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function getPrep(base, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  const games = await page.evaluate(() => fetch('/api/games/my?statuses%5B%5D=waiting_for_start').then(r => r.json()));
  const gameId = games.data[0].id;
  
  const prep = await page.evaluate(id => fetch('/api/games/' + id + '/preparation').then(r => r.json()), gameId);
  console.log(`\n=== ${label} preparation ===`);
  console.log('Keys:', Object.keys(prep));
  console.log('gameId:', prep.gameId);
  console.log('preparationNotes:', prep.preparationNotes);
  console.log('description type:', typeof prep.description);
  if (prep.description) {
    console.log('description keys:', Object.keys(prep.description));
    console.log('description type field:', prep.description.type);
    console.log('content length:', prep.description.content?.length);
    if (prep.description.content?.[0]) {
      console.log('content[0] keys:', Object.keys(prep.description.content[0]));
      console.log('content[0] type:', prep.description.content[0].type);
      if (prep.description.content[0].content?.[0]) {
        console.log('content[0].content[0] keys:', Object.keys(prep.description.content[0].content[0]));
        console.log('content[0].content[0] type:', prep.description.content[0].content[0].type);
        if (prep.description.content[0].content[0].text) {
          console.log('text length:', prep.description.content[0].content[0].text.length);
          console.log('text preview:', prep.description.content[0].content[0].text.slice(0, 100));
        }
      }
    }
  }
  // Check for other fields
  for (const k of Object.keys(prep)) {
    if (k !== 'description' && k !== 'gameId' && k !== 'preparationNotes') {
      console.log(`${k}:`, JSON.stringify(prep[k])?.slice(0, 100));
    }
  }
}

await getPrep('https://176.108.250.112:3360', 'CLONE');
await getPrep('https://astra.skillstrainer.ru', 'ORIGINAL');

await browser.close();
