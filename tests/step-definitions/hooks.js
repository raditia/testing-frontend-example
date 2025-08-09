import { Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

// Global browser and page setup
Before(async function () {
  // Launch browser with options
  this.browser = await chromium.launch({ 
    headless: process.env.HEADLESS !== 'false',
    slowMo: process.env.SLOWMO ? parseInt(process.env.SLOWMO) : 0
  });
  
  // Create a new page with viewport
  this.page = await this.browser.newPage({
    viewport: { width: 1280, height: 720 }
  });
  
  // Set default timeout
  this.page.setDefaultTimeout(30000);
});

After(async function () {
  // Take screenshot on failure
  if (this.result?.status === 'FAILED') {
    const screenshot = await this.page.screenshot({ 
      fullPage: true,
      type: 'png'
    });
    
    // Attach screenshot to cucumber report
    this.attach(screenshot, 'image/png');
  }
  
  // Cleanup
  if (this.page) {
    await this.page.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});
