import { chromium } from 'playwright';
const BASE = 'https://176.108.250.112:3360';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(BASE + '/login', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(2000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(6000);

// Check Progress page
console.log('=== Progress page ===');
await page.goto(BASE + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

const progressText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 500) || '');
console.log('Text:', progressText);

// Check API
const pc = await page.evaluate(() => fetch('/api/statistics/played-competencies').then(r => r.json()));
console.log('\nplayed-competencies:', JSON.stringify(pc));

const hist = await page.evaluate(() => fetch('/api/games/my/history').then(r => r.json()));
console.log('history games:', hist.data?.length || 0);
if (hist.data?.[0]) {
  console.log('  first game:', hist.data[0].game?.scenario?.title, 'score:', hist.data[0].game?.score?.value);
}

// Check if progress shows data or empty state
const isEmpty = progressText.includes('После первой сессии');
const hasData = progressText.includes('ОС Asrta') || progressText.includes('3,8') || progressText.includes('низкий');
console.log('\nEmpty state:', isEmpty);
console.log('Has data:', hasData);

await page.screenshot({ path: 'docs/screenshots/verify-progress.png', fullPage: true });

// Check Game Detail page
console.log('\n=== Game Detail ===');
const gameId = '01a26436-38cf-7386-9243-904633aff01d';
await page.goto(`${BASE}/games/detail/${gameId}`, { waitUntil: 'networkidle', timeout: 10000 });
await page.waitForTimeout(5000);

const detailText = await page.evaluate(() => document.querySelector('main')?.textContent?.trim().slice(0, 800) || '');
console.log('Detail URL:', page.url());
console.log('Detail text:', detailText);

// Check evaluations API
const evals = await page.evaluate(id => fetch(`/api/evaluations/${id}`).then(r => r.json()).catch(e => null), gameId);
if (evals) {
  console.log('\nEvaluations:');
  for (const e of evals) {
    console.log(`  Author: ${e.authorFullname} (${e.authorType})`);
    for (const ep of e.evaluationsByPlayer || []) {
      console.log(`    Player: ${ep.playerFullname}`);
      for (const ev of ep.evaluations || []) {
        console.log(`      Skill: ${ev.skillId?.slice(0, 8)}, Score: ${ev.score}, Text: ${ev.text?.slice(0, 60)}`);
      }
    }
  }
} else {
  console.log('Evaluations: null');
}

// Check skills API
const skills = await page.evaluate(() => fetch('/api/skills/01a2642b-fd38-7172-afc4-979e3fb5e946/all').then(r => r.json()).catch(e => null));
if (skills) {
  console.log('\nSkills:', skills.length || (Array.isArray(skills) ? skills.length : 'not array'));
  if (Array.isArray(skills)) {
    for (const s of skills) {
      console.log(`  ${s.title} (id: ${s.id?.slice(0, 8)})`);
    }
  }
}

await page.screenshot({ path: 'docs/screenshots/verify-game-detail.png', fullPage: true });

await browser.close();
