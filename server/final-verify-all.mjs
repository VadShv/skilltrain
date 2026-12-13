import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const events = [];
page.on('console', m => { 
  const t = m.text();
  if (t.includes('Connection') || t.includes('error') || t.includes('livekit') || t.includes('LiveKit') || t.includes('voice') || t.includes('STT'))
    events.push(`[${m.type()}] ${t.slice(0, 200)}`);
});
page.on('pageerror', e => events.push(`[ERROR] ${e.message.slice(0, 200)}`));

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
await page.waitForTimeout(10000);

console.log('URL:', page.url());
console.log('Events:', events.length);
events.forEach(e => console.log('  ' + e));

// Check page content
const text = await page.evaluate(() => {
  const all = document.body.textContent || '';
  return {
    hasScenario: all.includes('Сбой при ночной') || all.includes('Домик на лето'),
    hasEgor: all.includes('Егор'),
    hasPreparation: all.includes('Подготовка') || all.includes('preparation'),
    hasConnectionLost: all.includes('Connection lost') || all.includes('reconnect'),
    mainText: document.querySelector('main')?.textContent?.trim().slice(0, 300) || '',
  };
});
console.log('\nContent check:');
console.log('  Has scenario:', text.hasScenario);
console.log('  Has Егор:', text.hasEgor);
console.log('  Has preparation:', text.hasPreparation);
console.log('  Has Connection lost:', text.hasConnectionLost);
console.log('  Main text:', text.mainText);

// Check buttons
const btns = await page.$$eval('button', els => 
  els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 40))
);
console.log('\nButtons:', btns);

// Check loading
const loading = await page.evaluate(() => 
  Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]')).filter(l => l.offsetParent !== null).length
);
console.log('Loading indicators:', loading);

await page.screenshot({ path: 'docs/screenshots/final-game-session.png', fullPage: true });

await browser.close();
