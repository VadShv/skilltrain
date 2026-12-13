import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

const managerPages = [
  // Games detail pages
  { name: 's9-games-detail-1', path: '/games/1' },
  { name: 's9-games-detail-2', path: '/games/2' },
  { name: 's9-games-detail-3', path: '/games/3' },
  // Quiz detail pages
  { name: 's9-quiz-1', path: '/quizzes/1' },
  { name: 's9-quiz-2', path: '/quizzes/2' },
  { name: 's9-quiz-3', path: '/quizzes/3' },
  // Scenario detail
  { name: 's9-scenario-1', path: '/games/scenarios/1' },
  { name: 's9-scenario-2', path: '/games/scenarios/2' },
  { name: 's9-scenario-3', path: '/games/scenarios/3' },
  // User profile
  { name: 's9-user-1', path: '/users/1' },
  { name: 's9-user-2', path: '/users/2' },
  { name: 's9-user-3', path: '/users/3' },
  // Account settings tabs
  { name: 's9-account-tab-security', path: '/account-settings' },
  // Organization
  { name: 's9-organization-detail', path: '/organization' },
  // Reports
  { name: 's9-reports-analytics', path: '/reports/analytics' },
  // Programs
  { name: 's9-program-1', path: '/programs/1' },
  { name: 's9-program-steps', path: '/program/1/steps/1' },
  // Games session
  { name: 's9-games-session-1', path: '/games/session/1' },
  // Expert
  { name: 's9-games-expert-queue', path: '/games/expert' },
  // Observer
  { name: 's9-games-observer-past', path: '/games/observer' },
  // Knowledge base
  { name: 's9-knowledge-base', path: '/games/knowledge-base' },
  // Competencies
  { name: 's9-competencies-rubrics', path: '/games/competencies' },
  // Library manage
  { name: 's9-library-manage', path: '/games/library' },
  // External review
  { name: 's9-external-review', path: '/external-review' },
  // Recruiting
  { name: 's9-recruiting-detail', path: '/recruiting' },
  // Subscription
  { name: 's9-subscription-plans', path: '/subscription' },
];

const playerPages = [
  { name: 's9-player-games-detail', path: '/games/1' },
  { name: 's9-player-progress', path: '/progress' },
  { name: 's9-player-analytics', path: '/analytics' },
  { name: 's9-player-competencies', path: '/games/competencies' },
  { name: 's9-player-faq', path: '/faq' },
  { name: 's9-player-account', path: '/account-settings' },
  { name: 's9-player-tours', path: '/games/tours' },
  { name: 's9-player-championship', path: '/games/championship' },
  { name: 's9-player-scenarios', path: '/games/scenarios' },
  { name: 's9-player-library', path: '/games/library' },
];

async function capture(context, pages, label) {
  let captured = 0;
  for (const p of pages) {
    const page = await context.newPage();
    try {
      const resp = await page.goto(`${BASE}${p.path}`, { waitUntil: 'networkidle', timeout: 8000 });
      await page.waitForTimeout(1200);
      const status = resp?.status() ?? 0;
      await page.screenshot({ path: `${SHOT_DIR}/${p.name}.png`, fullPage: false });
      console.log(`✅ ${p.name} → ${status}`);
      captured++;
    } catch (e) {
      console.log(`⚠️ ${p.name} → ${e.message.slice(0, 50)}`);
      try { await page.screenshot({ path: `${SHOT_DIR}/${p.name}.png` }); captured++; } catch {}
    }
    await page.close();
  }
  console.log(`${label}: ${captured}/${pages.length}`);
  return captured;
}

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  // Login as manager
  const lp = await context.newPage();
  await lp.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await lp.waitForTimeout(2000);
  await lp.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await lp.fill('input[type="password"]', 'Germany2026!');
  await lp.click('button[type="submit"]');
  await lp.waitForTimeout(3000);
  console.log('✅ Manager logged in');
  await lp.close();
  
  const m1 = await capture(context, managerPages, 'Manager');
  
  // Login as player
  const pp = await context.newPage();
  await pp.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await pp.waitForTimeout(2000);
  await pp.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await pp.fill('input[type="password"]', 'Germany2026!');
  await pp.click('button[type="submit"]');
  await pp.waitForTimeout(3000);
  console.log('✅ Player logged in');
  await pp.close();
  
  const p1 = await capture(context, playerPages, 'Player');
  
  await browser.close();
  console.log(`\nTotal: ${m1 + p1} screenshots`);
}

main().catch(console.error);
