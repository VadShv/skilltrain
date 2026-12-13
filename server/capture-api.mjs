import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve } from 'path';

const ORIG = 'https://astra.skillstrainer.ru';
const REF_DIR = 'data/reference';

const endpoints = [
  // Account
  '/api/account/',
  '/api/account/two-factor',
  // Games
  '/api/games/my',
  '/api/games/my/history',
  '/api/games/my/summary',
  '/api/games/statuses',
  '/api/games/staff',
  '/api/games/staff/summary',
  '/api/games/library',
  '/api/games/library/documents',
  '/api/games/library/scorm',
  '/api/games/library/scorm-tiles',
  '/api/games/library/video',
  '/api/games/library/video-tiles',
  '/api/games/knowledge-base',
  '/api/games/scenarios/list',
  '/api/games/expert/evaluated',
  '/api/games/expert/organization',
  '/api/games/expert/queue',
  '/api/games/expert/summary',
  '/api/games/observer/current',
  '/api/games/observer/past',
  '/api/games/target-preview',
  '/api/games/schedule-start-time',
  // Scenarios
  '/api/scenarios/all',
  '/api/scenarios/all-vs-player',
  // Competencies
  '/api/competencies/all',
  '/api/competencies/',
  // Analytics
  '/api/analytics/engagement',
  '/api/analytics/department-aggregation',
  '/api/analytics/employee-comparison',
  '/api/analytics/evaluator-consistency',
  '/api/analytics/progress-over-time',
  '/api/analytics/score-distribution',
  '/api/analytics/skill-gap-heatmap',
  '/api/analytics/tours',
  '/api/analytics/reports',
  '/api/analytics/reports/candidates',
  '/api/analytics/competence/top-players',
  // Statistics
  '/api/statistics/get-player-summary',
  '/api/statistics/player-radar-data',
  // Users
  '/api/users',
  '/api/users/departments',
  '/api/users/positions',
  // Organization
  '/api/organizations/get-meta',
  '/api/organization-settings',
  // FAQ
  '/api/faq/',
  '/api/faq/articles',
  '/api/pages/faq',
  '/api/pages/help-center',
  // Tours
  '/api/tours/all',
  '/api/tours/championship',
  // Notifications
  '/api/notifications',
  '/api/notifications/unread-count',
  // AI
  '/api/ai-assistants',
  '/api/ai-chat/conversations',
  '/api/ai-chat/debrief-sources',
  '/api/ai-chat/quota',
  '/api/ai-profiles/appearance-options',
  '/api/ai-reports',
  '/api/ai-reports/dictionary',
  '/api/ai-reports/dictionary/values',
  // Admin
  '/api/admin/feature-flags',
  '/api/audit-logs',
  '/api/api-tokens',
  '/api/feature-flags',
  '/api/maintenance/status',
  '/api/loop-avatars',
  '/api/loop-avatars/selectable',
  '/api/realtime-avatars/selectable',
  '/api/tts-voices',
  '/api/tts-voices/selectable',
  // Common
  '/api/dashboard/analytics/projects',
  '/api/programs/my',
  '/api/progress',
  '/api/timeline/v2',
  '/api/app-bar/search',
  '/api/chat/contacts',
  // Subscription
  '/api/subscription/plans',
  '/api/subscription/my-organization',
  // Departments
  '/api/departments/all',
  '/api/departments/',
  // Library
  '/api/library-documents',
  // External
  '/api/external-launch/connections',
  '/api/external-launch/publications',
  // Recruiting
  '/api/recruiting/candidates',
  '/api/recruiting/links',
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  
  // Login
  const page = await context.newPage();
  await page.goto(`${ORIG}/login`, { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(4000);
  console.log('✅ Logged in to original');
  
  let captured = 0;
  for (const ep of endpoints) {
    try {
      const resp = await page.goto(`${ORIG}${ep}`, { waitUntil: 'domcontentloaded', timeout: 8000 });
      const status = resp?.status() ?? 0;
      if (status === 200) {
        const text = await page.textContent('body');
        try {
          const json = JSON.parse(text);
          const filename = ep.replace(/^\//, '').replace(/\//g, '__') + '.json';
          const filepath = resolve(REF_DIR, filename);
          writeFileSync(filepath, JSON.stringify(json, null, 2));
          console.log(`✅ ${ep} → ${status} (${filename})`);
          captured++;
        } catch {
          console.log(`⚠️ ${ep} → not JSON`);
        }
      } else {
        console.log(`⚠️ ${ep} → ${status}`);
      }
    } catch (e) {
      console.log(`⚠️ ${ep} → ${e.message.slice(0, 40)}`);
    }
  }
  
  await browser.close();
  console.log(`\nЗахвачено: ${captured}/${endpoints.length}`);
}

main().catch(console.error);
