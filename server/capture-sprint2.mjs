import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

const pages = [
  // Games sub-screens
  { name: 's6-games-championship', path: '/games/championship' },
  { name: 's6-games-competencies', path: '/games/competencies' },
  { name: 's6-games-knowledge-base', path: '/games/knowledge-base' },
  { name: 's6-games-library', path: '/games/library' },
  { name: 's6-games-library-documents', path: '/games/library/documents' },
  { name: 's6-games-library-scorm', path: '/games/library/scorm' },
  { name: 's6-games-library-video', path: '/games/library/video' },
  { name: 's6-games-scenarios', path: '/games/scenarios' },
  { name: 's6-games-tours', path: '/games/tours' },
  { name: 's6-games-ai-reports', path: '/games/ai-reports' },
  { name: 's6-games-ai-study-chat', path: '/games/ai-study-chat' },
  { name: 's6-games-expert', path: '/games/expert' },
  { name: 's6-games-observer', path: '/games/observer' },
  // Quiz sub-screens
  { name: 's6-quiz-detail', path: '/quizzes/1' },
  { name: 's6-quiz-edit', path: '/quizzes/1/edit' },
  { name: 's6-quiz-draft', path: '/quizzes/1/draft' },
  { name: 's6-quiz-offline', path: '/quiz/offline' },
  // Programs
  { name: 's6-programs', path: '/programs' },
  { name: 's6-program-detail', path: '/programs/1' },
  // Reports
  { name: 's6-reports-competencies', path: '/reports/analytics/competencies' },
  { name: 's6-reports-tours', path: '/reports/analytics/tours' },
  { name: 's6-reports-ranking', path: '/reports/ranking' },
  // Users
  { name: 's6-users-list', path: '/users/list' },
  { name: 's6-users-view', path: '/users/1' },
  { name: 's6-users-chat', path: '/users/chat' },
  { name: 's6-users-departments', path: '/users/departments' },
  { name: 's6-users-positions', path: '/users/positions' },
  // Other
  { name: 's6-access-control', path: '/access-control' },
  { name: 's6-timeline', path: '/timeline/v2' },
  { name: 's6-external-review', path: '/external-review' },
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  // Login first
  const loginPage = await context.newPage();
  await loginPage.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await loginPage.waitForTimeout(2000);
  
  // Try to fill login form
  try {
    await loginPage.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
    await loginPage.fill('input[type="password"]', 'Germany2026!');
    await loginPage.click('button[type="submit"]');
    await loginPage.waitForTimeout(3000);
    console.log('✅ Logged in as manager');
  } catch (e) {
    console.log('⚠️ Login may have failed:', e.message.slice(0, 60));
  }
  await loginPage.close();
  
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
