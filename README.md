# Vue.js Testing Tutorial

An educational Vue.js project demonstrating **Unit Testing**, **Integration Testing**, and **BDD Testing** concepts for students learning modern web development testing practices.

## 🎯 Learning Goals

This project teaches students three essential testing approaches:

1. **🧪 Unit Testing** - Test individual components and functions (Vitest + Vue Test Utils)
2. **🔗 Integration Testing** - Test how components work together (Playwright)  
3. **📝 BDD Testing** - Test user behavior with natural language (Cucumber + Playwright)

## ✨ Features

- ✅ **Simple, focused examples** for each testing type
- ✅ **Clear documentation** with step-by-step explanations
- ✅ **Vue 3** with basic components and store
- ✅ **Educational structure** - easy to understand and extend
- ✅ **Best practices** demonstrated throughout

## 📁 Project Structure (Simplified)

```
src/
├── components/
│   ├── BaseButton.vue       # Simple button component
│   ├── BaseInput.vue        # Basic input component
│   └── SimpleCounter.vue    # Counter demo component
├── stores/
│   └── counter.js           # Basic counter store (Pinia)
├── views/
│   └── FormDemo.vue         # Main demo page
└── main.js

tests/
├── unit/                    # 🧪 Unit Tests (Vitest)
│   ├── BaseButton.test.js
│   ├── SimpleCounter.test.js
│   └── counter.store.test.js
├── e2e/                     # 🔗 Integration Tests (Playwright)
│   └── simple-integration.spec.js
├── features/                # 📝 BDD Feature Files (Cucumber)
│   ├── counter.feature
│   └── simple-form.feature
└── step-definitions/        # 📝 BDD Step Implementations
    ├── simple.steps.js
    └── hooks.js
```

## 📚 What You'll Learn

### 1. 🧪 Unit Testing Examples
- **`BaseButton.test.js`** - Test component props, events, and rendering
- **`SimpleCounter.test.js`** - Test component state and user interactions  
- **`counter.store.test.js`** - Test Pinia store actions and getters

### 2. 🔗 Integration Testing Examples
- **`simple-integration.spec.js`** - Test complete user workflows in the browser
- Form submission, counter functionality, validation
- **📸 Automatic Screenshots** - Visual documentation of test execution

### 3. 📝 BDD Testing Examples
- **`counter.feature`** - Counter behavior in natural language
- **`simple-form.feature`** - Form interactions described as user stories
- **`simple.steps.js`** - How to implement step definitions

## Installation

1. **Clone or create the project:**
   ```bash
   # Navigate to the project directory
   cd vue-integration-test-boilerplate
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Development

### Start Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Available Pages
- **Home** (`/`): Simple component demonstrations
- **Form Demo** (`/form`): Comprehensive form with counter, user registration, and CRUD operations

## Testing

### Unit Tests (Vitest)
Run unit tests for individual components and stores:
```bash
npm run test:unit        # Run once
npm run test:unit:watch  # Watch mode
```

### E2E Tests (Playwright)
Run end-to-end tests across different browsers:
```bash
npm run test:e2e         # Headless mode
npm run test:e2e:headed  # With browser UI
npm run test:e2e:debug   # Debug mode
```

### Cucumber BDD Tests
Run behavior-driven development tests with Playwright integration:
```bash
npm run test:cucumber         # Headless mode
npm run test:cucumber:headed  # With browser UI
npm run test:cucumber:slow    # Slow motion for debugging
```

### Integration Tests
Run combined E2E and Cucumber tests:
```bash
npm run test:integration
```

### Run All Tests
Execute all test suites:
```bash
npm run test:all
```

### Test Reports
View test reports after running tests:
```bash
npm run reports:playwright  # Open Playwright HTML report
npm run reports:cucumber    # Open Cucumber HTML report
```

## 📖 Quick Examples

### 🧪 Unit Test Example
```javascript
// tests/unit/SimpleCounter.test.js
import { mount } from '@vue/test-utils';
import SimpleCounter from '@/components/SimpleCounter.vue';

it('increments count when button is clicked', async () => {
  const wrapper = mount(SimpleCounter);
  
  await wrapper.find('[data-testid="increment-button"]').trigger('click');
  
  expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('1');
});
```

### 🔗 Integration Test Example  
```javascript
// tests/e2e/simple-integration.spec.js
import { test, expect } from '@playwright/test';

test('counter functionality works', async ({ page }) => {
  await page.goto('/form');
  await page.locator('[data-testid="increment-btn"]').click();
  await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 1');
});
```

### 📝 BDD Test Example
```gherkin
# tests/features/counter.feature
Feature: Counter Functionality
  Scenario: Incrementing the counter
    Given I am on the form demo page
    When I click the increment button
    Then the counter should display "Count: 1"
```

## 🎓 For Teachers

### Suggested Teaching Order
1. **Start with Unit Tests** - Show how to test individual components
2. **Move to Integration Tests** - Demonstrate testing user workflows  
3. **Introduce BDD** - Bridge the gap between technical and business requirements

### Key Concepts to Emphasize
- **Test Isolation** - Each test should be independent
- **Reliable Selectors** - Use `data-testid` instead of CSS classes
- **Clear Test Names** - Tests should describe expected behavior
- **AAA Pattern** - Arrange, Act, Assert

### Discussion Points
- When to use each type of testing
- Cost vs. benefit of different test types
- How testing fits into the development workflow

## Code Quality

### Linting
```bash
npm run lint
```

### Formatting
```bash
npm run format
```

## Building for Production
```bash
npm run build
```

## Browser Support

The project supports:
- Chrome/Chromium
- Firefox
- Safari/WebKit

## 🚀 Next Steps for Students

1. **Practice Writing Tests** - Add tests for edge cases and error scenarios
2. **Create New Components** - Build components using TDD (Test-Driven Development)
3. **Experiment with BDD** - Write new feature files for different user stories
4. **Learn Advanced Patterns** - Explore mocking, fixtures, and page objects

## 📸 Screenshot Documentation

Integration tests automatically capture screenshots showing:
- ✅ User interactions and form submissions
- ✅ Counter functionality progression  
- ✅ Form validation states
- ✅ Complete user workflows

**View screenshots**: Check the `screenshots/` folder after running `npm run test:e2e`

## 🐛 Troubleshooting

### Common Issues
- **Tests fail to run**: Make sure `npm install` and `npx playwright install` completed successfully
- **Playwright tests timeout**: Ensure the dev server is running on port 5173
- **Import errors**: Check file paths and component names

### Helpful Commands
```bash
# Run specific test file
npx vitest run tests/unit/BaseButton.test.js

# Debug Playwright tests with visual feedback
npx playwright test --debug

# View test reports (includes screenshots)
npm run reports:playwright
npm run reports:cucumber

# Regenerate screenshots
rm -rf screenshots && npm run test:e2e
```

## 📚 Additional Learning Resources

- [TEACHING-GUIDE.md](./TEACHING-GUIDE.md) - Detailed teaching guide with exercises
- [Vitest Documentation](https://vitest.dev/) - Unit testing framework
- [Playwright Documentation](https://playwright.dev/) - E2E testing tool
- [Cucumber Documentation](https://cucumber.io/docs/cucumber/) - BDD framework

---

**Perfect for:** Bootcamps, university courses, self-study, and team training sessions!

This project provides a gentle introduction to testing concepts without overwhelming complexity. 🎯
