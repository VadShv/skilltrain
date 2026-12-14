import { chromium } from 'playwright';
const CLONE = 'https://176.108.250.112:3360';
const ORIG = 'https://astra.skillstrainer.ru';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  return page;
}

// Check library page - ALL text including buttons inside cards
console.log('========== LIBRARY: ALL TEXT ==========');
for (const [base, label, email] of [[CLONE, 'CLONE', 'vserzhantov@astralinux.ru'], [ORIG, 'ORIG', 'vserzhantov@astralinux.ru']]) {
  const page = await login(base, email);
  await page.goto(base + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  
  // Get ALL text from buttons, links, and clickable elements
  const allText = await page.evaluate(() => {
    const results = [];
    // Check all elements with text
    const all = document.querySelectorAll('*');
    for (const el of all) {
      // Direct text only
      const direct = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (!direct || direct.length < 2 || direct.length > 50) continue;
      
      const tag = el.tagName.toLowerCase();
      const cls = (el.className?.toString() || '').slice(0, 60);
      const parent = el.parentElement?.tagName.toLowerCase() || '';
      
      // Check for English words (3+ latin chars, no cyrillic)
      if (/[a-zA-Z]{3,}/.test(direct)) {
        results.push({ tag, text: direct, cls, parent });
      }
    }
    return results;
  });
  
  console.log(`\n${label} - All English text elements (${allText.length}):`);
  // Filter unique by text
  const seen = new Set();
  for (const e of allText) {
    const key = e.text;
    if (seen.has(key)) continue;
    seen.add(key);
    console.log(`  "${e.text}" <${e.tag}> .${e.cls.slice(0, 30)}`);
  }
  
  // Also check for i18n keys (text that looks like translation keys)
  const i18nKeys = await page.evaluate(() => {
    const results = [];
    const all = document.querySelectorAll('*');
    for (const el of all) {
      const direct = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (!direct) continue;
      // i18n keys usually contain dots or underscores
      if (direct.match(/^[a-z]+\.[a-z]+/) || direct.match(/^[a-z_]+_[a-z_]+$/)) {
        results.push(direct);
      }
    }
    return [...new Set(results)];
  });
  if (i18nKeys.length > 0) {
    console.log(`\n${label} - Possible i18n keys:`);
    i18nKeys.forEach(k => console.log(`  ${k}`));
  }
  
  await page.close();
}

// Check dashboard text comparison
console.log('\n\n========== DASHBOARD TEXT ==========');
for (const [base, label] of [[ORIG, 'ORIG'], [CLONE, 'CLONE']]) {
  const page = await login(base, 'vserzhantov@astralinux.ru');
  await page.goto(base + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  const text = await page.evaluate(() => document.body?.innerText || '');
  console.log(`\n${label} (${text.length} chars):`);
  console.log(text.slice(0, 2000));
  await page.close();
}

await browser.close();
