import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';
const SHOT_DIR = 'docs/screenshots';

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

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  const pp = await context.newPage();
  await pp.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await pp.waitForTimeout(2000);
  await pp.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await pp.fill('input[type="password"]', 'Germany2026!');
  await pp.click('button[type="submit"]');
  await pp.waitForTimeout(3000);
  console.log('✅ Player logged in');
  await pp.close();
  
  let captured = 0;
  for (const p of playerPages) {
    const page = await context.newPage();
    try {
      const resp = await page.goto(`${BASE}${p.path}`, { waitUntil: 'networkidle', timeout: 8000 });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `${SHOT_DIR}/${p.name}.png`, fullPage: false });
      console.log(`✅ ${p.name} → ${resp?.status() ?? 0}`);
      captured++;
    } catch (e) {
      console.log(`⚠️ ${p.name} → ${e.message.slice(0, 50)}`);
    }
    await page.close();
  }
  
  await browser.close();
  console.log(`Player: ${captured}/${playerPages.length}`);
}

main().catch(console.error);
