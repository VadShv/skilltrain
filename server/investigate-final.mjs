import { chromium } from 'playwright';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';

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

// ============ 1. Download scenario images ============
console.log('========== 1. DOWNLOAD IMAGES ==========');
mkdirSync('data/reference/images', { recursive: true });
const scenarioIds = ['01a263fd-cd49-73c7-aa5f-afb012ecd5ad', '01a263fe-1b91-7343-ae9e-fde1ada48ab6'];
const variants = ['card', 'banner'];
for (const id of scenarioIds) {
  for (const variant of variants) {
    const buf = await op.evaluate(({id, variant}) => 
      fetch(`/api/scenarios/image/${id}?variant=${variant}`)
        .then(r => r.arrayBuffer())
        .then(b => Array.from(new Uint8Array(b)))
        .catch(e => null), {id, variant});
    if (buf) {
      const arr = Buffer.from(buf);
      const path = `data/reference/images/${id}_${variant}.webp`;
      writeFileSync(path, arr);
      console.log(`  Saved ${path} (${arr.length} bytes)`);
    }
  }
}

// Check all scenario IDs from library
const libResp = await op.evaluate(() => fetch('/api/scenarios/library?excludeUpcoming=1').then(r => r.json()));
const allIds = [...new Set(libResp.data?.map(s => s.id) || [])];
console.log('\n  All scenario IDs from library:', allIds.length);
for (const id of allIds) {
  for (const variant of ['card', 'banner']) {
    const status = await op.evaluate(({id, variant}) => 
      fetch(`/api/scenarios/image/${id}?variant=${variant}`).then(r => r.status).catch(() => 0), {id, variant});
    if (status === 200) {
      const buf = await op.evaluate(({id, variant}) => 
        fetch(`/api/scenarios/image/${id}?variant=${variant}`)
          .then(r => r.arrayBuffer()).then(b => Array.from(new Uint8Array(b))), {id, variant});
      const arr = Buffer.from(buf);
      writeFileSync(`data/reference/images/${id}_${variant}.webp`, arr);
      console.log(`  Saved ${id}_${variant}.webp (${arr.length} bytes)`);
    }
  }
}

// ============ 2. Dashboard: compare API responses ============
console.log('\n========== 2. DASHBOARD API COMPARE ==========');
const dashApis = [
  '/api/games/my/summary',
  '/api/statistics/played-competencies',
  '/api/scenarios/library?excludeUpcoming=1',
  '/api/games/my?statuses[]=time_scheduling&statuses[]=waiting_for_start&statuses[]=in_progress&statuses[]=protocol_approval&sort=next&perPage=4&excludeProgramSteps=1',
  '/api/statistics/competence-progress?competenceId=01a2642c-b989-7146-a6ec-0ec78e292c4b&period=3m',
  '/api/tours/championship',
];
for (const api of dashApis) {
  const orig = await op.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, t: t.slice(0, 200)}))), ORIG + api);
  const clone = await cp.evaluate(u => fetch(u).then(r => r.text().then(t => ({s: r.status, t: t.slice(0, 200)}))), CLONE + api);
  const match = orig.s === clone.s && orig.t === clone.t;
  console.log(`\n  ${api.split('?')[0]}:`);
  console.log(`    ORIG:  ${orig.s} ${orig.t?.slice(0, 150)}`);
  console.log(`    CLONE: ${clone.s} ${clone.t?.slice(0, 150)}`);
  console.log(`    ${match ? 'MATCH' : 'DIFF'}`);
}

// ============ 3. English: check session page and more ============
console.log('\n========== 3. ENGLISH TEXT (ALL PAGES) ==========');
const allPages = [
  ['/dashboards/player', 'Dashboard'],
  ['/games/list', 'Library'],
  ['/games/my', 'MyGames'],
  ['/progress', 'Progress'],
  ['/games/detail/01a26436-38cf-7386-9243-904633aff01d', 'GameDetail'],
  ['/games/session/01a26436-3843-71e5-b6f7-0976ded87ec7', 'Session'],
  ['/games/tours', 'Tours'],
  ['/games/ai-study-chat', 'AIChat'],
  ['/faq/list', 'FAQ'],
];

for (const [path, name] of allPages) {
  await cp.goto(CLONE + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cp.waitForTimeout(4000);
  const result = await cp.evaluate(() => {
    const elements = [...document.querySelectorAll('button, a, [role=button], .btn, [class*=button], span, div')];
    const engEls = [];
    for (const e of elements) {
      const t = e.textContent?.trim();
      if (!t || t.length > 30 || t.length < 2) continue;
      // Direct text only (no child elements)
      if (e.children.length > 0) continue;
      if (/[a-zA-Z]{3,}/.test(t) && !/[а-яА-Я]/.test(t)) {
        engEls.push(t);
      }
    }
    return [...new Set(engEls)];
  });
  if (result.length > 0) {
    console.log(`\n  ${name} (${path}):`);
    console.log(`    English: ${result.join(', ')}`);
  }
}

// Check original for same
console.log('\n  --- ORIGINAL ---');
for (const [path, name] of allPages) {
  await op.goto(ORIG + path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await op.waitForTimeout(4000);
  const result = await op.evaluate(() => {
    const elements = [...document.querySelectorAll('button, a, [role=button], .btn, [class*=button], span, div')];
    const engEls = [];
    for (const e of elements) {
      const t = e.textContent?.trim();
      if (!t || t.length > 30 || t.length < 2) continue;
      if (e.children.length > 0) continue;
      if (/[a-zA-Z]{3,}/.test(t) && !/[а-яА-Я]/.test(t)) engEls.push(t);
    }
    return [...new Set(engEls)];
  });
  if (result.length > 0) {
    console.log(`\n  ${name} (${path}):`);
    console.log(`    English: ${result.join(', ')}`);
  }
}

// ============ 4. Notifications: full data ============
console.log('\n========== 4. NOTIFICATIONS FULL DATA ==========');
const notifFull = await op.evaluate(() => fetch('/api/notifications/').then(r => r.text()));
writeFileSync('data/reference/notifications.json', notifFull);
const notifs = JSON.parse(notifFull);
const notifArr = notifs.data || notifs;
console.log('Total notifications:', notifArr.length);
notifArr.forEach((n, i) => {
  console.log(`\n  [${i}] id=${n.id}`);
  console.log(`      type=${n.type}`);
  console.log(`      title=${n.title}`);
  console.log(`      text=${(n.text || '').slice(0, 150)}`);
  console.log(`      time=${n.time || n.created_at}`);
  console.log(`      read_at=${n.read_at || 'null'}`);
  console.log(`      data=${JSON.stringify(n.data)}`);
});

// Check clone notifications
const cloneNotif = await cp.evaluate(() => fetch('/api/notifications/').then(r => r.json()));
console.log('\n  Clone notifications:', JSON.stringify(cloneNotif).slice(0, 100));

// Check what notification endpoints exist
console.log('\n  Notification endpoints on original:');
for (const ep of ['/api/notifications/', '/api/notifications/unread-count', '/api/notifications/settings']) {
  const r = await op.evaluate(u => fetch(u).then(r => ({s: r.status, t: r.headers.get('content-type')})), ORIG + ep);
  console.log(`    ${ep}: ${r.s} ${r.t}`);
}

await browser.close();
console.log('\n========== DONE ==========');
