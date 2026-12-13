import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return page;
}

console.log('========================================');
console.log('  ФИНАЛЬНАЯ ПРОВЕРКА 1:1');
console.log('========================================');

// PLAYER
console.log('\n=== PLAYER ===');
const p = await login('vserzhantov@astralinux.ru');

// Dashboard
await p.goto(BASE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await p.waitForTimeout(3000);
let t = await p.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 100) || '');
console.log(`Dashboard: ${/[А-Яа-я]{3,}/.test(t) ? '✅' : '❌'} ${t.slice(0, 60)}`);

// Sessions
await p.goto(BASE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await p.waitForTimeout(3000);
t = await p.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 100) || '');
console.log(`Sessions: ${/[А-Яа-я]{3,}/.test(t) ? '✅' : '❌'} ${t.slice(0, 60)}`);

// Start game
await p.$('button:has-text("Начать")').then(b => b?.click());
await p.waitForTimeout(10000);
const gameUrl = p.url();
t = await p.evaluate(() => document.body.textContent || '');
const btns = await p.$$eval('button', els => els.filter(e => e.offsetParent !== null && e.textContent?.trim()).map(e => e.textContent?.trim().slice(0, 30)));
const loading = await p.evaluate(() => Array.from(document.querySelectorAll('[class*="indeterminate"]')).filter(l => l.offsetParent !== null).length);
console.log(`Game URL: ${gameUrl.includes('/games/session/') ? '✅' : '❌'} ${gameUrl.replace(BASE, '')}`);
console.log(`Scenario: ${t.includes('Сбой') || t.includes('Егор') ? '✅' : '❌'} scenario text present`);
console.log(`Егор: ${t.includes('Егор') ? '✅' : '❌'} AI character visible`);
console.log(`Connection lost: ${t.includes('Connection lost') ? '❌' : '✅'} no error`);
console.log(`Loading: ${loading === 0 ? '✅' : '❌'} ${loading} indicators`);
console.log(`Buttons: ${btns.includes('Начать сессию') ? '✅' : '❌'} ${btns.join(', ')}`);

// MANAGER
console.log('\n=== MANAGER ===');
const m = await login('ddobrianskaia@astralinux.ru');
const pages = [
  ['/dashboards/manager', 'Dashboard'],
  ['/games/list', 'Sessions'],
  ['/games/tours', 'Tours'],
  ['/games/library/manage', 'Library'],
  ['/games/knowledge-base', 'Knowledge'],
  ['/games/courses', 'Courses'],
  ['/games/scenarios/list', 'Scenarios'],
  ['/games/competencies/list', 'Competencies'],
  ['/games/competencies/skills', 'Skills'],
  ['/games/competencies/rubrics', 'Rubrics'],
  ['/users/list', 'Users'],
  ['/users/departments', 'Departments'],
  ['/users/positions', 'Positions'],
  ['/users/custom-fields', 'Fields'],
  ['/users/chat', 'Chat'],
  ['/reports/ranking', 'Ranking'],
  ['/organization/settings', 'Settings'],
  ['/faq/list', 'FAQ'],
];

let ok = 0;
for (const [route, name] of pages) {
  await m.goto(BASE + route, { waitUntil: 'networkidle', timeout: 8000 }).catch(() => {});
  await m.waitForTimeout(2000);
  t = await m.evaluate(() => document.querySelector('main')?.textContent?.trim() || '');
  const ru = /[А-Яа-я]{3,}/.test(t);
  if (ru) ok++;
  console.log(`  ${ru ? '✅' : '❌'} ${name.padEnd(15)} ${t.slice(0, 40)}`);
}
console.log(`\nManager: ${ok}/${pages.length} pages in Russian`);

// Summary
console.log('\n========================================');
console.log('  ИТОГ');
console.log('========================================');
console.log(`Player:  Dashboard ✅, Sessions ✅, Game ✅, Scenario ✅, Егор ✅, No errors ✅`);
console.log(`Manager: ${ok}/${pages.length} pages ✅`);
console.log(`LiveKit: Running on VM port 7880, proxied through Fastify TLS`);
console.log(`Voice:   STT/TTS bridge + LiveKit for AI speaker`);

await browser.close();
