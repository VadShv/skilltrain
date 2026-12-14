import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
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

const op = await login(ORIG, 'vserzhantov@astralinux.ru');
const cp = await login(CLONE, 'vserzhantov@astralinux.ru');

// ============ ENGLISH: Deep check all interactive elements ============
console.log('========== ENGLISH BUTTONS DEEP CHECK ==========');
const pages = [
  ['/dashboards/player', 'Dashboard'],
  ['/games/list', 'Library'],
  ['/games/my', 'MyGames'],
  ['/progress', 'Progress'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail'],
  ['/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', 'Session'],
  ['/games/tours', 'Tours'],
];

for (const [path, name] of pages) {
  console.log(`\n--- ${name} (${path}) ---`);
  for (const [page, label, base] of [[op, 'ORIG', ORIG], [cp, 'CLONE', CLONE]]) {
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(4000);
    
    // Get ALL visible text elements with English
    const engTexts = await page.evaluate(() => {
      const results = [];
      const walk = (el) => {
        if (el.nodeType !== 1) return;
        // Check direct text nodes
        const directText = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
        if (directText && directText.length >= 2 && directText.length <= 40) {
          if (/[a-zA-Z]{2,}/.test(directText) && !/[а-яА-Я]/.test(directText)) {
            const tag = el.tagName.toLowerCase();
            const cls = el.className?.toString().slice(0, 50) || '';
            results.push({ tag, text: directText, cls });
          }
        }
        for (const child of el.children) walk(child);
      };
      walk(document.body);
      return results;
    });
    
    if (engTexts.length > 0) {
      console.log(`  ${label}: ${engTexts.map(e => `"${e.text}"<${e.tag}>`).join(', ')}`);
    }
  }
}

// ============ NOTIFICATIONS: Full data from original ============
console.log('\n\n========== NOTIFICATIONS FULL ==========');
// Get ALL notifications from original (with different params)
const notifAll = await op.evaluate(() => fetch('/api/notifications/?perPage=100').then(r => r.json()));
const arr = notifAll.data || notifAll;
console.log('Total notifications:', arr.length);
writeFileSync('data/reference/notifications.json', JSON.stringify(notifAll));
arr.forEach((n, i) => {
  console.log(`\n  [${i}] type=${n.type} title="${n.title}" text="${(n.text||'').slice(0,100)}" read=${n.read_at?'yes':'no'}`);
  console.log(`       data=${JSON.stringify(n.data)}`);
  console.log(`       id=${n.id} time=${n.time||n.created_at}`);
});

// Check notification settings
const notifSettings = await op.evaluate(() => 
  fetch('/api/notifications/settings').then(r => r.text().then(t => ({s: r.status, t}))).catch(e => ({error: e.message}))
);
console.log('\n  Settings:', notifSettings.s, notifSettings.t?.slice(0, 200));

// Check unread count
const unread = await op.evaluate(() => 
  fetch('/api/notifications/unread-count').then(r => r.text().then(t => ({s: r.status, t}))).catch(e => ({error: e.message}))
);
console.log('  Unread:', unread.s, unread.t?.slice(0, 100));

// ============ DASHBOARD: Get full text comparison ============
console.log('\n\n========== DASHBOARD TEXT COMPARE ==========');
await op.goto(ORIG + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);
const origText = await op.evaluate(() => document.body?.innerText || '');

await cp.goto(CLONE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const cloneText = await cp.evaluate(() => document.body?.innerText || '');

console.log('ORIG dashboard text:');
console.log(origText.slice(0, 1500));
console.log('\n\nCLONE dashboard text:');
console.log(cloneText.slice(0, 1500));

// ============ LIBRARY: Get full text comparison ============
console.log('\n\n========== LIBRARY TEXT COMPARE ==========');
await op.goto(ORIG + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);
const origLib = await op.evaluate(() => document.body?.innerText || '');

await cp.goto(CLONE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await cp.waitForTimeout(5000);
const cloneLib = await cp.evaluate(() => document.body?.innerText || '');

console.log('ORIG library text (first 1500):');
console.log(origLib.slice(0, 1500));
console.log('\n\nCLONE library text (first 1500):');
console.log(cloneLib.slice(0, 1500));

await browser.close();
console.log('\n\n========== DONE ==========');
