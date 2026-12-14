import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';

const ORIG = 'https://astra.skillstrainer.ru';
const CLONE = 'https://176.108.250.112:3360';
mkdirSync('docs/screenshots/investigate', { recursive: true });

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });

async function login(base, email) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const failedImages = [];
  const allImages = [];
  page.on('response', r => {
    if (r.url().match(/\.(png|jpg|jpeg|svg|webp|gif)/i)) {
      allImages.push({ url: r.url().replace(base, ''), status: r.status() });
      if (r.status() >= 400) failedImages.push(r.url().replace(base, ''));
    }
  });
  await page.goto(base + '/login', { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', 'Germany2026!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(8000);
  return { page, ctx, failedImages, allImages };
}

// ============ PLAYER: Dashboard ============
console.log('========== PLAYER DASHBOARD ==========');
const origP = await login(ORIG, 'vserzhantov@astralinux.ru');
const cloneP = await login(CLONE, 'vserzhantov@astralinux.ru');

// Dashboard
for (const [page, label, base] of [[origP.page, 'ORIG', ORIG], [cloneP.page, 'CLONE', CLONE]]) {
  await page.goto(base + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  const text = await page.evaluate(() => document.body?.innerText || '');
  
  // Check for English text
  const englishWords = ['Start', 'Practice', 'skill', 'Continue', 'Login', 'Register', 'Settings', 'Profile', 'Dashboard', 'Home', 'About', 'Search'];
  const found = englishWords.filter(w => text.includes(w));
  
  // Check for 10-point scale
  const has10Scale = text.includes('из 10') || text.includes('/ 10') || text.includes('10 бал');
  
  // Check for progress/score
  const hasScore = text.includes('3,8') || text.includes('3.8') || text.includes('оценк');
  
  console.log(`\n${label} Dashboard:`);
  console.log(`  English words found: ${found.join(', ') || 'NONE'}`);
  console.log(`  Has 10-point scale: ${has10Scale}`);
  console.log(`  Has score: ${hasScore}`);
  console.log(`  Text length: ${text.length}`);
  
  // Get all buttons text
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button, a.btn, [role=button]')].map(b => b.textContent?.trim()).filter(t => t && t.length < 50));
  const engButtons = buttons.filter(b => /[A-Z][a-z]/.test(b) && !b.match(/[а-яА-Я]/));
  console.log(`  English buttons: ${engButtons.join(', ') || 'NONE'}`);
  
  // Get nav items
  const navItems = await page.evaluate(() => [...document.querySelectorAll('nav a, .nav-item, [class*=nav] a')].map(a => a.textContent?.trim()).filter(t => t && t.length < 30));
  const engNav = navItems.filter(n => /[A-Z][a-z]/.test(n) && !n.match(/[а-яА-Я]/));
  console.log(`  English nav: ${engNav.join(', ') || 'NONE'}`);
  console.log(`  All nav: ${navItems.join(' | ')}`);
}

// Screenshots
await origP.page.goto(ORIG + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await origP.page.waitForTimeout(5000);
await origP.page.screenshot({ path: 'docs/screenshots/investigate/orig-dashboard.png', fullPage: true });

await cloneP.page.goto(CLONE + '/dashboards/player', { waitUntil: 'networkidle', timeout: 10000 });
await cloneP.page.waitForTimeout(5000);
await cloneP.page.screenshot({ path: 'docs/screenshots/investigate/clone-dashboard.png', fullPage: true });

// ============ LIBRARY ============
console.log('\n========== LIBRARY / GAMES LIST ==========');
for (const [page, label, base, ctx_obj] of [[origP.page, 'ORIG', ORIG, origP], [cloneP.page, 'CLONE', CLONE, cloneP]]) {
  const imgs = [];
  page.on('response', r => {
    if (r.url().match(/\.(png|jpg|jpeg|svg|webp|gif)/i) && r.status() >= 400) {
      imgs.push(r.url().replace(base, ''));
    }
  });
  await page.goto(base + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  
  // Check images
  const imgInfo = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    return imgs.map(i => ({ src: i.src, alt: i.alt, w: i.naturalWidth, h: i.naturalHeight, complete: i.complete })).filter(i => i.src && !i.src.includes('data:'));
  });
  const brokenImgs = imgInfo.filter(i => !i.complete || (i.w === 0 && i.h === 0));
  
  console.log(`\n${label} Library:`);
  console.log(`  Total images: ${imgInfo.length}`);
  console.log(`  Broken images: ${brokenImgs.length}`);
  brokenImgs.slice(0, 10).forEach(i => console.log(`    ${i.src.replace(base, '').slice(0, 80)} alt="${i.alt}"`));
  
  // Check for case/scenario cards
  const cards = await page.evaluate(() => document.querySelectorAll('[class*=card], [class*=item], [class*=case]').length);
  console.log(`  Cards/items: ${cards}`);
  
  // English text
  const text = await page.evaluate(() => document.body?.innerText || '');
  const englishWords = ['Start', 'Practice', 'skill', 'Continue', 'Play', 'Begin', 'Launch'];
  const found = englishWords.filter(w => text.includes(w));
  console.log(`  English words: ${found.join(', ') || 'NONE'}`);
  
  // Buttons
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button, a.btn, [role=button]')].map(b => b.textContent?.trim()).filter(t => t && t.length < 50));
  const engButtons = [...new Set(buttons.filter(b => /[A-Z][a-z]/.test(b) && !b.match(/[а-яА-Я]/)))];
  console.log(`  English buttons: ${engButtons.join(', ') || 'NONE'}`);
  
  if (imgs.length > 0) console.log(`  Failed image requests: ${imgs.length}`);
}

await origP.page.goto(ORIG + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await origP.page.waitForTimeout(5000);
await origP.page.screenshot({ path: 'docs/screenshots/investigate/orig-library.png', fullPage: true });

await cloneP.page.goto(CLONE + '/games/list', { waitUntil: 'networkidle', timeout: 10000 });
await cloneP.page.waitForTimeout(5000);
await cloneP.page.screenshot({ path: 'docs/screenshots/investigate/clone-library.png', fullPage: true });

// ============ NOTIFICATIONS ============
console.log('\n========== NOTIFICATIONS ==========');
for (const [page, label, base] of [[origP.page, 'ORIG', ORIG], [cloneP.page, 'CLONE', CLONE]]) {
  // Check notifications API
  const notifResp = await page.evaluate(() => 
    fetch('/api/notifications/').then(r => r.json()).catch(e => ({error: e.message}))
  );
  console.log(`\n${label} Notifications:`);
  if (notifResp.data) {
    console.log(`  Count: ${notifResp.data.length}`);
    notifResp.data.slice(0, 5).forEach(n => {
      console.log(`    type=${n.type || n.notification_type || '?'} text="${(n.text || n.message || n.data?.text || JSON.stringify(n)).slice(0, 100)}"`);
    });
  } else {
    console.log(`  Response: ${JSON.stringify(notifResp).slice(0, 200)}`);
  }
  
  // Check unread count
  const unread = await page.evaluate(() =>
    fetch('/api/notifications/unread-count').then(r => r.json()).catch(e => ({error: e.message}))
  );
  console.log(`  Unread: ${JSON.stringify(unread).slice(0, 100)}`);
}

// ============ PROGRESS PAGE ============
console.log('\n========== PROGRESS PAGE ==========');
for (const [page, label, base] of [[origP.page, 'ORIG', ORIG], [cloneP.page, 'CLONE', CLONE]]) {
  await page.goto(base + '/progress', { waitUntil: 'networkidle', timeout: 10000 });
  await page.waitForTimeout(5000);
  const text = await page.evaluate(() => document.body?.innerText || '');
  
  console.log(`\n${label} Progress:`);
  console.log(`  Has "из 10": ${text.includes('из 10')}`);
  console.log(`  Has "3,8": ${text.includes('3,8')}`);
  console.log(`  Has "низкий": ${text.includes('низкий')}`);
  console.log(`  Has "Сильнее всего": ${text.includes('Сильнее всего')}`);
  console.log(`  Has "Над чем поработать": ${text.includes('Над чем поработать')}`);
  
  // English
  const englishWords = ['Start', 'Practice', 'skill', 'Continue', 'Score', 'Level', 'Progress'];
  const found = englishWords.filter(w => text.includes(w));
  console.log(`  English words: ${found.join(', ') || 'NONE'}`);
}

await browser.close();
console.log('\n========== INVESTIGATION DONE ==========');
