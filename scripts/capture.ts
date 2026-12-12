import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 'https://astra.skillstrainer.ru';
const OUT = '/home/astra/skilltrain/data/reference';
const EMAIL = 'ddobrianskaia@astralinux.ru';
const PASS = 'Germany2026!';

mkdirSync(OUT, { recursive: true });

const captured = new Map<string, { method: string; url: string; status: number; body: unknown }>();

function slug(url: string): string {
  const u = new URL(url, BASE);
  return u.pathname.replace(/^\/api\//, '').replace(/\//g, '__') || 'root';
}

const ROUTES = [
  '/dashboards', '/games', '/games/my', '/quizzes', '/programs', '/program',
  '/analytics', '/progress', '/reports', '/recruiting', '/users', '/organization',
  '/account-settings', '/administration', '/faq', '/scenarios', '/competencies',
  '/library', '/knowledge-base', '/tours', '/subscription', '/api-tokens',
  '/ai-assistants', '/ai-prompts', '/ai-reports', '/ai-connectors', '/ai-study-chat',
  '/external-launch', '/external-review', '/timeline/v2', '/front-pages',
  '/notifications', '/access-control', '/pages/user-profile',
];

async function main(): Promise<void> {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  const context = await browser.newContext({ acceptDownloads: true, ignoreHTTPSErrors: true });
  const page = await context.newPage();

  page.on('response', async (res) => {
    const url = res.url();
    if (!url.includes('/api/') && !url.endsWith('/api/user')) return;
    if (url.includes('/sanctum/')) return;
    try {
      const status = res.status();
      if (status >= 200 && status < 400) {
        const ct = res.headers()['content-type'] ?? '';
        let body: unknown = null;
        if (ct.includes('json') || ct.includes('text') || ct.includes('octet')) {
          body = await res.text();
          try { body = JSON.parse(body as string); } catch { /* keep text */ }
        }
        const req = res.request();
        const key = `${req.method()} ${new URL(url).pathname}`;
        if (!captured.has(key)) captured.set(key, { method: req.method(), url, status, body });
      }
    } catch { /* ignore */ }
  });

  console.log('→ логин...');
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);

  // Fill login form
  const emailInput = page.locator('input[type="email"], input[name="email"], input[autocomplete="email"]').first();
  const passInput = page.locator('input[type="password"]').first();
  await emailInput.fill(EMAIL);
  await passInput.fill(PASS);
  await page.waitForTimeout(500);

  // Submit
  const submitBtn = page.locator('button[type="submit"], button:has-text("Войти"), button:has-text("Sign in"), button:has-text("Login")').first();
  await submitBtn.click().catch(async () => { await passInput.press('Enter'); });
  await page.waitForTimeout(5000);
  console.log('→ после входа:', page.url());

  // Capture initial dashboard data
  await page.waitForTimeout(3000);

  // Navigate through routes
  for (const route of ROUTES) {
    console.log(`→ ${route}`);
    try {
      await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForTimeout(2500);
    } catch (e) {
      console.log(`  (timeout/error on ${route})`);
    }
  }

  await browser.close();

  // Save captured responses
  console.log(`→ захвачено ${captured.size} эндпоинтов`);
  const index: Record<string, { method: string; path: string; status: number; file: string }> = {};
  for (const [key, val] of captured) {
    const file = `${slug(val.url)}.json`;
    const path = resolve(OUT, file);
    writeFileSync(path, JSON.stringify(val.body, null, 2));
    index[key] = { method: val.method, path: new URL(val.url).pathname, status: val.status, file };
  }
  writeFileSync(resolve(OUT, '_index.json'), JSON.stringify(index, null, 2));
  console.log('→ сохранено в', OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
