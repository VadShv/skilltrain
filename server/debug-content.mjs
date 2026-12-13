import { chromium } from 'playwright';

const BASE = 'https://176.108.250.112:3360';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  
  // Login
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'ddobrianskaia@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  
  // Check what's VISIBLE on the dashboard (not hidden)
  const visibleContent = await page.evaluate(() => {
    function getVisibleText(el, depth = 0) {
      if (depth > 5) return '';
      if (el.offsetParent === null && el.tagName !== 'BODY') return '';
      let text = '';
      for (const child of el.children) {
        if (child.offsetParent !== null || child.tagName === 'MAIN' || child.tagName === 'DIV') {
          const t = child.textContent?.trim();
          if (t && t.length < 100 && !t.includes('Приложение')) {
            text += t + ' | ';
          }
          text += getVisibleText(child, depth + 1);
        }
      }
      return text;
    }
    
    // Get the main content area
    const main = document.querySelector('main');
    const mainInfo = main ? {
      visible: main.offsetParent !== null,
      children: main.children.length,
      text: main.textContent?.trim().slice(0, 500),
      rect: main.getBoundingClientRect(),
    } : 'no main element';
    
    // Get all visible cards/widgets
    const cards = Array.from(document.querySelectorAll('[class*="card"], [class*="widget"], [class*="stat"], [class*="dashboard"]'))
      .filter(c => c.offsetParent !== null)
      .map(c => ({ class: c.className?.slice(0, 60), text: c.textContent?.trim().slice(0, 80) }));
    
    // Get visible buttons
    const buttons = Array.from(document.querySelectorAll('button, a[href]'))
      .filter(b => b.offsetParent !== null && b.textContent?.trim())
      .map(b => ({ tag: b.tagName, text: b.textContent?.trim().slice(0, 40), href: b.getAttribute('href') }))
      .filter(b => b.text && !b.text.includes('Приложение'));
    
    return { mainInfo, cards: cards.slice(0, 10), buttons: buttons.slice(0, 20) };
  });
  
  console.log('=== Dashboard visible content ===');
  console.log('Main:', JSON.stringify(visibleContent.mainInfo, null, 2));
  console.log('\nCards:', JSON.stringify(visibleContent.cards, null, 2));
  console.log('\nButtons:', JSON.stringify(visibleContent.buttons, null, 2));
  
  // Now check /games/tours
  console.log('\n\n=== /games/tours ===');
  await page.goto(`${BASE}/games/tours`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  
  const toursContent = await page.evaluate(() => {
    const main = document.querySelector('main');
    const cards = Array.from(document.querySelectorAll('[class*="card"], [class*="tour"], [class*="game"], [class*="item"]'))
      .filter(c => c.offsetParent !== null)
      .map(c => ({ class: c.className?.slice(0, 60), text: c.textContent?.trim().slice(0, 80) }));
    const buttons = Array.from(document.querySelectorAll('button, a[href]'))
      .filter(b => b.offsetParent !== null && b.textContent?.trim())
      .map(b => ({ tag: b.tagName, text: b.textContent?.trim().slice(0, 40), href: b.getAttribute('href') }))
      .filter(b => b.text && !b.text.includes('Приложение') && !b.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека)/));
    return {
      mainText: main?.textContent?.trim().slice(0, 300),
      mainVisible: main?.offsetParent !== null,
      cards: cards.slice(0, 10),
      buttons: buttons.slice(0, 15),
    };
  });
  console.log('Main text:', toursContent.mainText);
  console.log('Main visible:', toursContent.mainVisible);
  console.log('Cards:', JSON.stringify(toursContent.cards, null, 2));
  console.log('Buttons:', JSON.stringify(toursContent.buttons, null, 2));
  
  // Now check /games/list (sessions)
  console.log('\n\n=== /games/list (sessions) ===');
  await page.goto(`${BASE}/games/list`, { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  
  const sessionsContent = await page.evaluate(() => {
    const main = document.querySelector('main');
    const cards = Array.from(document.querySelectorAll('[class*="card"], [class*="session"], [class*="game"], [class*="item"], tr'))
      .filter(c => c.offsetParent !== null)
      .map(c => ({ class: c.className?.slice(0, 60), text: c.textContent?.trim().slice(0, 80) }));
    const buttons = Array.from(document.querySelectorAll('button, a[href]'))
      .filter(b => b.offsetParent !== null && b.textContent?.trim())
      .map(b => ({ tag: b.tagName, text: b.textContent?.trim().slice(0, 40), href: b.getAttribute('href') }))
      .filter(b => b.text && !b.text.includes('Приложение') && !b.text.match(/^(Главная|Участник|FAQ|Сессии|Туры|Библиотека)/));
    return {
      mainText: main?.textContent?.trim().slice(0, 300),
      cards: cards.slice(0, 10),
      buttons: buttons.slice(0, 15),
    };
  });
  console.log('Main text:', sessionsContent.mainText);
  console.log('Cards:', JSON.stringify(sessionsContent.cards, null, 2));
  console.log('Buttons:', JSON.stringify(sessionsContent.buttons, null, 2));
  
  await page.screenshot({ path: 'docs/screenshots/debug-tours-page.png', fullPage: true });
  await page.screenshot({ path: 'docs/screenshots/debug-sessions-page.png', fullPage: true });
  
  await browser.close();
}

main().catch(console.error);
