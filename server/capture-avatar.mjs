import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  
  const page = await context.newPage();
  await page.goto(`${ORIG}/login`, { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(4000);
  console.log('✅ Logged in as player');
  
  // Get game ID
  await page.goto(`${ORIG}/api/games/my`, { waitUntil: 'domcontentloaded', timeout: 10000 });
  const games = JSON.parse(await page.textContent('body'));
  const gameId = games.data?.[0]?.id;
  console.log('Game ID:', gameId);
  
  if (!gameId) { await browser.close(); return; }
  
  // Get fresh avatar URL
  await page.goto(`${ORIG}/api/voice-agent/ai-profile-settings/${gameId}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
  const aiData = JSON.parse(await page.textContent('body'));
  const avatarUrl = aiData.settings?.avatar_url;
  console.log('Fresh avatar URL:', avatarUrl?.slice(0, 80) + '...');
  
  if (avatarUrl) {
    // Use page.request to download files (shares cookies/session)
    const dir = 'data/files/loop-avatars/01a18ca0-7446-71b7-ba3a-33cf449af131/v1';
    mkdirSync(dir, { recursive: true });
    
    // Download poster.jpg
    try {
      const posterResp = await page.request.get(avatarUrl);
      const posterStatus = posterResp.status();
      if (posterStatus === 200) {
        const posterBuf = await posterResp.body();
        writeFileSync(`${dir}/poster.jpg`, posterBuf);
        console.log(`✅ poster.jpg: ${posterBuf.length} bytes`);
      } else {
        console.log(`⚠️ poster.jpg: ${posterStatus}`);
      }
    } catch (e) { console.log('⚠️ poster:', e.message.slice(0, 50)); }
    
    // Download talk.mp4
    try {
      const talkUrl = avatarUrl.replace('poster.jpg', 'talk.mp4');
      const talkResp = await page.request.get(talkUrl);
      const talkStatus = talkResp.status();
      if (talkStatus === 200) {
        const talkBuf = await talkResp.body();
        writeFileSync(`${dir}/talk.mp4`, talkBuf);
        console.log(`✅ talk.mp4: ${talkBuf.length} bytes`);
      } else {
        console.log(`⚠️ talk.mp4: ${talkStatus}`);
      }
    } catch (e) { console.log('⚠️ talk.mp4:', e.message.slice(0, 50)); }
    
    // Download transitions.json
    try {
      const transUrl = avatarUrl.replace('poster.jpg', 'transitions.json');
      const transResp = await page.request.get(transUrl);
      const transStatus = transResp.status();
      if (transStatus === 200) {
        const transBuf = await transResp.body();
        writeFileSync(`${dir}/transitions.json`, transBuf);
        console.log(`✅ transitions.json: ${transBuf.length} bytes`);
      } else {
        console.log(`⚠️ transitions.json: ${transStatus}`);
      }
    } catch (e) { console.log('⚠️ transitions:', e.message.slice(0, 50)); }
  }
  
  await browser.close();
}

main().catch(console.error);
