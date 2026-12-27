import { chromium } from 'playwright';

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 }, // iPhone size
  isMobile: true,
  hasTouch: true,
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
});
const page = await context.newPage();

// Capture console errors
page.on('console', msg => { if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text()); });
page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

console.log('Loading /login...');
await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

console.log('Page title:', await page.title());
console.log('Has Sign in button:', await page.locator('button:has-text("Sign in")').count());

// Fill and submit login
await page.fill('input[name="id"]', '2500000000');
await page.fill('input[name="pw"]', 'demo1234');
console.log('Clicking Sign in...');
await page.click('button:has-text("Sign in")');
await page.waitForTimeout(3000);

console.log('After login, URL:', page.url());
console.log('Has protected content:', await page.locator('text=Wallet Balance').count() > 0);

// Try navigating
await page.goto('http://localhost:3000/wallet-funding', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
console.log('After nav to wallet, URL:', page.url());
console.log('Has Fund Wallet:', await page.locator('text=Fund Wallet').count() > 0);

await browser.close();
console.log('Done');
