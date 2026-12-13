import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const REF_DIR = 'data/reference';

const endpoints = [
  // Player-specific
  '/api/games/my',
  '/api/games/my/history',
  '/api/games/my/summary',
  '/api/statistics/get-player-summary',
  '/api/statistics/player-radar-data',
  '/api/scenarios/all-vs-player',
  '/api/competencies/all',
  '/api/tours/all',
  '/api/notifications',
  '/api/faq/',
  '/api/faq/articles',
  '/api/organizations/get-meta',
  '/api/maintenance/status',
  '/api/account',
  '/api/account/two-factor',
  '/api/ai-chat/conversations',
  '/api/ai-chat/quota',
  '/api/chat/contacts',
  '/api/tours/championship',
  '/api/analytics/tours',
  '/api/departments/all',
  '/api/subscription/my-organization',
  '/api/loop-avatars/selectable',
  '/api/realtime-avatars/selectable',
  '/api/ai-profiles/appearance-options',
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  
  const page = await context.newPage();
  await page.goto(`${ORIG}/login`, { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(4000);
  console.log('✅ Logged in as player');
  
  let captured = 0;
  for (const ep of endpoints) {
    try {
      const resp = await page.goto(`${ORIG}${ep}`, { waitUntil: 'domcontentloaded', timeout: 8000 });
      const status = resp?.status() ?? 0;
      if (status === 200) {
        const text = await page.textContent('body');
        try {
          const json = JSON.parse(text);
          const filename = 'player-' + ep.replace(/^\//, '').replace(/\//g, '__') + '.json';
          writeFileSync(`${REF_DIR}/${filename}`, JSON.stringify(json, null, 2));
          console.log(`✅ ${ep} → ${filename}`);
          captured++;
        } catch { console.log(`⚠️ ${ep} → not JSON`); }
      } else { console.log(`⚠️ ${ep} → ${status}`); }
    } catch (e) { console.log(`⚠️ ${ep} → ${e.message.slice(0, 40)}`); }
  }
  
  await browser.close();
  console.log(`\nЗахвачено: ${captured}/${endpoints.length}`);
}

main().catch(console.error);
