import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function checkPages(email, label, routes) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  
  // Login
  await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  
  console.log(`\n=== ${label.toUpperCase()} (${email}) ===`);
  
  const results = [];
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(3000);
    
    const info = await page.evaluate(() => {
      const main = document.querySelector('main');
      if (!main) return { text: '', hasContent: false, hasRussian: false };
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      let t = '';
      let n;
      while (n = walker.nextNode()) { if (n.parentElement?.offsetParent !== null) t += n.textContent + ' '; }
      t = t.trim();
      return {
        text: t.slice(0, 100),
        hasContent: t.length > 10,
        hasRussian: /[А-Яа-я]{3,}/.test(t),
        hasError: t.includes('Приложение не загрузилось'),
        has404: t.includes('404') || t.includes('не найдена'),
      };
    });
    
    const status = info.has404 ? '404' : info.hasError ? 'ERR' : info.hasContent ? (info.hasRussian ? 'RU' : 'EN') : 'EMPTY';
    const icon = status === 'RU' ? '✅' : status === '404' ? '⚠️' : '❌';
    console.log(`  ${icon} ${route.padEnd(40)} ${status}  ${info.text.slice(0, 60)}`);
    results.push({ route, status, ...info });
  }
  
  return results;
}

// Manager pages
const managerRoutes = [
  '/dashboards/manager',
  '/games/list',
  '/games/tours',
  '/games/library/manage',
  '/games/knowledge-base',
  '/games/courses',
  '/games/scenarios/list',
  '/games/competencies/list',
  '/games/competencies/skills',
  '/games/competencies/rubrics',
  '/users/list',
  '/users/departments',
  '/users/positions',
  '/users/custom-fields',
  '/users/chat',
  '/reports/ranking',
  '/reports/analytics/tours',
  '/reports/analytics/competencies',
  '/organization/settings',
  '/faq/list',
];

// Player pages
const playerRoutes = [
  '/dashboards/player',
  '/games/list',
  '/games/library',
  '/progress',
  '/faq/list',
  '/games/ai-study-chat',
];

const mgrResults = await checkPages('ddobrianskaia@astralinux.ru', 'manager', managerRoutes);
const playerResults = await checkPages('vserzhantov@astralinux.ru', 'player', playerRoutes);

// Summary
const allResults = [...mgrResults, ...playerResults];
const ru = allResults.filter(r => r.status === 'RU').length;
const empty = allResults.filter(r => r.status === 'EMPTY').length;
const err = allResults.filter(r => r.status === 'ERR').length;
const nf = allResults.filter(r => r.status === '404').length;
const en = allResults.filter(r => r.status === 'EN').length;

console.log(`\n=== SUMMARY ===`);
console.log(`Total: ${allResults.length}, RU: ${ru}, EN: ${en}, EMPTY: ${empty}, 404: ${nf}, ERR: ${err}`);

await browser.close();
