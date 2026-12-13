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
const gameId = games.data[0].id;
console.log('Game ID:', gameId);

// Get session-screen
const screen = await page.evaluate(id => fetch('/api/voice-agent/session-screen/' + id).then(r => r.json()), gameId);
console.log('\n=== session-screen keys ===');
console.log(Object.keys(screen));
console.log('\n=== session-screen ===');
console.log(JSON.stringify(screen, null, 2).slice(0, 3000));

// Get ai-profile-settings
const aiProfile = await page.evaluate(id => fetch('/api/voice-agent/ai-profile-settings/' + id).then(r => r.json()), gameId);
console.log('\n=== ai-profile-settings ===');
console.log(JSON.stringify(aiProfile, null, 2).slice(0, 2000));

// Save for reference
writeFileSync(`data/reference/voice-agent__session-screen__${gameId}.json`, JSON.stringify(screen));
writeFileSync(`data/reference/voice-agent__ai-profile-settings__${gameId}.json`, JSON.stringify(aiProfile));

// Also check what WS endpoint the game connects to
console.log('\n=== Checking game session page WS ===');
await page.goto('https://astra.skillstrainer.ru/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(8000);

// Check for WS connections
const wsUrls = [];
page.on('console', m => { if (m.text().includes('ws://') || m.text().includes('wss://') || m.text().includes('WebSocket') || m.text().includes('ai-agent')) wsUrls.push(m.text().slice(0, 200)); });

// Click "Начать сессию" if available
const startBtn = await page.$('button:has-text("Начать сессию")');
if (startBtn) {
  console.log('Clicking "Начать сессию"...');
  await startBtn.click();
  await page.waitForTimeout(5000);
  console.log('WS events:', wsUrls);
}

await browser.close();
