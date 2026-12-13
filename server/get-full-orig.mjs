import { chromium } from 'playwright';
import { writeFileSync, existsSync } from 'fs';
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

// Get ALL endpoints for the game session
const endpoints = [
  `/api/voice-agent/session-screen/${gameId}`,
  `/api/voice-agent/ai-profile-settings/${gameId}`,
  `/api/voice-agent/game-session/${gameId}`,
  `/api/voice-agent/game-state/${gameId}`,
  `/api/voice-agent/game-history/${gameId}`,
  `/api/games/${gameId}`,
  `/api/games/${gameId}/preparation`,
  `/api/scenarios/${games.data[0].scenario.id}`,
  `/api/evaluations/${gameId}/get-requests`,
];

for (const ep of endpoints) {
  try {
    const data = await page.evaluate(u => fetch(u).then(r => r.json()), ep);
    const fname = `data/reference/${ep.replace(/^\//, '').replace(/\//g, '__')}.json`;
    writeFileSync(fname, JSON.stringify(data));
    console.log(`Saved: ${fname} (${Object.keys(data).join(', ')})`);
  } catch(e) {
    console.log(`Error: ${ep} - ${e.message}`);
  }
}

// Also get staff games
const staffGames = await page.evaluate(() => fetch('/api/games/staff').then(r => r.json()).catch(() => null));
if (staffGames?.data) {
  for (const game of staffGames.data) {
    const gid = game.id;
    for (const ep of [`/api/voice-agent/session-screen/${gid}`, `/api/voice-agent/ai-profile-settings/${gid}`]) {
      const fname = `data/reference/${ep.replace(/^\//, '').replace(/\//g, '__')}.json`;
      if (existsSync(fname)) continue;
      try {
        const data = await page.evaluate(u => fetch(u).then(r => r.json()), ep);
        writeFileSync(fname, JSON.stringify(data));
        console.log(`Saved staff: ${fname}`);
      } catch(e) {}
    }
  }
}

await browser.close();
