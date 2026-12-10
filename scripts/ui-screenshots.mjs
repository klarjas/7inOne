import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.UI_BASE_URL || 'http://127.0.0.1:8765/marketplace/';
const output = 'artifacts/ui-screenshots';
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const theme of ['colorful', 'dark']) {
    for (const device of [
      { name: 'pc', width: 1440, height: 1000 },
      { name: 'mobile', width: 390, height: 844 }
    ]) {
      const page = await browser.newPage({
        viewport: { width: device.width, height: device.height },
        deviceScaleFactor: 1
      });
      await page.addInitScript((value) => {
        localStorage.setItem('7inone.theme', value);
        document.documentElement.dataset.theme = value;
      }, theme);
      await page.goto(baseURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(7000);
      await page.screenshot({
        path: `${output}/${device.name}-${theme}.png`,
        fullPage: true,
        animations: 'disabled',
        timeout: 60000
      });
      console.log(`Captured ${device.name} / ${theme}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
