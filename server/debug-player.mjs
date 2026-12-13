import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  
  // Login as PLAYER
  console.log('=== PLAYER LOGIN ===');
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  console.log('URL:', page.url());
  
  // Check player dashboard
  const playerDash = await page.evaluate(() => {
    const main = document.querySelector('main');
    const buttons = Array.from(document.querySelectorAll('button, a[href]'))
      .filter(b => b.offsetParent !== null && b.textContent?.trim())
      .map(b => ({ tag: b.tagName, text: b.textContent?.trim().slice(0, 50), href: b.getAttribute('href') }))
      .filter(b => b.text && !b.text.includes('Приложение') && !b.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека)/));
    return {
      mainText: main?.textContent?.trim().slice(0, 500),
      mainVisible: main?.offsetParent !== null,
      buttons: buttons.slice(0, 15),
    };
  });
  console.log('Player dashboard text:', playerDash.mainText);
  console.log('Player buttons:', JSON.stringify(playerDash.buttons, null, 2));
  
  await page.screenshot({ path: 'docs/screenshots/debug-player-home.png', fullPage: true });
  
  // Check player sessions page
  console.log('\n=== PLAYER SESSIONS ===');
  await page.goto(`${BASE}/games/list`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  
  const playerSessions = await page.evaluate(() => {
    const main = document.querySelector('main');
    const buttons = Array.from(document.querySelectorAll('button, a[href]'))
      .filter(b => b.offsetParent !== null && b.textContent?.trim())
      .map(b => ({ tag: b.tagName, text: b.textContent?.trim().slice(0, 50), href: b.getAttribute('href') }))
      .filter(b => b.text && !b.text.includes('Приложение') && !b.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека)/));
    // Check for session rows with action buttons
    const rows = Array.from(document.querySelectorAll('tr, [class*="row"], [class*="item"]'))
      .filter(r => r.offsetParent !== null && r.textContent?.trim())
      .map(r => r.textContent?.trim().slice(0, 100))
      .filter(t => t.length > 10);
    return {
      mainText: main?.textContent?.trim().slice(0, 500),
      buttons: buttons.slice(0, 15),
      rows: rows.slice(0, 10),
    };
  });
  console.log('Sessions text:', playerSessions.mainText);
  console.log('Session rows:', JSON.stringify(playerSessions.rows, null, 2));
  console.log('Buttons:', JSON.stringify(playerSessions.buttons, null, 2));
  
  // Try to click "Start" or "Play" button on a session
  console.log('\n=== TRYING TO START A GAME ===');
  const startBtn = await page.$('button:has-text("Начать"), button:has-text("Старт"), button:has-text("Запустить"), a:has-text("Начать"), a:has-text("Старт"), a:has-text("Играть")');
  if (startBtn) {
    console.log('Found start button, clicking...');
    await startBtn.click();
    await page.waitForTimeout(5000);
    console.log('URL after click:', page.url());
    const gameContent = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300));
    console.log('Game content:', gameContent);
    await page.screenshot({ path: 'docs/screenshots/debug-game-started.png', fullPage: true });
  } else {
    console.log('No start button found. Looking for action buttons...');
    const actionBtns = await page.$$eval('button', els => 
      els.filter(e => e.offsetParent !== null && e.textContent?.trim())
        .map(e => e.textContent?.trim().slice(0, 30))
    );
    console.log('All buttons:', actionBtns);
  }
  
  // Check if there's a direct game session URL
  console.log('\n=== TRYING DIRECT GAME URL ===');
  await page.goto(`${BASE}/games/1`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  const game1Content = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300));
  console.log('/games/1 content:', game1Content);
  
  await page.goto(`${BASE}/games/list/1`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  const gameList1Content = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 300));
  console.log('/games/list/1 content:', gameList1Content);
  
  await browser.close();
}

main().catch(console.error);
