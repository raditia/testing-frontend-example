# Vue.js Testing Tutorial - Teaching Guide

This project demonstrates three essential types of testing in modern web development: **Unit Testing**, **Integration Testing**, and **Behavior-Driven Development (BDD) Testing**.

## 🎯 Learning Objectives

After working through this project, students will understand:

1. **Unit Testing** - Testing individual components and functions in isolation
2. **Integration Testing** - Testing how multiple components work together
3. **BDD Testing** - Testing user behavior using natural language scenarios

---

## 📚 Testing Types Overview

### 1. Unit Testing (Vitest + Vue Test Utils)

**What it tests:** Individual components, functions, and stores in isolation  
**Why it's important:** Catches bugs early, ensures components work as expected  
**Tools:** Vitest, Vue Test Utils

#### Examples in this project:
- `tests/unit/BaseButton.test.js` - Tests button component behavior
- `tests/unit/SimpleCounter.test.js` - Tests counter component logic  
- `tests/unit/counter.store.test.js` - Tests Pinia store functionality

#### Key Concepts:
```javascript
// Mount a component
const wrapper = mount(BaseButton, { props: { text: 'Click Me' } });

// Test rendering
expect(wrapper.text()).toBe('Click Me');

// Test user interactions
await wrapper.trigger('click');
expect(wrapper.emitted('click')).toHaveLength(1);
```

### 2. Integration Testing (Playwright)

**What it tests:** How components work together in a real browser  
**Why it's important:** Ensures the complete user workflow functions correctly  
**Tools:** Playwright

#### Examples in this project:
- `tests/e2e/simple-integration.spec.js` - Tests complete page functionality
- **📸 Visual Evidence:** Screenshots are automatically captured during tests

#### Key Concepts:
```javascript
// Navigate to page
await page.goto('/form');

// Interact with elements
await page.locator('[data-testid="increment-btn"]').click();

// Assert results
await expect(page.locator('[data-testid="counter-display"]')).toContainText('Count: 1');

// Capture screenshot for documentation
await page.screenshot({ 
  path: 'screenshots/test-step.png',
  fullPage: true 
});
```

#### 📸 **Screenshot Documentation Feature**
- Screenshots are automatically saved to the `screenshots/` folder
- Each test creates its own subfolder for organization
- Screenshots show the progression of user interactions
- Perfect for debugging and demonstrating test results to stakeholders

### 3. BDD Testing (Cucumber + Playwright)

**What it tests:** User behavior described in natural language  
**Why it's important:** Bridges communication between developers, testers, and stakeholders  
**Tools:** Cucumber.js, Playwright

#### Examples in this project:
- `tests/features/counter.feature` - Counter behavior scenarios
- `tests/features/simple-form.feature` - Form interaction scenarios
- `tests/step-definitions/simple.steps.js` - Step implementations

#### Key Concepts:
```gherkin
Feature: Counter Functionality
  Scenario: Incrementing the counter
    Given I am on the form demo page
    When I click the increment button
    Then the counter should display "Count: 1"
```

---

## 🏗️ Project Structure (Simplified)

```
src/
├── components/
│   ├── BaseButton.vue          # Simple button component
│   ├── BaseInput.vue           # Basic input component  
│   └── SimpleCounter.vue       # Counter demo component
├── stores/
│   └── counter.js              # Basic counter store
└── views/
    └── FormDemo.vue            # Main demo page

tests/
├── unit/                       # Unit tests
│   ├── BaseButton.test.js
│   ├── SimpleCounter.test.js
│   └── counter.store.test.js
├── e2e/                        # Integration tests
│   └── simple-integration.spec.js
├── features/                   # BDD feature files
│   ├── counter.feature
│   └── simple-form.feature
└── step-definitions/           # BDD step implementations
    ├── simple.steps.js
    └── hooks.js
```

---

## 🧪 Running the Tests

### Prerequisites
```bash
npm install
npx playwright install
```

### Unit Tests
```bash
# Run all unit tests
npm run test:unit

# Run with watch mode (recommended for development)
npm run test:unit:watch

# Run with coverage
npm run test:coverage
```

### Integration Tests  
```bash
# Run headless (CI/CD)
npm run test:e2e

# Run with browser UI (debugging)
npm run test:e2e:headed

# Debug mode
npm run test:e2e:debug
```

### BDD Tests
```bash
# Run headless
npm run test:cucumber

# Run with browser UI
npm run test:cucumber:headed

# Run in slow motion (for teaching)
npm run test:cucumber:slow
```

---

## 🎓 Teaching Exercises

### Exercise 1: Unit Testing Practice

1. **Examine `SimpleCounter.test.js`**
   - Notice how each test focuses on one specific behavior
   - See how we test props, events, and user interactions
   - Practice: Add a test for negative numbers

2. **Examine `BaseButton.test.js`**
   - See how we test component properties and states
   - Notice the use of data-testid for reliable element selection
   - Practice: Add a test for keyboard events

### Exercise 2: Integration Testing Practice

1. **Study `simple-integration.spec.js`**
   - Notice how tests interact with the real DOM
   - See how we test complete user workflows
   - Practice: Add a test for form validation errors

2. **Understanding page interactions**
   - Learn about waiting for elements
   - See how to fill forms and click buttons
   - Practice: Add tests for keyboard navigation

### Exercise 3: BDD Testing Practice

1. **Read the feature files**
   - `counter.feature` - Notice the natural language
   - `simple-form.feature` - See how user stories translate to tests
   - Practice: Write a new scenario for edge cases

2. **Study step definitions**
   - `simple.steps.js` - See how English steps become code
   - Notice reusable step patterns
   - Practice: Add steps for new scenarios

---

## 🔍 Key Testing Principles Demonstrated

### 1. Test Structure (AAA Pattern)
```javascript
it('increments count when button is clicked', async () => {
  // Arrange - Set up the test
  const wrapper = mount(SimpleCounter);
  
  // Act - Perform the action
  await wrapper.find('[data-testid="increment-button"]').trigger('click');
  
  // Assert - Check the result
  expect(wrapper.find('[data-testid="counter-value"]').text()).toBe('1');
});
```

### 2. Test Isolation
- Each test is independent
- Tests don't depend on other tests
- Fresh state for every test

### 3. Reliable Element Selection
```javascript
// ✅ Good - Uses data-testid
await page.locator('[data-testid="submit-btn"]').click();

// ❌ Bad - Relies on CSS classes that might change
await page.locator('.btn.btn-primary').click();
```

### 4. Clear Test Names
```javascript
// ✅ Good - Describes the expected behavior
it('displays error message when email is invalid')

// ❌ Bad - Unclear what it's testing  
it('test email validation')
```

---

## 🚀 Next Steps for Students

1. **Practice writing tests** for the existing components
2. **Add new components** and write tests for them
3. **Experiment with different test scenarios**
4. **Try test-driven development (TDD)** - write tests first!

## 📖 Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)

---

## 💡 Common Testing Patterns

### Testing Props
```javascript
const wrapper = mount(Component, {
  props: { message: 'Hello' }
});
expect(wrapper.props('message')).toBe('Hello');
```

### Testing Events
```javascript
await wrapper.trigger('click');
expect(wrapper.emitted('click')).toHaveLength(1);
```

### Testing Computed Properties
```javascript
const store = useCounterStore();
store.count = 5;
expect(store.doubleCount).toBe(10);
```

### Testing Async Operations
```javascript
await page.locator('[data-testid="button"]').click();
await expect(page.locator('[data-testid="result"]')).toBeVisible();
```

This simplified project provides a solid foundation for understanding testing concepts without overwhelming complexity!