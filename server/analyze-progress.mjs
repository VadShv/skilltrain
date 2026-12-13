import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function analyze(base, label) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const apiCalls = [];
  page.on('response', r => {
    if (r.url().includes('/api/')) {
      r.text().then(t => apiCalls.push({ url: r.url().replace(base, '').split('?')[0], status: r.status(), body: t.slice(0, 300) })).catch(() => {});
    }
  });

  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);

  // Navigate to Progress
  await page.goto(base + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);

  console.log(`\n=== ${label} /progress ===`);
  console.log('URL:', page.url());

  // Get all API calls
  console.log('\nAPI calls:');
  apiCalls.forEach(c => console.log(`  ${c.status} ${c.url}`));

  // Get page structure
  const structure = await page.evaluate(() => {
    const main = document.querySelector('main');
    if (!main) return { text: '', html: '', elements: [] };
    
    // Get all visible elements with their classes
    const elements = Array.from(main.querySelectorAll('[class]'))
      .filter(e => e.offsetParent !== null && e.className && typeof e.className === 'string')
      .map(e => ({
        tag: e.tagName,
        class: e.className.slice(0, 80),
        text: e.textContent?.trim().slice(0, 60),
        children: e.children.length,
      }))
      .filter(e => e.text && e.text.length > 2)
      .slice(0, 30);
    
    return {
      text: main.textContent?.trim().slice(0, 500),
      html: main.innerHTML.slice(0, 500),
      elements,
    };
  });
  
  console.log('\nPage text:', structure.text);
  console.log('\nDOM elements:');
  structure.elements.forEach(e => console.log(`  <${e.tag} class="${e.class}">${e.text}</${e.tag}>`));

  // Get all buttons and links
  const interactive = await page.$$eval('button, a[href]', els =>
    els.filter(e => e.offsetParent !== null && e.textContent?.trim())
      .map(e => ({ tag: e.tagName, text: e.textContent?.trim().slice(0, 40), href: e.getAttribute('href') }))
      .filter(e => e.text && !e.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека|База|ИИ-|Сценарии|Компетенции|Список|Навыки|Рубрики|Пользователи|Отделы|Должности|Кастомные|Чат|Отчеты|Рейтинг|Настройки|Прогресс)/))
  );
  console.log('\nInteractive elements:');
  interactive.forEach(e => console.log(`  ${e.tag} "${e.text}" href=${e.href}`));

  await page.screenshot({ path: `docs/screenshots/analyze-progress-${label}.png`, fullPage: true });
  return page;
}

const origPage = await analyze('https://astra.skillstrainer.ru', 'orig');
const clonePage = await analyze('https://176.108.250.112:3360', 'clone');

await browser.close();
