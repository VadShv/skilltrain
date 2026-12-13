import { chromium } from 'playwright';
import { writeFileSync, existsSync } from 'fs';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(3000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

function saveRef(path, data) {
  const fname = `data/reference/${path.replace(/^\//, '').replace(/\?.*$/, '').replace(/\//g, '__')}.json`;
  writeFileSync(fname, typeof data === 'string' ? data : JSON.stringify(data));
  console.log(`  Saved: ${fname}`);
}

// 1. played-competencies
console.log('=== played-competencies ===');
const pc = await page.evaluate(() => fetch('/api/statistics/played-competencies').then(r => r.json()));
console.log(JSON.stringify(pc, null, 2));
saveRef('/api/statistics/played-competencies', pc);

// 2. games/my/history — completed games with scores
console.log('\n=== games/my/history ===');
const history = await page.evaluate(() => fetch('/api/games/my/history').then(r => r.json()));
console.log(`Games: ${history.data?.length || 0}`);
for (const g of history.data || []) {
  console.log(`  ${g.game?.id} -> ${g.game?.scenario?.title} (score: ${g.game?.score?.value})`);
}
saveRef('/api/games/my/history', history);

// 3. For each completed game, get evaluations + skills + detail
const completedGames = (history.data || []).filter(g => g.game?.status === 'completed');
for (const item of completedGames) {
  const gameId = item.game.id;
  const scenarioId = item.game.scenario.id;
  console.log(`\n=== Game ${gameId} (${item.game.scenario.title}) ===`);

  // evaluations
  const evals = await page.evaluate(id => fetch(`/api/evaluations/${id}`).then(r => r.json()).catch(e => null), gameId);
  if (evals) {
    console.log(`  evaluations: ${evals.length} authors`);
    for (const e of evals) {
      console.log(`    author: ${e.authorFullname} (${e.authorType})`);
      for (const ep of e.evaluationsByPlayer || []) {
        console.log(`      player: ${ep.playerFullname}, evaluations: ${ep.evaluations?.length}`);
        for (const ev of ep.evaluations || []) {
          console.log(`        skill: ${ev.skillId}, score: ${ev.score}, text: ${ev.text?.slice(0, 60)}`);
        }
      }
    }
    saveRef(`/api/evaluations/${gameId}`, evals);
  }

  // evaluation get-requests
  const reqs = await page.evaluate(id => fetch(`/api/evaluations/${id}/get-requests`).then(r => r.json()).catch(e => null), gameId);
  if (reqs) { saveRef(`/api/evaluations/${gameId}/get-requests`, reqs); }

  // video-comments
  const vc = await page.evaluate(id => fetch(`/api/evaluations/${id}/video-comments`).then(r => r.json()).catch(e => null), gameId);
  if (vc) { saveRef(`/api/evaluations/${gameId}/video-comments`, vc); }

  // skills for scenario
  const skills = await page.evaluate(sid => fetch(`/api/skills/${sid}/all`).then(r => r.json()).catch(e => null), scenarioId);
  if (skills) {
    console.log(`  skills: ${JSON.stringify(skills).slice(0, 200)}`);
    saveRef(`/api/skills/${scenarioId}/all`, skills);
  }

  // game detail
  const detail = await page.evaluate(id => fetch(`/api/games/${id}`).then(r => r.json()).catch(e => null), gameId);
  if (detail) { saveRef(`/api/games/${gameId}`, detail); }

  // game description
  const desc = await page.evaluate(id => fetch(`/api/games/${id}/description`).then(r => r.json()).catch(e => null), gameId);
  if (desc) { saveRef(`/api/games/${gameId}/description`, desc); }

  // game poster
  const poster = await page.evaluate(id => fetch(`/api/games/${id}/poster`).then(r => r.json()).catch(e => null), gameId);
  if (poster) { saveRef(`/api/games/${gameId}/poster`, poster); }

  // voice-agent game-history
  const vh = await page.evaluate(id => fetch(`/api/voice-agent/game-history/${id}`).then(r => r.json()).catch(e => null), gameId);
  if (vh) { saveRef(`/api/voice-agent/game-history/${gameId}`, vh); }

  // voice-agent game-state
  const gs = await page.evaluate(id => fetch(`/api/voice-agent/game-state/${id}`).then(r => r.json()).catch(e => null), gameId);
  if (gs) { saveRef(`/api/voice-agent/game-state/${gameId}`, gs); }

  // participant-protocol
  const pp = await page.evaluate(id => fetch(`/api/game-results/${id}/participant-protocol`).then(r => r.json()).catch(e => null), gameId);
  if (pp !== null) { saveRef(`/api/game-results/${gameId}/participant-protocol`, pp); }
}

// 4. ai-chat/debrief-sources
console.log('\n=== debrief-sources ===');
const ds = await page.evaluate(() => fetch('/api/ai-chat/debrief-sources').then(r => r.json()).catch(e => null));
if (ds) { console.log(JSON.stringify(ds).slice(0, 200)); saveRef('/api/ai-chat/debrief-sources', ds); }

// 5. statistics/get-player-summary
const ps = await page.evaluate(() => fetch('/api/statistics/get-player-summary').then(r => r.json()).catch(e => null));
if (ps) { saveRef('/api/statistics/get-player-summary', ps); }

// 6. statistics/reports
const sr = await page.evaluate(() => fetch('/api/statistics/reports').then(r => r.json()).catch(e => null));
if (sr) { saveRef('/api/statistics/reports', sr); }

console.log('\nDone!');
await browser.close();
