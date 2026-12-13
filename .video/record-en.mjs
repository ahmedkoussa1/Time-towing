/**
 * English marketing screencast — for the sales listing
 */
import { chromium } from 'playwright';
import fs from 'fs';

const OUT = '/home/ahmed/dzpro/.video';
fs.mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:3000';
const EN = 'en';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: OUT, size: { width: 1280, height: 720 } },
  locale: 'en-US',
});
await ctx.addCookies([{ name: 'locale', value: EN, url: BASE }]);

const page = await ctx.newPage();
page.setDefaultTimeout(30000);

const wait = (ms) => page.waitForTimeout(ms);

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await wait(2600);
}

async function scrollSmooth(times = 1, step = 300, pause = 350) {
  for (let i = 0; i < times; i++) {
    await page.evaluate((y) => window.scrollBy({ top: y, behavior: 'smooth' }), step);
    await wait(pause);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await wait(300);
}

// 1) Home
console.log('1) Home');
await go('/');
await scrollSmooth(2);
await page.locator('text=What our clients say').scrollIntoViewIfNeeded().catch(() => {});
await wait(900);
await scrollSmooth(1);

// 2) Catalog
console.log('2) Catalog');
await go('/catalog');
await scrollSmooth(2, 250, 300);

// 3) Product
console.log('3) Product');
await go('/catalog/4k-cctv-kit-8-cams');
await scrollSmooth(2, 250, 300);

// 4) Checkout — card
console.log('4) Checkout — card');
await page.locator('button:has-text("Add to cart"), button:has-text("Cart")').first().click();
await wait(900);
await go('/checkout');
await scrollSmooth(1, 200, 250);
await page.locator('input[value="CARD"]').check();
await wait(900);
await page.fill('input[placeholder="0000 0000 0000 0000"]', '4242 4242 4242 4242');
await wait(600);
await page.fill('input[placeholder="Name as printed on the card"]', 'John Carter');
await wait(500);
await page.fill('input[placeholder="MM/YY"]', '12/28');
await wait(500);
await page.fill('input[placeholder="CVV"]', '123');
await wait(800);
await scrollSmooth(1, 250, 250);

// 5) Checkout — office
console.log('5) Checkout — office');
await page.locator('input[value="OFFICE"]').check();
await wait(1200);
await scrollSmooth(1, 250, 250);

// 6) Order tracking
console.log('6) Order tracking');
await go('/track');
await page.fill('input[placeholder="e.g. ORD-2026-1001"]', 'ORD-2026-1001');
await wait(400);
await page.fill('input[type="tel"]', '0000000000');
await wait(400);
await page.locator('button[type="submit"]').click();
await wait(2200);
await wait(1200);

// 7) Admin login
console.log('7) Admin login');
await ctx.clearCookies();
await ctx.addCookies([{ name: 'locale', value: EN, url: BASE }]);
await go('/login');
await page.fill('input[type="email"]', 'admin@dzpro.dz');
await wait(400);
await page.fill('input[type="password"]', 'Admin@DZ2026!Secure');
await wait(400);
await Promise.all([
  page.waitForURL('**/admin', { timeout: 20000 }).catch(() => {}),
  page.click('button[type="submit"]'),
]);
await wait(3000);
await scrollSmooth(1, 200, 250);

// 8) Orders
console.log('8) Orders');
await go('/admin/orders');
await wait(800);
await scrollSmooth(1, 200, 250);

// 9) Catalog admin
console.log('9) Catalog admin');
await go('/admin/catalog');
await wait(900);
await scrollSmooth(1, 250, 250);

// 10) Employees
console.log('10) Employees');
await go('/admin/employees');
await wait(800);
await scrollSmooth(1, 250, 250);

// 11) Settings
console.log('11) Settings');
await go('/admin/settings');
await wait(900);
await page.locator('h2', { hasText: 'Payment methods' }).scrollIntoViewIfNeeded().catch(() => {});
await wait(1200);
await wait(1500);

// 12) Audit log
console.log('12) Audit log');
await go('/admin/audit-logs');
await wait(900);
await scrollSmooth(1, 200, 250);

// 13) Employee portal
console.log('13) Employee portal');
await ctx.clearCookies();
await ctx.addCookies([{ name: 'locale', value: EN, url: BASE }]);
await go('/login');
await page.fill('input[type="email"]', 'karim.worker@dzpro.dz');
await wait(300);
await page.fill('input[type="password"]', 'Worker@DZ2026!Pass');
await wait(300);
await Promise.all([
  page.waitForURL('**/employee', { timeout: 20000 }).catch(() => {}),
  page.click('button[type="submit"]'),
]);
await wait(3000);
await scrollSmooth(1, 200, 250);

console.log('done');
await ctx.close();
await browser.close();

const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.webm'));
console.log('files:', files);
