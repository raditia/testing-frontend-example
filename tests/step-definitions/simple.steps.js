import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// Navigation steps
Given('I am on the form demo page', async function () {
  const baseUrl = process.env.BASE_URL || 'http://localhost:5173';
  await this.page.goto(`${baseUrl}/form`);
  await this.page.waitForLoadState('networkidle');
});

// Counter interaction steps
Given('the counter is at {int}', async function (count) {
  // Click increment button the required number of times
  for (let i = 0; i < count; i++) {
    await this.page.locator('[data-testid="increment-btn"]').click();
  }
  // Verify the counter reached the expected value
  await expect(this.page.locator('[data-testid="counter-display"]')).toContainText(`Count: ${count}`);
});

When('I click the increment button', async function () {
  await this.page.locator('[data-testid="increment-btn"]').click();
});

When('I click the increment button {int} times', async function (times) {
  for (let i = 0; i < times; i++) {
    await this.page.locator('[data-testid="increment-btn"]').click();
  }
});

When('I click the decrement button', async function () {
  await this.page.locator('[data-testid="decrement-btn"]').click();
});

When('I click the reset button', async function () {
  await this.page.locator('[data-testid="reset-btn"]').click();
});

// Form interaction steps
When('I fill in {string} with {string}', async function (fieldTestId, value) {
  await this.page.locator(`[data-testid="${fieldTestId}-input"]`).fill(value);
});

When('I click the submit button', async function () {
  await this.page.locator('[data-testid="submit-btn"]').click();
});

When('I click the clear button', async function () {
  await this.page.locator('[data-testid="clear-btn"]').click();
});

// Assertion steps
Then('the counter should display {string}', async function (expectedText) {
  await expect(this.page.locator('[data-testid="counter-display"]')).toContainText(expectedText);
});

Then('I should see a success message', async function () {
  await expect(this.page.locator('[data-testid="success-message"]')).toBeVisible();
});

Then('I should see {string} in the submitted data', async function (expectedText) {
  await expect(this.page.locator('[data-testid="submitted-data"]')).toContainText(expectedText);
});

Then('the form should be cleared', async function () {
  await expect(this.page.locator('[data-testid="name-input-input"]')).toHaveValue('');
  await expect(this.page.locator('[data-testid="message-input-input"]')).toHaveValue('');
});

Then('the submit button should be disabled', async function () {
  await expect(this.page.locator('[data-testid="submit-btn"]')).toBeDisabled();
});

Then('the submit button should be enabled', async function () {
  await expect(this.page.locator('[data-testid="submit-btn"]')).toBeEnabled();
});

Then('the {string} field should be empty', async function (fieldTestId) {
  await expect(this.page.locator(`[data-testid="${fieldTestId}-input"]`)).toHaveValue('');
});