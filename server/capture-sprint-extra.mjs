import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

const extra = [
  // Account settings tabs
  { name: 's8-account-security', path: '/account-settings/security' },
  { name: 's8-account-notifications', path: '/account-settings/notifications' },
  { name: 's8-account-billing', path: '/account-settings/billing' },
  { name: 's8-account-statistics', path: '/account-settings/statistics' },
  { name: 's8-account-connections', path: '/account-settings/connections' },
  // Organization
  { name: 's8-organization-settings', path: '/organization/settings' },
  { name: 's8-organization-subscriptions', path: '/organization/subscriptions' },
  // Recruiting
  { name: 's8-recruiting', path: '/recruiting' },
  // Subscription
  { name: 's8-subscription', path: '/subscription' },
  // Pages
  { name: 's8-pages-user-profile', path: '/pages/user-profile' },
  // Wizard
  { name: 's8-wizard-examples', path: '/wizard-examples' },
  // Front pages
  { name: 's8-front-help-article', path: '/front-pages/help-center/test-article' },
  // Dashboards
  { name: 's8-dashboards-analytics', path: '/dashboards/analytics' },
  // Scenarios detail
  { name: 's8-scenario-detail', path: '/games/scenarios/1' },
  // Games session
  { name: 's8-games-session', path: '/games/session/1' },
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  // Login as manager
  const loginPage = await context.newPage();
  await loginPage.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await loginPage.waitForTimeout(2000);
  try {
    await loginPage.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
    await loginPage.fill('input[type="password"]', 'Germany2026!');
    await loginPage.click('button[type="submit"]');
    await loginPage.waitForTimeout(3000);
    console.log('✅ Logged in as manager');
  } catch (e) { console.log('⚠️ Login:', e.message.slice(0, 60)); }
  await loginPage.close();
  
  let captured = 0;
  for (const p of extra) {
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
  
  // Also capture player-specific screens
  const playerExtra = [
    { name: 's8-player-scenarios', path: '/games/scenarios' },
    { name: 's8-player-quizzes', path: '/quizzes' },
    { name: 's8-player-tours', path: '/games/tours' },
    { name: 's8-player-championship', path: '/games/championship' },
  ];
  
  // Login as player
  const playerLogin = await context.newPage();
  await playerLogin.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await playerLogin.waitForTimeout(2000);
  try {
    await playerLogin.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
    await playerLogin.fill('input[type="password"]', 'Germany2026!');
    await playerLogin.click('button[type="submit"]');
    await playerLogin.waitForTimeout(3000);
    console.log('✅ Logged in as player');
  } catch (e) { console.log('⚠️ Player login:', e.message.slice(0, 60)); }
  await playerLogin.close();
  
  for (const p of playerExtra) {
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
    }
    await page.close();
  }
  
  await browser.close();
  console.log(`\nЗахвачено: ${captured}/${extra.length + playerExtra.length}`);
}

main().catch(console.error);
