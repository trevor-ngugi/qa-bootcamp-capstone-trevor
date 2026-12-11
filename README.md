# QA Bootcamp Week 4 Capstone

This project contains UI and API automated tests for the Toolshop product discovery functionality.

The tests focus on verifying that shoppers can find products through search, filter products by category, and retrieve products in the correct price order.

The suite uses Playwright with TypeScript and follows the Page Object Model (POM) for UI automation.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). 

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## How to Run the Tests

Run these three commands from the project root directory.

1. Install dependencies

```bash 
npm install
```

2. Run all tests

```bash 
npx playwright test
```

3. View the HTML test report

```bash 
npx playwright show-report
```

### What the Test Suite Covers
#### UI Tests
| Scenario ID | Test scenario | Coverage |
|-------------|---------------|----------|
| TC01 | Positive product search | Checks that searching for an existing product returns relevant results. |

#### API Test

| Scenario ID | Test scenario | Coverage |
|-------------|---------------|----------|
| TC05 | Positive product search | Checks the API response and verifies that returned product names match the search term. |
| TC08 | API price sorting | Checks that products are returned in ascending price order. |

**What the Suite Does Not Cover**

The current suite does not provide complete coverage of all product discovery requirements.

The following scenarios are not currently automated:

- **TC02 – UI negative product search:** Search behaviour when no matching products exist.
- **TC04 – UI price range filter:** Filtering products using minimum and maximum prices.
- **TC06 – API negative product search:** API behaviour when a search returns no matching products.
- **TC07 – API category filter:** Category filtering through the API.

Other exclusions include:

- Performance and load testing.
- Security testing.
- Cross-browser and comprehensive mobile testing.
- Testing every possible search term, category and price combination.
- Full catalogue-wide sorting across multiple API pages, unless pagination is explicitly covered.

## Project Status

The current suite provides initial automated coverage of the core product discovery functionality.

Further testing is required to cover negative search behaviour, price range filtering and API category filtering.

