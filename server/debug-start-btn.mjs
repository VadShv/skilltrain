import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

// Find ALL buttons and links with their text and visibility
const allInteractive = await page.evaluate(() => {
  const els = Array.from(document.querySelectorAll('button, a[href], [role="button"], [class*="btn"]'));
  return els
    .filter(e => e.offsetParent !== null)
    .map(e => ({
      tag: e.tagName,
      text: e.textContent?.trim().slice(0, 50),
      href: e.getAttribute('href'),
      class: e.className?.slice(0, 60),
      type: e.getAttribute('type'),
    }))
    .filter(e => e.text && !e.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека|База|ИИ-|Сценарии|Компетенции|Список|Навыки|Рубрики|Пользователи|Отделы|Должности|Кастомные|Чат|Отчеты|Рейтинг|Настройки|Прогресс)/));
});

console.log('=== Interactive elements on player dashboard ===');
allInteractive.forEach(e => console.log(`  ${e.tag} [${e.class}] "${e.text}" href=${e.href}`));

// Look specifically for "Начать" or similar
const startBtns = await page.$$('text=Начать');
console.log('\n=== "Начать" text elements ===', startBtns.length);
for (const btn of startBtns) {
  const info = await btn.evaluate(e => ({
    tag: e.tagName,
    text: e.textContent?.trim(),
    visible: e.offsetParent !== null,
    class: e.className?.slice(0, 60),
    parent: e.parentElement?.tagName + '.' + (e.parentElement?.className?.slice(0, 40) || ''),
  }));
  console.log('  ', JSON.stringify(info));
}

// Check the original site for comparison
console.log('\n=== ORIGINAL SITE ===');
const page2 = await (await browser.newContext({ ignoreHTTPSErrors: true })).newPage();
await page2.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page2.waitForTimeout(3000);
await page2.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page2.fill('input[type="password"]', 'Germany2026!');
await page2.click('button[type="submit"]');
await page2.waitForTimeout(8000);

const origStartBtns = await page2.$$('text=Начать');
console.log('Original "Начать" buttons:', origStartBtns.length);
for (const btn of origStartBtns) {
  const info = await btn.evaluate(e => ({
    tag: e.tagName,
    text: e.textContent?.trim(),
    visible: e.offsetParent !== null,
    class: e.className?.slice(0, 60),
  }));
  console.log('  ', JSON.stringify(info));
}

// Click "Начать" on original and see what happens
if (origStartBtns.length > 0) {
  const btn = origStartBtns.find(async b => {
    const v = await b.evaluate(e => e.offsetParent !== null);
    return v;
  });
  if (btn) {
    await btn.click().catch(() => {});
    await page2.waitForTimeout(5000);
    console.log('After click URL:', page2.url());
    const afterClick = await page2.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 200));
    console.log('After click content:', afterClick);
  }
}

await browser.close();
