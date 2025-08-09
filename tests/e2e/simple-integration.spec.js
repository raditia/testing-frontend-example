import { test, expect } from '@playwright/test';

// Helper function to create organized screenshot names
function getScreenshotPath(testName, stepName, index = '') {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:]/g, '-');
  const cleanTestName = testName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  const cleanStepName = stepName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  const prefix = index ? `${index.toString().padStart(2, '0')}-` : '';
  
  return `screenshots/${cleanTestName}/${prefix}${cleanStepName}.png`;
}

test.describe('Simple Integration Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/form');
  });

  test('should display the form demo page', async ({ page }) => {
    const testName = 'page-display';
    
    // Test that the page loads correctly
    await expect(page.locator('[data-testid="form-demo"]')).toBeVisible();
    await expect(page.locator('h2')).toContainText('Form Demo - Testing Examples');
    
    // Screenshot showing the complete page structure
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'page-structure-verified'),
      fullPage: true 
    });
  });

  test('counter functionality works correctly', async ({ page }) => {
    const testName = 'counter-functionality';
    
    // Screenshot initial counter state
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'initial-state', 1),
      fullPage: true 
    });

    // Test initial state
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 0');
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Double: 0');

    // Test increment
    await page.locator('[data-testid="increment-btn"]').click();
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 1');
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Double: 2');
    
    // Screenshot after first increment
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'after-first-increment', 2),
      fullPage: true 
    });

    // Test multiple increments
    await page.locator('[data-testid="increment-btn"]').click();
    await page.locator('[data-testid="increment-btn"]').click();
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 3');
    
    // Screenshot after multiple increments
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'after-multiple-increments', 3),
      fullPage: true 
    });

    // Test decrement
    await page.locator('[data-testid="decrement-btn"]').click();
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 2');
    
    // Screenshot after decrement
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'after-decrement', 4),
      fullPage: true 
    });

    // Test reset
    await page.locator('[data-testid="reset-btn"]').click();
    await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 0');
    
    // Screenshot after reset
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'after-reset', 5),
      fullPage: true 
    });
  });

  test('form submission works correctly', async ({ page }) => {
    const testName = 'form-submission';
    
    // Screenshot empty form state
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'empty-form', 1),
      fullPage: true 
    });

    // Fill out the form
    await page.locator('[data-testid="name-input-input"]').fill('John Doe');
    await page.locator('[data-testid="message-input-input"]').fill('Hello World');
    
    // Screenshot form filled state
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'form-filled', 2),
      fullPage: true 
    });

    // Submit the form
    await page.locator('[data-testid="submit-btn"]').click();

    // Check success message appears
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    
    // Screenshot with success message
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'success-message-shown', 3),
      fullPage: true 
    });

    // Wait a moment for success message to potentially disappear
    await page.waitForTimeout(2500);

    // Check submitted data is displayed
    await expect(page.locator('[data-testid="submitted-data"]')).toContainText('John Doe');
    await expect(page.locator('[data-testid="submitted-data"]')).toContainText('Hello World');
    
    // Screenshot showing submitted data
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'data-displayed', 4),
      fullPage: true 
    });

    // Check form is cleared
    await expect(page.locator('[data-testid="name-input-input"]')).toHaveValue('');
    await expect(page.locator('[data-testid="message-input-input"]')).toHaveValue('');
    
    // Screenshot showing cleared form
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'form-cleared', 5),
      fullPage: true 
    });
  });

  test('form validation prevents submission with empty fields', async ({ page }) => {
    const testName = 'form-validation';
    
    // Screenshot initial validation state
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'initial-state', 1),
      fullPage: true 
    });

    // Submit button should be disabled initially
    await expect(page.locator('[data-testid="submit-btn"]')).toBeDisabled();

    // Fill only name field
    await page.locator('[data-testid="name-input-input"]').fill('John');
    await expect(page.locator('[data-testid="submit-btn"]')).toBeDisabled();
    
    // Screenshot with partial form completion
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'partial-completion', 2),
      fullPage: true 
    });

    // Fill message field too
    await page.locator('[data-testid="message-input-input"]').fill('Hello');
    await expect(page.locator('[data-testid="submit-btn"]')).toBeEnabled();
    
    // Screenshot with complete form and enabled button
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'validation-passed', 3),
      fullPage: true 
    });
  });

  test('clear form button works correctly', async ({ page }) => {
    const testName = 'form-clearing';
    
    // Fill out the form
    await page.locator('[data-testid="name-input-input"]').fill('Test User');
    await page.locator('[data-testid="message-input-input"]').fill('Test Message');
    
    // Screenshot before clearing
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'before-clear', 1),
      fullPage: true 
    });

    // Clear the form
    await page.locator('[data-testid="clear-btn"]').click();

    // Check fields are cleared
    await expect(page.locator('[data-testid="name-input-input"]')).toHaveValue('');
    await expect(page.locator('[data-testid="message-input-input"]')).toHaveValue('');
    
    // Screenshot after clearing
    await page.screenshot({ 
      path: getScreenshotPath(testName, 'after-clear', 2),
      fullPage: true 
    });
  });
});