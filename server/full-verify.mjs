import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
const EMAIL = 'vserzhantov@astralinux.ru';
const PASS = 'Germany2026!';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASS);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return { ctx, page };
}

async function getText(page, sel = 'main') {
  return page.evaluate(s => document.querySelector(s)?.textContent?.trim() || '', sel);
}

const routes = [
  { path: '/dashboard', name: 'Dashboard' },
  { path: '/progress', name: 'Progress' },
  { path: '/games', name: 'Games' },
  { path: '/games/detail/01a26436-38cf-7386-9243-904633aff01d', name: 'GameDetail' },
  { path: '/sessions', name: 'Sessions' },
  { path: '/notifications', name: 'Notifications' },
  { path: '/help-center', name: 'HelpCenter' },
];

console.log('=== PLAYER PAGES ===');
const origP = await login(ORIG);
const cloneP = await login(CLONE);

for (const r of routes) {
  await origP.page.goto(ORIG + r.path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await origP.page.waitForTimeout(3000);
  const origText = await getText(origP.page);
  
  await cloneP.page.goto(CLONE + r.path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cloneP.page.waitForTimeout(3000);
  const cloneText = await getText(cloneP.page);
  
  const origLen = origText.length;
  const cloneLen = cloneText.length;
  const match = origLen > 100 && cloneLen > 100;
  const ratio = Math.min(origLen, cloneLen) / Math.max(origLen, cloneLen);
  console.log(`${r.name.padEnd(14)} orig=${String(origLen).padStart(6)} clone=${String(cloneLen).padStart(6)} ratio=${ratio.toFixed(2)} ${match ? 'OK' : 'EMPTY'}`);
}

// Manager pages
console.log('\n=== MANAGER PAGES ===');
const MGR_EMAIL = 'ddobrianskaia@astralinux.ru';
async function loginMgr(base) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', MGR_EMAIL);
  await page.fill('input[type="password"]', PASS);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return { ctx, page };
}

const mgrRoutes = [
  { path: '/dashboard', name: 'Dashboard' },
  { path: '/users', name: 'Users' },
  { path: '/scenarios', name: 'Scenarios' },
  { path: '/competences', name: 'Competences' },
  { path: '/analytics', name: 'Analytics' },
  { path: '/progress', name: 'Progress' },
  { path: '/notifications', name: 'Notifications' },
];

const origM = await loginMgr(ORIG);
const cloneM = await loginMgr(CLONE);

for (const r of mgrRoutes) {
  await origM.page.goto(ORIG + r.path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await origM.page.waitForTimeout(3000);
  const origText = await getText(origM.page);
  
  await cloneM.page.goto(CLONE + r.path, { waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
  await cloneM.page.waitForTimeout(3000);
  const cloneText = await getText(cloneM.page);
  
  const origLen = origText.length;
  const cloneLen = cloneText.length;
  const match = origLen > 100 && cloneLen > 100;
  const ratio = Math.min(origLen, cloneLen) / Math.max(origLen, cloneLen);
  console.log(`${r.name.padEnd(14)} orig=${String(origLen).padStart(6)} clone=${String(cloneLen).padStart(6)} ratio=${ratio.toFixed(2)} ${match ? 'OK' : 'EMPTY'}`);
}

// Key content checks
console.log('\n=== KEY CONTENT CHECKS ===');
await cloneP.page.goto(CLONE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await cloneP.page.waitForTimeout(5000);
let t = await getText(cloneP.page);
console.log('Progress has "3,8":', t.includes('3,8'));
console.log('Progress has "низкий":', t.includes('низкий'));
console.log('Progress has "Сильнее всего":', t.includes('Сильнее всего'));
console.log('Progress has "Над чем поработать":', t.includes('Над чем поработать'));

await cloneP.page.goto(CLONE + '/games/detail/01a26436-38cf-7386-9243-904633aff01d', { waitUntil: 'networkidle', timeout: 10000 });
await cloneP.page.waitForTimeout(5000);
t = await getText(cloneP.page);
console.log('Detail has "Егор":', t.includes('Егор'));
console.log('Detail has "3,8":', t.includes('3,8'));
console.log('Detail has "Комментарии":', t.includes('Комментарии'));
console.log('Detail has "Расшифровка":', t.includes('Расшифровка'));
console.log('Detail has "Лучше всего":', t.includes('Лучше всего'));

await browser.close();
console.log('\n=== DONE ===');
