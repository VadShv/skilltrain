import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  
  // Login to clone
  const ctx1 = await browser.newContext({ ignoreHTTPSErrors: true });
  const p1 = await ctx1.newPage();
  await p1.goto('https://176.108.250.112:3360/login', { waitUntil: 'networkidle', timeout: 10000 });
  await p1.waitForTimeout(2000);
  await p1.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await p1.fill('input[type="password"]', 'Germany2026!');
  await p1.click('button[type="submit"]');
  await p1.waitForTimeout(5000);
  
  // Login to original
  const ctx2 = await browser.newContext({ ignoreHTTPSErrors: true });
  const p2 = await ctx2.newPage();
  await p2.goto('https://astra.skillstrainer.ru/login', { waitUntil: 'networkidle', timeout: 15000 });
  await p2.waitForTimeout(3000);
  await p2.fill('input[type="email"]', 'vserzhantov@astralinux.ru');
  await p2.fill('input[type="password"]', 'Germany2026!');
  await p2.click('button[type="submit"]');
  await p2.waitForTimeout(8000);
  
  // Compare key API responses
  const endpoints = [
    '/api/games/my/summary',
    '/api/games/my?statuses%5B%5D=time_scheduling&statuses%5B%5D=waiting_for_start&statuses%5B%5D=in_progress&statuses%5B%5D=protocol_approval&sort=next&perPage=4&excludeProgramSteps=1',
    '/api/scenarios/library?excludeUpcoming=1&limit=50',
    '/api/tours/championship',
    '/api/account/',
  ];
  
  for (const ep of endpoints) {
    console.log(`\n=== ${ep.split('?')[0]} ===`);
    const cloneResp = await p1.evaluate(url => fetch(url).then(r => r.text()), ep).catch(e => 'ERR: ' + e.message);
    const origResp = await p2.evaluate(url => fetch(url).then(r => r.text()), ep).catch(e => 'ERR: ' + e.message);
    
    const cloneJson = JSON.parse(cloneResp);
    const origJson = JSON.parse(origResp);
    
    // Compare top-level keys
    const cloneKeys = Object.keys(cloneJson).sort();
    const origKeys = Object.keys(origJson).sort();
    
    if (JSON.stringify(cloneKeys) !== JSON.stringify(origKeys)) {
      console.log('KEY MISMATCH!');
      console.log('  Clone keys:', cloneKeys);
      console.log('  Orig keys:', origKeys);
    }
    
    // For data arrays, compare first item keys
    if (cloneJson.data && Array.isArray(cloneJson.data) && cloneJson.data.length > 0) {
      const cItem = cloneJson.data[0];
      const oItem = origJson.data?.[0];
      if (oItem) {
        const cKeys = Object.keys(cItem).sort();
        const oKeys = Object.keys(oItem).sort();
        const missingInClone = oKeys.filter(k => !cKeys.includes(k));
        const extraInClone = cKeys.filter(k => !oKeys.includes(k));
        if (missingInClone.length || extraInClone.length) {
          console.log('DATA ITEM KEY DIFF:');
          console.log('  Missing in clone:', missingInClone);
          console.log('  Extra in clone:', extraInClone);
        }
        // Compare values for matching keys
        for (const k of cKeys.filter(k => oKeys.includes(k))) {
          if (JSON.stringify(cItem[k]) !== JSON.stringify(oItem[k]) && typeof cItem[k] !== 'object') {
            console.log(`  DIFF ${k}: clone=${JSON.stringify(cItem[k])?.slice(0,50)} orig=${JSON.stringify(oItem[k])?.slice(0,50)}`);
          }
        }
      }
    } else if (cloneJson.data && Array.isArray(cloneJson.data)) {
      console.log('  Clone data: empty array, Orig data:', origJson.data?.length ?? 'N/A', 'items');
    } else {
      // Compare non-array responses
      for (const k of cloneKeys.filter(k => origKeys.includes(k))) {
        if (JSON.stringify(cloneJson[k]) !== JSON.stringify(origJson[k]) && typeof cloneJson[k] !== 'object') {
          console.log(`  DIFF ${k}: clone=${JSON.stringify(cloneJson[k])} orig=${JSON.stringify(origJson[k])}`);
        }
      }
    }
    
    console.log('  Clone:', cloneResp.slice(0, 150));
    console.log('  Orig:', origResp.slice(0, 150));
  }
  
  await browser.close();
}

main().catch(console.error);
