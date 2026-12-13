import { chromium } from 'playwright';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const arabic = /[\u0600-\u06FF]{3,}/;  // نتجاهل حرف زر اللغة المفرد

const results = [];

async function check(page, url, label, { lang = 'ar' } = {}) {
  const errors = [];
  page.removeAllListeners('console');
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.removeAllListeners('pageerror');
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  const body = await page.evaluate(() => {
    const clone = document.body.cloneNode(true);
    clone.querySelectorAll('script, style, noscript').forEach((n) => n.remove());
    return clone.textContent || '';
  });
  const dir = await page.evaluate(() => document.documentElement.dir);
  const hasArabic = arabic.test(body);

  const ok = lang === 'ar' ? true : !hasArabic;
  results.push({
    label,
    url,
    status: ok && errors.length === 0 ? 'OK' : 'FAIL',
    dir,
    arabic: hasArabic,
    errors: errors.slice(0, 3),
  });
}

// العربية
const arPage = await ctx.newPage();
await check(arPage, 'http://localhost:3000/', 'الرئيسية (ع)', { lang: 'ar' });

// الإنجليزية
await ctx.addCookies([{ name: 'locale', value: 'en', url: 'http://localhost:3000' }]);
const enPage = await ctx.newPage();
await check(enPage, 'http://localhost:3000/', 'Home (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/catalog', 'Catalog (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/about', 'About (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/contact', 'Contact (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/faq', 'FAQ (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/privacy', 'Privacy (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/terms', 'Terms (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/cart', 'Cart (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/forgot-password', 'Forgot (EN)', { lang: 'en' });

// صفحات الإدارة (EN) — يجب أن تفتح بدون أخطاء
await check(enPage, 'http://localhost:3000/login', 'Login (EN)', { lang: 'en' });
await check(enPage, 'http://localhost:3000/admin', 'Admin login redirect (EN)', { lang: 'en' });

await browser.close();

let fails = 0;
for (const r of results) {
  if (r.status === 'FAIL') fails++;
  console.log(`${r.status === 'FAIL' ? '❌' : '✅'} ${r.label} | dir=${r.dir} | arabic=${r.arabic ? 'نعم' : 'لا'}`);
  for (const e of r.errors) console.log(`     ${e.slice(0, 120)}`);
}
console.log(`\nالإجمالي: ${results.length - fails} ناجح / ${fails} فاشل`);
process.exit(fails ? 1 : 0);
