import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';

const endpoints = [
  '/api/games/my',
  '/api/games/my/summary',
  '/api/games/statuses',
  '/api/games/staff',
  '/api/games/staff/summary',
  '/api/scenarios/all',
  '/api/competencies/all',
  '/api/analytics/engagement',
  '/api/analytics/department-aggregation',
  '/api/analytics/progress-over-time',
  '/api/analytics/score-distribution',
  '/api/analytics/tours',
  '/api/statistics/get-player-summary',
  '/api/users',
  '/api/organizations/get-meta',
  '/api/faq/',
  '/api/faq/articles',
  '/api/tours/all',
  '/api/tours/championship',
  '/api/notifications',
  '/api/ai-assistants',
  '/api/ai-chat/quota',
  '/api/account',
  '/api/account/two-factor',
  '/api/maintenance/status',
  '/api/departments/all',
  '/api/subscription/my-organization',
  '/api/chat/contacts',
  '/api/loop-avatars/selectable',
  '/api/realtime-avatars/selectable',
  '/api/ai-profiles/appearance-options',
];

async function fetchAPI(context, baseUrl, eps) {
  const page = await context.newPage();
  const results = {};
  for (const ep of eps) {
    try {
      const resp = await page.goto(`${baseUrl}${ep}`, { waitUntil: 'domcontentloaded', timeout: 8000 });
      const status = resp?.status() ?? 0;
      if (status === 200) {
        const text = await page.textContent('body');
        try {
          const json = JSON.parse(text);
          results[ep] = { status, keys: Object.keys(json).slice(0, 5), size: text.length };
        } catch {
          results[ep] = { status, keys: [], size: 0 };
        }
      } else {
        results[ep] = { status, keys: [], size: 0 };
      }
    } catch {
      results[ep] = { status: 0, keys: [], size: 0 };
    }
  }
  await page.close();
  return results;
}

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  
  // Original
  const origCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const olp = await origCtx.newPage();
  await olp.goto(`${ORIG}/login`, { waitUntil: 'networkidle', timeout: 15000 });
  await olp.waitForTimeout(2000);
  await olp.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await olp.fill('input[type="password"]', 'Germany2026!');
  await olp.click('button[type="submit"]');
  await olp.waitForTimeout(4000);
  await olp.close();
  console.log('Original logged in');
  
  const origResults = await fetchAPI(origCtx, ORIG, endpoints);
  await origCtx.close();
  
  // Clone
  const cloneCtx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const clp = await cloneCtx.newPage();
  await clp.goto(`${CLONE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await clp.waitForTimeout(2000);
  await clp.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await clp.fill('input[type="password"]', 'Germany2026!');
  await clp.click('button[type="submit"]');
  await clp.waitForTimeout(3000);
  await clp.close();
  console.log('Clone logged in');
  
  const cloneResults = await fetchAPI(cloneCtx, CLONE, endpoints);
  await cloneCtx.close();
  
  await browser.close();
  
  // Compare
  console.log('\n=== API COMPARISON ===');
  let match = 0, partial = 0, mismatch = 0;
  for (const ep of endpoints) {
    const o = origResults[ep] ?? { status: 0, keys: [], size: 0 };
    const c = cloneResults[ep] ?? { status: 0, keys: [], size: 0 };
    const statusMatch = o.status === c.status;
    const keysMatch = JSON.stringify(o.keys) === JSON.stringify(c.keys);
    
    if (statusMatch && keysMatch) { match++; }
    else if (statusMatch) { partial++; }
    else { mismatch++; }
    
    const icon = statusMatch && keysMatch ? '✅' : statusMatch ? '⚠️' : '❌';
    console.log(`${ep.padEnd(45)} O:${String(o.status).padEnd(4)} C:${String(c.status).padEnd(4)} ${icon} ${keysMatch ? '' : 'keys differ'}`);
  }
  
  console.log(`\n✅ Full match: ${match}/${endpoints.length}`);
  console.log(`⚠️ Status match, keys differ: ${partial}/${endpoints.length}`);
  console.log(`❌ Mismatch: ${mismatch}/${endpoints.length}`);
}

main().catch(console.error);
