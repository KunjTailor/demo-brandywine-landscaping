import puppeteer from 'puppeteer';
import * as fs from 'fs';
import * as path from 'path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function run() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Desktop Home
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop_home.png'), fullPage: true });

  // Desktop Services
  await page.goto('http://localhost:5173/services', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop_services.png'), fullPage: true });

  // Mobile Home
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile_home.png'), fullPage: true });

  // Mobile Contact
  await page.goto('http://localhost:5173/contact', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile_contact.png'), fullPage: true });

  await browser.close();
  console.log("ALL DONE");
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
