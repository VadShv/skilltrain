import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 }, permissions: ['microphone', 'camera'] });
  
  // Login as player
  const page = await context.newPage();
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(4000);
  console.log('✅ Player logged in');
  
  // Navigate to games
  await page.goto(`${BASE}/games`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${SHOT_DIR}/s10-player-games-list.png` });
  console.log('✅ Games list');
  
  // Try to click on a game to start training
  try {
    // Look for game cards/links
    const gameLinks = await page.$$eval('a[href*="/games/"]', els => els.map(e => e.getAttribute('href')));
    console.log('Game links found:', gameLinks.slice(0, 5));
    
    // Navigate to game play page
    await page.goto(`${BASE}/games/1`, { waitUntil: 'networkidle', timeout: 10000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${SHOT_DIR}/s10-game-detail.png` });
    console.log('✅ Game detail');
    
    // Try play button
    const playBtn = await page.$('button:has-text("Играть"), button:has-text("Начать"), a:has-text("Играть"), a:has-text("Начать"), [class*="play"]');
    if (playBtn) {
      await playBtn.click().catch(() => {});
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `${SHOT_DIR}/s10-game-play.png` });
      console.log('✅ Game play screen');
    }
    
    // Try direct play URL
    await page.goto(`${BASE}/games/1/play`, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${SHOT_DIR}/s10-game-play-direct.png` });
    console.log('✅ Game play direct');
  } catch (e) {
    console.log('⚠️ Game navigation:', e.message.slice(0, 60));
  }
  
  // Capture account settings
  await page.goto(`${BASE}/account-settings`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${SHOT_DIR}/s10-account-settings.png` });
  console.log('✅ Account settings');
  
  await browser.close();
  console.log('Done');
}

main().catch(console.error);
