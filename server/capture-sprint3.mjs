import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

const remaining = [
  { name: 's6-access-control', path: '/access-control' },
  { name: 's6-timeline', path: '/timeline/v2' },
  { name: 's6-external-review', path: '/external-review' },
];

const adminPages = [
  { name: 's7-admin-ai-assistants', path: '/administration/ai-assistants' },
  { name: 's7-admin-ai-connectors', path: '/administration/ai-connectors' },
  { name: 's7-admin-ai-prompts', path: '/administration/ai-prompts' },
  { name: 's7-admin-api-tokens', path: '/administration/api-tokens' },
  { name: 's7-admin-audit-logs', path: '/administration/audit-logs' },
  { name: 's7-admin-email-stop-list', path: '/administration/email-stop-list' },
  { name: 's7-admin-feature-flags', path: '/administration/feature-flags' },
  { name: 's7-admin-games', path: '/administration/games' },
  { name: 's7-admin-loop-avatars', path: '/administration/loop-avatars' },
  { name: 's7-admin-maintenance', path: '/administration/maintenance' },
  { name: 's7-admin-org-activity', path: '/administration/org-activity' },
  { name: 's7-admin-organizations', path: '/administration/organizations' },
  { name: 's7-admin-org-subscriptions', path: '/administration/organization-subscriptions' },
  { name: 's7-admin-realtime-avatars', path: '/administration/realtime-avatars' },
  { name: 's7-admin-tts-voices', path: '/administration/tts-voices' },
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
    console.log('✅ Logged in');
  } catch (e) { console.log('⚠️ Login:', e.message.slice(0, 60)); }
  await loginPage.close();
  
  const all = [...remaining, ...adminPages];
  let captured = 0;
  for (const p of all) {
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
  console.log(`\nЗахвачено: ${captured}/${all.length}`);
}

main().catch(console.error);
