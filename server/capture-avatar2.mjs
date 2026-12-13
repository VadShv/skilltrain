import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const AVATAR_ID = '01a18ca0-7446-71b7-ba3a-33cf449af131';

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
  console.log('✅ Logged in');
  
  const dir = `data/files/loop-avatars/${AVATAR_ID}/v1`;
  mkdirSync(dir, { recursive: true });
  
  // Try API endpoints for loop-avatar files
  const urls = [
    { name: 'transitions.json', url: `${ORIG}/api/voice-agent/loop-avatars/${AVATAR_ID}/v1/transitions.json` },
    { name: 'talk.mp4', url: `${ORIG}/api/voice-agent/loop-avatars/${AVATAR_ID}/v1/talk.mp4` },
    { name: 'poster.jpg', url: `${ORIG}/api/voice-agent/loop-avatars/${AVATAR_ID}/v1/poster.jpg` },
  ];
  
  for (const { name, url } of urls) {
    try {
      const resp = await page.request.get(url);
      const status = resp.status();
      if (status === 200) {
        const buf = await resp.body();
        writeFileSync(`${dir}/${name}`, buf);
        console.log(`✅ ${name}: ${buf.length} bytes`);
      } else {
        console.log(`⚠️ ${name}: ${status}`);
      }
    } catch (e) { console.log(`⚠️ ${name}: ${e.message.slice(0, 50)}`); }
  }
  
  // Also try /api/loop-avatars/:id/v1/ pattern
  for (const { name, url } of urls) {
    const altUrl = url.replace('/api/voice-agent/loop-avatars/', '/api/loop-avatars/');
    try {
      const resp = await page.request.get(altUrl);
      const status = resp.status();
      if (status === 200) {
        const buf = await resp.body();
        if (buf.length > 100) {
          writeFileSync(`${dir}/${name}`, buf);
          console.log(`✅ ${name} (alt): ${buf.length} bytes`);
        }
      }
    } catch {}
  }
  
  await browser.close();
}

main().catch(console.error);
