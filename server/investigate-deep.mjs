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

// ============ 1. IMAGES: Check what image endpoints exist ============
console.log('========== 1. IMAGES ==========');
const op = await login(ORIG, 'vserzhantov@astralinux.ru');

// Check scenario image endpoint on original
const imgResp = await op.evaluate(() => 
  fetch('/api/scenarios/image/01a263fd-cd49-73c7-aa5f-afb012ecd5ad?variant=card')
    .then(r => ({status: r.status, type: r.headers.get('content-type'), len: r.headers.get('content-length')}))
);
console.log('ORIG scenario image:', JSON.stringify(imgResp));

// Check what images the library page loads
await op.goto(ORIG + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);
const origImgs = await op.evaluate(() => 
  [...document.querySelectorAll('img')].filter(i => i.src && !i.src.includes('data:')).map(i => ({src: i.src.replace(location.origin, ''), w: i.naturalWidth, h: i.naturalHeight}))
);
console.log('ORIG library images:', JSON.stringify(origImgs));

// Check dashboard images
await op.goto(ORIG + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);
const dashImgs = await op.evaluate(() => 
  [...document.querySelectorAll('img')].filter(i => i.src && !i.src.includes('data:')).map(i => ({src: i.src.replace(location.origin, ''), w: i.naturalWidth, h: i.naturalHeight}))
);
console.log('ORIG dashboard images:', JSON.stringify(dashImgs));

// Check all image-like requests (background-image in CSS)
const cssImgs = await op.evaluate(() => {
  const all = [];
  document.querySelectorAll('*').forEach(el => {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg !== 'none' && bg.includes('url')) {
      const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
      if (match) all.push(match[1].replace(location.origin, ''));
    }
  });
  return [...new Set(all)];
});
console.log('ORIG dashboard CSS images:', JSON.stringify(cssImgs.slice(0, 10)));

// ============ 2. DASHBOARD: What API calls provide score/progress ============
console.log('\n========== 2. DASHBOARD APIS ==========');
const apis = [];
op.on('response', r => { if (r.url().includes('/api/')) apis.push({url: r.url().replace(ORIG, ''), status: r.status()}); });
await op.goto(ORIG + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await op.waitForTimeout(5000);
console.log('ORIG dashboard API calls:');
[...new Set(apis.map(a => a.url.split('?')[0]))].forEach(u => console.log('  ' + u));

// Get dashboard data
for (const api of [...new Set(apis.map(a => a.url))]) {
  if (api.includes('dashboard') || api.includes('summary') || api.includes('statistic') || api.includes('progress')) {
    const resp = await op.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, t: t.slice(0, 300)}))), ORIG + api);
    console.log(`\n  ${api}: ${resp.s}`);
    console.log(`  ${resp.t}`);
  }
}

// ============ 3. ENGLISH: Check all pages for English text ============
console.log('\n========== 3. ENGLISH TEXT ==========');
const cp = await login(CLONE, 'vserzhantov@astralinux.ru');
const pages = [
  ['/dashboards/player', 'Dashboard'],
  ['/games/list', 'Library'],
  ['/games/my', 'MyGames'],
  ['/progress', 'Progress'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail'],
  ['/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', 'Session'],
];

for (const [path, name] of pages) {
  await cp.goto(CLONE + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cp.waitForTimeout(4000);
  const result = await cp.evaluate(() => {
    const text = document.body?.innerText || '';
    // Find all button-like elements with English text
    const elements = [...document.querySelectorAll('button, a, [role=button], .btn, [class*=button]')];
    const engEls = elements.map(e => {
      const t = e.textContent?.trim();
      if (!t || t.length > 40 || t.length < 2) return null;
      // Has latin letters but no cyrillic
      if (/[a-zA-Z]{2,}/.test(t) && !/[а-яА-Я]/.test(t)) return t;
      return null;
    }).filter(Boolean);
    return { engEls: [...new Set(engEls)], textLen: text.length };
  });
  if (result.engEls.length > 0) {
    console.log(`\n${name} (${path}):`);
    console.log(`  English: ${result.engEls.join(', ')}`);
  }
}

// Also check manager pages
const cm = await login(CLONE, 'ddobrianskaia@astralinux.ru');
const mgrPages = [
  ['/dashboards/manager', 'MgrDash'],
  ['/games/list', 'MgrGames'],
  ['/games/scenarios/list', 'Scenarios'],
  ['/games/competencies/list', 'Competencies'],
  ['/users/list', 'Users'],
];
for (const [path, name] of mgrPages) {
  await cm.goto(CLONE + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cm.waitForTimeout(4000);
  const result = await cm.evaluate(() => {
    const elements = [...document.querySelectorAll('button, a, [role=button], .btn, [class*=button]')];
    const engEls = elements.map(e => {
      const t = e.textContent?.trim();
      if (!t || t.length > 40 || t.length < 2) return null;
      if (/[a-zA-Z]{2,}/.test(t) && !/[а-яА-Я]/.test(t)) return t;
      return null;
    }).filter(Boolean);
    return [...new Set(engEls)];
  });
  if (result.length > 0) {
    console.log(`\n${name} (${path}):`);
    console.log(`  English: ${result.join(', ')}`);
  }
}

// ============ 4. NOTIFICATIONS: Get full notification data ============
console.log('\n========== 4. NOTIFICATIONS ==========');
// Get full notification data from original
const notifData = await op.evaluate(() => fetch('/api/notifications/').then(r => r.json()));
console.log('ORIG notifications count:', notifData.length || notifData.data?.length || 0);
const notifs = notifData.data || notifData;
notifs.forEach((n, i) => {
  console.log(`\n  Notif ${i}:`);
  console.log(`    id: ${n.id}`);
  console.log(`    type: ${n.type}`);
  console.log(`    title: ${n.title}`);
  console.log(`    text: ${(n.text || n.data?.text || '').slice(0, 100)}`);
  console.log(`    time: ${n.time}`);
  console.log(`    read: ${n.read_at || n.readAt || 'not read'}`);
  console.log(`    data: ${JSON.stringify(n.data).slice(0, 200)}`);
});

// Check notification types
const notifTypes = [...new Set(notifs.map(n => n.type))];
console.log('\n  Notification types:', notifTypes.join(', '));

// Check WebSocket events for notifications
console.log('\n  Checking notification endpoints...');
const endpoints = [
  '/api/notifications/',
  '/api/notifications/unread-count',
  '/api/notifications/types',
  '/api/notifications/settings',
];
for (const ep of endpoints) {
  const resp = await op.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, t: t.slice(0, 200)}))).catch(e => ({error: e.message})), ORIG + ep);
  console.log(`  ${ep}: ${resp.s} ${resp.t?.slice(0, 100)}`);
}

await browser.close();
console.log('\n========== DEEP INVESTIGATION DONE ==========');
