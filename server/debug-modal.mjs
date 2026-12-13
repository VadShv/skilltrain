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

await page.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(3000);
await page.$('button:has-text("Начать")').then(b => b?.click());
await page.waitForTimeout(5000);

// Check loading indicators BEFORE clicking View Scenario
const loadingBefore = await page.evaluate(() => {
  return Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]'))
    .filter(l => l.offsetParent !== null)
    .map(l => ({ class: l.className?.slice(0, 80), parent: l.parentElement?.className?.slice(0, 60) }));
});
console.log('Loading BEFORE click:', loadingBefore.length);
loadingBefore.forEach(l => console.log('  ', l));

// Click View Scenario
await page.$('button:has-text("Посмотреть сценарий")').then(b => b?.click());
await page.waitForTimeout(3000);

// Check what changed
const loadingAfter = await page.evaluate(() => {
  return Array.from(document.querySelectorAll('[class*="progress-linear__indeterminate"]'))
    .filter(l => l.offsetParent !== null)
    .map(l => ({ class: l.className?.slice(0, 80), parent: l.parentElement?.className?.slice(0, 60) }));
});
console.log('\nLoading AFTER click:', loadingAfter.length);
loadingAfter.forEach(l => console.log('  ', l));

// Check ALL overlays/dialogs
const overlays = await page.evaluate(() => {
  return Array.from(document.querySelectorAll('[class*="v-overlay"], [role="dialog"], [class*="dialog"]'))
    .map(o => ({ class: o.className?.slice(0, 80), visible: o.offsetParent !== null, text: o.textContent?.trim().slice(0, 100) }))
    .filter(o => o.visible && o.text);
});
console.log('\nOverlays:', overlays.length);
overlays.forEach(o => console.log('  ', o.class, '|', o.text));

// Check for v-dialog
const dialogs = await page.$$('.v-dialog');
console.log('\nv-dialog elements:', dialogs.length);
for (const d of dialogs) {
  const info = await d.evaluate(e => ({
    visible: e.offsetParent !== null,
    text: e.textContent?.trim().slice(0, 200),
    class: e.className?.slice(0, 80),
  }));
  console.log('  ', JSON.stringify(info));
}

await page.screenshot({ path: 'docs/screenshots/debug-modal-final.png', fullPage: true });

await browser.close();
