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

    // Function to ensure all content is loaded and visible
    async function ensureFullPageLoaded(page) {
      // Wait for page to be fully loaded
      await page.goto('http://localhost:3000', { 
        waitUntil: 'networkidle0',
        timeout: 30000 
      });
      
      // Wait for animations to complete
      await wait(3000);
      
      // Scroll through the entire page to trigger lazy loading and animations
      const bodyHandle = await page.$('body');
      const boundingBox = await bodyHandle.boundingBox();
      await bodyHandle.dispose();
      
      if (boundingBox) {
        const viewportHeight = page.viewport().height;
        const totalHeight = boundingBox.height;
        const scrollSteps = Math.ceil(totalHeight / viewportHeight);
        
        // Scroll to top first
        await page.evaluate(() => window.scrollTo(0, 0));
        await wait(500);
        
        // Scroll through the page in steps
        for (let i = 0; i <= scrollSteps; i++) {
          const scrollPosition = i * viewportHeight;
          await page.evaluate((pos) => {
            window.scrollTo(0, pos);
          }, scrollPosition);
          await wait(300); // Wait for content to load at each scroll position
        }
        
        // Scroll back to top
        await page.evaluate(() => window.scrollTo(0, 0));
        await wait(1000); // Final wait for any remaining animations
      }
    }

    // Desktop screenshot (1920x1080)
    console.log('Capturing desktop screenshot...');
    await page.setViewport({ width: 1920, height: 1080 });
    await ensureFullPageLoaded(page);
    await page.screenshot({
      path: path.join(screenshotsDir, 'desktop-full.png'),
      fullPage: true,
      captureBeyondViewport: true
    });
    console.log('Desktop screenshot saved');

    // Tablet screenshot (768x1024)
    console.log('Capturing tablet screenshot...');
    await page.setViewport({ width: 768, height: 1024 });
    await ensureFullPageLoaded(page);
    await page.screenshot({
      path: path.join(screenshotsDir, 'tablet-full.png'),
      fullPage: true,
      captureBeyondViewport: true
    });
    console.log('Tablet screenshot saved');

    // Mobile screenshot (375x667)
    console.log('Capturing mobile screenshot...');
    await page.setViewport({ width: 375, height: 667 });
    await ensureFullPageLoaded(page);
    await page.screenshot({
      path: path.join(screenshotsDir, 'mobile-full.png'),
      fullPage: true,
      captureBeyondViewport: true
    });
    console.log('Mobile screenshot saved');

    // Hero section only (desktop)
    console.log('Capturing hero section...');
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await wait(3000);
    await page.screenshot({
      path: path.join(screenshotsDir, 'hero-section.png'),
      clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });
    console.log('Hero section screenshot saved');

    console.log('All screenshots captured successfully!');
  } catch (error) {
    console.error('Error taking screenshots:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

takeScreenshots();

