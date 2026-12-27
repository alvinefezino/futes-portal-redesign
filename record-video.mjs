import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  recordVideo: { dir: 'C:/Users/HP/Downloads', size: { width: 1280, height: 800 } },
});
const page = await context.newPage();

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

// Login flow: demo1234
await page.fill('input[name="id"]', '2500000000');
await page.fill('input[name="pw"]', 'demo1234');
await page.click('button.btn');

await page.waitForTimeout(2000);

// Explore: navigate to results screen
await page.goto('http://localhost:3000/check-semester-results', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

// Navigate back to home
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

// Navigate to wallet
await page.goto('http://localhost:3000/wallet', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

// Back home
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

// Open long-press popup demo (show profile menu area)
await page.waitForTimeout(2000);

// Sign out at end (header button)
await page.click('button[aria-label="Sign out"]');
await page.waitForTimeout(1500);

await page.close();
await context.close();
await browser.close();

console.log('Video recorded to C:/Users/HP/Downloads');
