import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
mkdirSync('docs/screenshots/compare', { recursive: true });

const pages = [
  'login', 'register', 'forgot-password', '/',
  '/games', '/games/my', '/quizzes', '/analytics', '/progress',
  '/users', '/organization', '/account-settings', '/administration',
  '/faq', '/games/scenarios', '/games/competencies', '/games/library',
  '/games/tours', '/games/championship', '/games/knowledge-base',
  '/reports/ranking', '/users/list', '/users/departments',
  '/timeline/v2', '/recruiting', '/programs', '/subscription',
];

async function capture(browser, baseUrl, label, ignoreTLS) {
  const ctx = await browser.newContext(
    ignoreTLS ? { ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } } : { viewport: { width: 1440, height: 900 } }
  );
  // Login
  const lp = await ctx.newPage();
  await lp.goto(`${baseUrl}/login`, { waitUntil: 'networkidle', timeout: 12000 });
  await lp.waitForTimeout(2000);
  await lp.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await lp.fill('input[type="password"]', 'Germany2026!');
  await lp.click('button[type="submit"]');
  await lp.waitForTimeout(3000);
  await lp.close();
  
  const results = {};
  for (const p of pages) {
    const name = p === '/' ? 'dashboard' : p.replace(/^\//, '').replace(/\//g, '-');
    const page = await ctx.newPage();
    try {
      const resp = await page.goto(`${baseUrl}${p}`, { waitUntil: 'domcontentloaded', timeout: 8000 });
      await page.waitForTimeout(1000);
      results[name] = resp?.status() ?? 0;
      await page.screenshot({ path: `docs/screenshots/compare/${label}-${name}.png` });
    } catch { results[name] = 0; }
    await page.close();
  }
  await ctx.close();
  return results;
}

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  
  console.log('Capturing original...');
  const orig = await capture(browser, ORIG, 'orig', false);
  console.log('Capturing clone...');
  const clone = await capture(browser, CLONE, 'clone', true);
  
  await browser.close();
  
  console.log('\n=== COMPARISON ===');
  let match = 0;
  for (const name of Object.keys(orig)) {
    const o = orig[name], c = clone[name] ?? 0;
    const m = (o === 200) === (c === 200);
    if (m) match++;
    console.log(`${name.padEnd(25)} orig=${String(o).padEnd(5)} clone=${String(c).padEnd(5)} ${m ? '✅' : '❌'}`);
  }
  console.log(`\n${match}/${Object.keys(orig).length} match`);
}

main().catch(console.error);
