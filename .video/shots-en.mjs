import { chromium } from 'playwright';
import fs from 'fs';

const OUT = '/home/ahmed/dzpro/marketing';
fs.mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:3000';
const browser = await chromium.launch();

async function shoot(name, path, { scrollTo, fill, fullPage = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2600);
  if (fill) await fill(page);
  if (scrollTo) {
    await page.locator(scrollTo).scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(700);
  }
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage });
  await ctx.close();
  console.log('✓', name);
}

// 1) Homepage hero
await shoot('01-home', '/');

// 2) Catalog
await shoot('02-catalog', '/catalog');

// 3) Product page
await shoot('03-product', '/catalog/4k-cctv-kit-8-cams');

// 4) Checkout — card
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + '/catalog/4k-cctv-kit-8-cams', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  await page.locator('button:has-text("Add to cart"), button:has-text("Cart")').first().click();
  await page.waitForTimeout(800);
  await page.goto(BASE + '/checkout', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  await page.locator('input[value="CARD"]').check();
  await page.waitForTimeout(900);
  await page.fill('input[placeholder="0000 0000 0000 0000"]', '4242 4242 4242 4242');
  await page.waitForTimeout(500);
  await page.fill('input[placeholder="Name as printed on the card"]', 'John Carter');
  await page.waitForTimeout(400);
  await page.fill('input[placeholder="MM/YY"]', '12/28');
  await page.waitForTimeout(400);
  await page.fill('input[placeholder="CVV"]', '123');
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/04-checkout-card.png` });
  await ctx.close();
  console.log('✓ 04-checkout-card');
}

// 5) Order tracking with result
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + '/track', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  await page.fill('input[placeholder="e.g. ORD-2026-1001"]', 'ORD-2026-1001');
  await page.fill('input[type="tel"]', '0000000000');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/05-tracking.png`, fullPage: true });
  await ctx.close();
  console.log('✓ 05-tracking');
}

// 6-9) Admin pages (one session)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'admin@dzpro.dz');
  await page.fill('input[type="password"]', 'Admin@DZ2026!Secure');
  await Promise.all([page.waitForURL('**/admin', { timeout: 20000 }).catch(() => {}), page.click('button[type="submit"]')]);
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `${OUT}/06-admin-dashboard.png` });
  console.log('✓ 06-admin-dashboard');

  for (const [name, path] of [
    ['07-admin-orders', '/admin/orders'],
    ['08-admin-catalog', '/admin/catalog'],
    ['09-admin-employees', '/admin/employees'],
  ]) {
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('✓', name);
  }

  await page.goto(BASE + '/admin/settings', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.locator('h2', { hasText: 'Payment methods' }).scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/10-admin-settings.png` });
  console.log('✓ 10-admin-settings');
  await ctx.close();
}

// 11) Employee portal
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + '/login', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('input[type="email"]', 'karim.worker@dzpro.dz');
  await page.fill('input[type="password"]', 'Worker@DZ2026!Pass');
  await Promise.all([page.waitForURL('**/employee', { timeout: 20000 }).catch(() => {}), page.click('button[type="submit"]')]);
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `${OUT}/11-employee.png` });
  await ctx.close();
  console.log('✓ 11-employee');
}

// 12) Mobile
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
  await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${OUT}/12-mobile.png` });
  await ctx.close();
  console.log('✓ 12-mobile');
}

await browser.close();
console.log('\nall done');
