import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email, pass) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', pass);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(6000);
  return page;
}

const orig = await login('https://astra.skillstrainer.ru', 'vserzhantov@astralinux.ru', 'Germany2026!');
const clone = await login('https://176.108.250.112:3360', 'vserzhantov@astralinux.ru', 'Germany2026!');

const endpoints = [
  '/api/tours/championship',
  '/api/games/my/summary',
  '/api/programs/my',
  '/api/quizzes/my',
  '/api/statistics/played-competencies',
  '/api/scenarios/library?excludeUpcoming=1&limit=50',
];

for (const ep of endpoints) {
  const o = await orig.evaluate(u => fetch(u).then(r => r.text()).catch(e => 'ERR:'+e), ep).catch(() => 'ERR');
  const c = await clone.evaluate(u => fetch(u).then(r => r.text()).catch(e => 'ERR:'+e), ep).catch(() => 'ERR');
  console.log(`\n${ep}`);
  console.log(`  ORIG: ${o.slice(0, 200)}`);
  console.log(`  CLONE: ${c.slice(0, 200)}`);
}

await browser.close();
