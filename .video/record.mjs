/**
 * تسجيل فيديو عرض للموقع — للتسويق والبيع
 * يُسجَّل بـ Playwright ثم يُحوَّل إلى MP4
 */
import { chromium } from 'playwright';
import fs from 'fs';

const OUT = '/home/ahmed/dzpro/.video';
fs.mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:3000';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: OUT, size: { width: 1280, height: 720 } },
});

const page = await ctx.newPage();
page.setDefaultTimeout(30000);

const wait = (ms) => page.waitForTimeout(ms);

async function scrollSmooth(times = 1, step = 300, pause = 350) {
  for (let i = 0; i < times; i++) {
    await page.evaluate((y) => window.scrollBy({ top: y, behavior: 'smooth' }), step);
    await wait(pause);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await wait(300);
}

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await wait(1400);
}

// ─────────────────────────────────────────────
// 1) الصفحة الرئيسية (عربي)
// ─────────────────────────────────────────────
console.log('1) الرئيسية');
await go('/');
await scrollSmooth(2);
await scrollSmooth(2);
await page.locator('text=ماذا يقول عملاؤنا').scrollIntoViewIfNeeded().catch(() => {});
await wait(900);
await scrollSmooth(1);

// ─────────────────────────────────────────────
// 2) الكتالوج
// ─────────────────────────────────────────────
console.log('2) الكتالوج');
await go('/catalog');
await scrollSmooth(2, 250, 300);

// ─────────────────────────────────────────────
// 3) صفحة المنتج
// ─────────────────────────────────────────────
console.log('3) صفحة المنتج');
await go('/catalog/4k-cctv-kit-8-cams');
await scrollSmooth(2, 250, 300);

// ─────────────────────────────────────────────
// 4) الدفع بالبطاقة
// ─────────────────────────────────────────────
console.log('4) الدفع بالبطاقة');
await page.locator('button:has-text("أضف إلى السلة")').first().click();
await wait(900);
await go('/checkout');
await scrollSmooth(1, 200, 250);
await page.locator('input[value="CARD"]').check();
await wait(900);
await page.screenshot({ path: '/tmp/_check.png' }).catch(() => {});
await page.fill('input[placeholder="0000 0000 0000 0000"]', '4242 4242 4242 4242');
await wait(600);
await page.fill('input[placeholder="الاسم كما يظهر على البطاقة"]', 'Ahmed Koussa');
await wait(500);
await page.fill('input[placeholder="MM/YY"]', '12/28');
await wait(500);
await page.fill('input[placeholder="CVV"]', '123');
await wait(800);
await scrollSmooth(1, 250, 250);

// ─────────────────────────────────────────────
// 5) الدفع بالمكتب
// ─────────────────────────────────────────────
console.log('5) الدفع بالمكتب');
await page.locator('input[value="OFFICE"]').check();
await wait(1200);
await scrollSmooth(1, 250, 250);

// ─────────────────────────────────────────────
// 5b) تتبع الطلب
// ─────────────────────────────────────────────
console.log('5b) تتبع الطلب');
await go('/track');
await page.fill('input[placeholder="مثال: ORD-2026-1001"]', 'ORD-2026-1001');
await wait(400);
await page.fill('input[type="tel"]', '0000000000');
await wait(400);
await page.locator('button[type="submit"]').click();
await wait(2200);
await page.screenshot({ path: '/tmp/_track.png' }).catch(() => {});
await wait(1200);

// ─────────────────────────────────────────────
// 6) الدخول كلوحة إدارة
// ─────────────────────────────────────────────
console.log('6) الدخول — الإدارة');
await go('/login');
await wait(600);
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

// ─────────────────────────────────────────────
// 7) الطلبات
// ─────────────────────────────────────────────
console.log('7) الطلبات');
await go('/admin/orders');
await wait(800);
await scrollSmooth(1, 200, 250);

// ─────────────────────────────────────────────
// 8) الكتالوج
// ─────────────────────────────────────────────
console.log('8) كتالوج الإدارة');
await go('/admin/catalog');
await wait(900);
await scrollSmooth(1, 250, 250);

// ─────────────────────────────────────────────
// 9) فريق العمل
// ─────────────────────────────────────────────
console.log('9) فريق العمل');
await go('/admin/employees');
await wait(800);
await scrollSmooth(1, 250, 250);

// ─────────────────────────────────────────────
// 10) الإعدادات — وسائل الدفع
// ─────────────────────────────────────────────
console.log('10) إعدادات الدفع');
await go('/admin/settings');
await wait(900);
await page.locator('h2', { hasText: 'وسائل الدفع' }).scrollIntoViewIfNeeded();
await wait(1200);
await wait(1500);

// ─────────────────────────────────────────────
// 11) سجل العمليات
// ─────────────────────────────────────────────
console.log('11) سجل العمليات');
await go('/admin/audit-logs');
await wait(900);
await scrollSmooth(1, 200, 250);

// ─────────────────────────────────────────────
// 12) بوابة العامل
// ─────────────────────────────────────────────
console.log('12) بوابة العامل');
await ctx.clearCookies();
await go('/login');
await wait(500);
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

// ─────────────────────────────────────────────
// 13) الإنجليزية — الرئيسية
// ─────────────────────────────────────────────
console.log('13) الإنجليزية');
await ctx.addCookies([{ name: 'locale', value: 'en', url: BASE }]);
await go('/');
await scrollSmooth(2, 250, 300);

// ─────────────────────────────────────────────
// 14) الإنجليزية — الدفع
// ─────────────────────────────────────────────
console.log('14) الإنجليزية — الدفع');
await go('/catalog/4k-cctv-kit-8-cams');
await wait(1200);
await page.locator('button:has-text("Add to cart"), button:has-text("Cart")').first().click();
await wait(800);
await go('/checkout');
await wait(1500);
await page.locator('input[value="CARD"]').check();
await wait(1200);
await scrollSmooth(1, 250, 300);

console.log('انتهى التسجيل — يُغلق السياق لإنهاء الفيديو');
await ctx.close();
await browser.close();

const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.webm'));
console.log('الملفات:', files);
