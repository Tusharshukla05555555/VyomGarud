const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const screenshotsDir = path.join(__dirname, '..', 'screenshots');

// Ensure screenshots directory exists
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function takeScreenshots() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();

    // Helper function to wait
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // Desktop screenshot (1920x1080)
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await wait(2000); // Wait for animations
    await page.screenshot({
      path: path.join(screenshotsDir, 'desktop-full.png'),
      fullPage: true
    });

    // Tablet screenshot (768x1024)
    await page.setViewport({ width: 768, height: 1024 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await wait(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, 'tablet-full.png'),
      fullPage: true
    });

    // Mobile screenshot (375x667)
    await page.setViewport({ width: 375, height: 667 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await wait(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, 'mobile-full.png'),
      fullPage: true
    });

    // Hero section only (desktop)
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await wait(2000);
    await page.screenshot({
      path: path.join(screenshotsDir, 'hero-section.png'),
      clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });

    console.log('Screenshots captured successfully!');
  } catch (error) {
    console.error('Error taking screenshots:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

takeScreenshots();

