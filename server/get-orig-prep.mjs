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

const games = await page.evaluate(() => fetch('/api/games/my?statuses%5B%5D=waiting_for_start').then(r => r.json()));
for (const game of games.data) {
  const gameId = game.id;
  const prep = await page.evaluate(id => fetch('/api/games/' + id + '/preparation').then(r => r.json()), gameId);
  // Save full preparation response
  const fname = `data/reference/games__${gameId}__preparation.json`;
  writeFileSync(fname, JSON.stringify(prep));
  console.log(`Saved ${fname} (${Object.keys(prep).join(', ')})`);
  
  // Also get full game detail
  const detail = await page.evaluate(id => fetch('/api/games/' + id).then(r => r.json()), gameId);
  const dname = `data/reference/games__${gameId}.json`;
  writeFileSync(dname, JSON.stringify(detail));
  console.log(`Saved ${dname} (${Object.keys(detail).join(', ')})`);
}

// Also get staff games
const staffGames = await page.evaluate(() => fetch('/api/games/staff').then(r => r.json()).catch(() => null));
if (staffGames?.data) {
  for (const game of staffGames.data) {
    const gameId = game.id;
    const prep = await page.evaluate(id => fetch('/api/games/' + id + '/preparation').then(r => r.json()).catch(e => null), gameId);
    if (prep) {
      const fname = `data/reference/games__${gameId}__preparation.json`;
      writeFileSync(fname, JSON.stringify(prep));
      console.log(`Saved staff ${fname}`);
    }
    const detail = await page.evaluate(id => fetch('/api/games/' + id).then(r => r.json()).catch(e => null), gameId);
    if (detail) {
      const dname = `data/reference/games__${gameId}.json`;
      writeFileSync(dname, JSON.stringify(detail));
      console.log(`Saved staff ${dname}`);
    }
  }
}

await browser.close();
