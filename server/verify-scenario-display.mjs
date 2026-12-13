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

// Go to game session
await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(8000);

console.log('URL:', page.url());

// Check session-screen API
const gameId = page.url().split('/').pop();
const screen = await page.evaluate(id => fetch('/api/voice-agent/session-screen/' + id).then(r => r.json()), gameId);
console.log('session-screen title:', screen.title);
console.log('session-screen competence:', screen.competence);
console.log('session-screen interlocutor:', JSON.stringify(screen.interlocutor));
console.log('session-screen description length:', JSON.stringify(screen.description).length);

// Check ai-profile
const ai = await page.evaluate(id => fetch('/api/voice-agent/ai-profile-settings/' + id).then(r => r.json()), gameId);
console.log('ai-profile:', JSON.stringify(ai).slice(0, 200));

// Check page content
const text = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
console.log('\nPage content:', text);

// Check for scenario button and click it
const scenarioBtn = await page.$('button:has-text("Посмотреть сценарий")');
if (scenarioBtn) {
  await scenarioBtn.click();
  await page.waitForTimeout(5000);
  
  // Check modal content
  const modal = await page.evaluate(() => {
    const overlay = document.querySelector('.v-overlay__content');
    if (!overlay || overlay.offsetParent === null) return null;
    return {
      text: overlay.textContent?.trim().slice(0, 300),
      hasImage: !!overlay.querySelector('img'),
      hasLoading: !!overlay.querySelector('[class*="indeterminate"]'),
    };
  });
  console.log('\nScenario modal:', JSON.stringify(modal, null, 2));
  
  await page.screenshot({ path: 'docs/screenshots/verify-scenario-display.png', fullPage: true });
}

await browser.close();
