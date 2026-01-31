# kavindya

A Playwright-based automated testing project for end-to-end testing.

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or navigate to the project directory:
```bash
cd playwright-project
```

2. Install project dependencies:
```bash
npm install
```

This will install all required packages including Playwright and its test runner.

## Running Tests

Run all tests:
```bash
npx playwright test
```

Run tests in a specific file:
```bash
npx playwright test tests/example.spec.ts
```

Run tests in headed mode (with visible browser):
```bash
npx playwright test --headed
```

Run tests in debug mode:
```bash
npx playwright test --debug
```

View test report:
```bash
npx playwright show-report
```

## Project Structure

- `tests/` - Contains test specifications
- `playwright.config.ts` - Playwright configuration file
- `greeting.js` - Utility file
- `playwright-report/` - Generated test reports
- `test-results/` - Test execution results

## Additional Resources

For more information about Playwright, visit [Playwright Documentation](https://playwright.dev)
