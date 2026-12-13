import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  
  const page = await context.newPage();
  
  // Capture console logs
  page.on('console', msg => {
    if (msg.text().includes('[locale]') || msg.text().includes('[STT')) {
      console.log('CONSOLE:', msg.text());
    }
  });
  
  // Login
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000);
  
  // Check current URL
  console.log('URL after login:', page.url());
  
  // Screenshot dashboard
  await page.screenshot({ path: 'docs/screenshots/debug-dashboard.png' });
  
  // Check page content
  const bodyText = await page.textContent('body');
  console.log('Body text length:', bodyText?.length ?? 0);
  console.log('Body text (first 300):', bodyText?.slice(0, 300) ?? 'empty');
  
  // Check if Russian text is present
  const hasRussian = /[А-Яа-я]/.test(bodyText ?? '');
  const hasEnglish = /\b(Home|Dashboard|Settings|Games|Users|Analytics)\b/.test(bodyText ?? '');
  console.log('Has Russian text:', hasRussian);
  console.log('Has English UI text:', hasEnglish);
  
  // Check localStorage
  const localStorage = await page.evaluate(() => JSON.stringify(window.localStorage));
  console.log('localStorage:', localStorage.slice(0, 200));
  
  // Check i18n locale
  const i18nLocale = await page.evaluate(() => {
    const app = document.getElementById('app');
    if (app && app.__vue_app__) {
      const i18n = app.__vue_app__.config.globalProperties.$i18n;
      if (i18n && i18n.global) {
        return i18n.global.locale.value || i18n.global.locale;
      }
    }
    return 'not found';
  }).catch(() => 'error');
  console.log('i18n locale:', i18nLocale);
  
  // Navigate to games
  await page.goto(`${BASE}/games`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'docs/screenshots/debug-games.png' });
  const gamesText = await page.textContent('body');
  console.log('\nGames page text (first 300):', gamesText?.slice(0, 300));
  
  // Try to find and click a game
  const links = await page.$$eval('a', els => els.map(e => ({ href: e.getAttribute('href'), text: e.textContent?.slice(0, 40) })));
  console.log('\nLinks on games page:', links.filter(l => l.href?.includes('game')).slice(0, 5));
  
  await browser.close();
}

main().catch(console.error);
