import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Go to sessions
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);

// Get all "Начать" buttons and their associated scenario names
const sessions = await page.$$eval('button', els => {
  return els
    .filter(e => e.offsetParent !== null && e.textContent?.trim() === 'Начать')
    .map(e => {
      // Find the scenario name - look for sibling/parent elements
      const card = e.closest('[class*="card"], [class*="session"], [class*="item"]') || e.parentElement;
      return {
        text: e.textContent?.trim(),
        cardText: card?.textContent?.trim().slice(0, 100),
      };
    });
});

console.log('=== Sessions with Start buttons ===');
console.log('Count:', sessions.length);
sessions.forEach((s, i) => console.log(`  ${i}: ${s.cardText}`));

// Click each Start button and check which scenario loads
const startBtns = await page.$$('button:has-text("Начать")');
console.log(`\nFound ${startBtns.length} Start buttons`);

for (let i = 0; i < startBtns.length; i++) {
  await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  
  const btns = await page.$$('button:has-text("Начать")');
  if (i >= btns.length) break;
  
  // Get the scenario name before clicking
  const scenarioName = await btns[i].evaluate(e => {
    const card = e.closest('[class*="card"], [class*="session"], [class*="item"]') || e.parentElement;
    return card?.textContent?.trim().slice(0, 60) || 'unknown';
  });
  
  await btns[i].click();
  await page.waitForTimeout(8000);
  
  const gameId = page.url().split('/').pop();
  const screen = await page.evaluate(id => 
    fetch('/api/voice-agent/session-screen/' + id).then(r => r.json()).catch(() => null)
  , gameId);
  
  console.log(`\n=== Button ${i} ===`);
  console.log(`  Card: ${scenarioName}`);
  console.log(`  Game URL: ${page.url().replace(BASE, '')}`);
  console.log(`  session-screen title: ${screen?.title || 'N/A'}`);
  console.log(`  session-screen competence: ${screen?.competence || 'N/A'}`);
  console.log(`  interlocutor: ${screen?.interlocutor?.name || 'N/A'}`);
}

await browser.close();
