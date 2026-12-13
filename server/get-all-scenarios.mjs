import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
const page = await ctx.newPage();
await page.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForTimeout(3000);
await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
await page.fill('input[type="password"]', 'Germany2026!');
await page.click('button[type="submit"]');
await page.waitForTimeout(8000);

const games = await page.evaluate(() => fetch('/api/games/my?perPage=20').then(r => r.json()));
console.log(`Player games: ${games.data.length}`);
for (const g of games.data) {
  console.log(`  ${g.id} -> ${g.scenario.title} (status: ${g.status})`);
}

const screens = {};
for (const g of games.data) {
  try {
    const screen = await page.evaluate(id => fetch('/api/voice-agent/session-screen/' + id).then(r => r.json()), g.id);
    screens[g.scenario.id] = screen;
    console.log(`\n  Session-screen for "${g.scenario.title}":`);
    console.log(`    title: ${screen.title}`);
    console.log(`    competence: ${screen.competence}`);
    console.log(`    interlocutor: ${screen.interlocutor?.name}`);
    console.log(`    description len: ${JSON.stringify(screen.description).length}`);
    const fname = `data/reference/session-screen-scenario-${g.scenario.id}.json`;
    writeFileSync(fname, JSON.stringify(screen));
    console.log(`    Saved: ${fname}`);
  } catch(e) {
    console.log(`  Error for ${g.id}: ${e.message}`);
  }
}

const staff = await page.evaluate(() => fetch('/api/games/staff?perPage=20').then(r => r.json()).catch(() => null));
if (staff?.data) {
  console.log(`\nStaff games: ${staff.data.length}`);
  for (const g of staff.data) {
    if (screens[g.scenario?.id]) continue;
    try {
      const screen = await page.evaluate(id => fetch('/api/voice-agent/session-screen/' + id).then(r => r.json()), g.id);
      screens[g.scenario.id] = screen;
      console.log(`  ${g.id} -> ${g.scenario?.title}`);
      console.log(`    title: ${screen.title}, competence: ${screen.competence}`);
      const fname = `data/reference/session-screen-scenario-${g.scenario.id}.json`;
      writeFileSync(fname, JSON.stringify(screen));
      console.log(`    Saved: ${fname}`);
    } catch(e) {}
  }
}

console.log(`\nTotal unique scenarios: ${Object.keys(screens).length}`);
await browser.close();
