import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('https://lang-detroit-breeds-far.trycloudflare.com/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(3000);
await page.screenshot({ path: '/home/ahmed/dzpro/mobile-390.png', fullPage: true });
console.log('Mobile 390px screenshot saved');

const page2 = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page2.goto('https://lang-detroit-breeds-far.trycloudflare.com/', { waitUntil: 'domcontentloaded' });
await page2.waitForTimeout(3000);
await page2.screenshot({ path: '/home/ahmed/dzpro/desktop-1280.png', fullPage: true });
console.log('Desktop 1280px screenshot saved');

await browser.close();
