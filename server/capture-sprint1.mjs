import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

const pages = [
  { name: 's5-register', path: '/register' },
  { name: 's5-forgot-password', path: '/forgot-password' },
  { name: 's5-password-reset', path: '/password-reset/test-token' },
  { name: 's5-verify-email', path: '/verify-email' },
  { name: 's5-verify-done', path: '/verify-done' },
  { name: 's5-two-factor-challenge', path: '/two-factor-challenge' },
  { name: 's5-not-authorized', path: '/not-authorized' },
  { name: 's5-front-landing', path: '/front-pages/landing-page' },
  { name: 's5-front-pricing', path: '/front-pages/pricing' },
  { name: 's5-front-checkout', path: '/front-pages/checkout' },
  { name: 's5-front-payment', path: '/front-pages/payment' },
  { name: 's5-front-help-center', path: '/front-pages/help-center' },
  { name: 's5-front-coming-soon', path: '/front-pages/coming-soon' },
  { name: 's5-front-under-maintenance', path: '/front-pages/under-maintenance' },
  { name: 's5-external-launch', path: '/x' },
  { name: 's5-error-404', path: '/nonexistent-page-404' },
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  let captured = 0;
  for (const p of pages) {
    const page = await context.newPage();
    try {
      const resp = await page.goto(`${BASE}${p.path}`, { waitUntil: 'networkidle', timeout: 10000 });
      await page.waitForTimeout(1500);
      const status = resp?.status() ?? 0;
      await page.screenshot({ path: `${SHOT_DIR}/${p.name}.png`, fullPage: false });
      console.log(`✅ ${p.name} → ${status}`);
      captured++;
    } catch (e) {
      console.log(`⚠️ ${p.name} → ${e.message.slice(0, 60)}`);
      try { await page.screenshot({ path: `${SHOT_DIR}/${p.name}.png` }); captured++; } catch {}
    }
    await page.close();
  }
  
  await browser.close();
  console.log(`\nЗахвачено: ${captured}/${pages.length}`);
}

main().catch(console.error);
