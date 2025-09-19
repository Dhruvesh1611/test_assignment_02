# Playwright API Test Suite

This project contains a suite of Playwright tests for a Next.js application's API endpoints. The tests are designed to verify the functionality of various API endpoints related to company data.

## Project Structure

-   `src/app/api/`: Contains the Next.js API routes.
-   `src/tests/`: Contains the Playwright test files.
-   `playwright.config.js`: Configuration file for Playwright.
-   `next.config.mjs`: Configuration file for Next.js.
-   `.env`: Environment variables, including the MongoDB connection string.

## API Endpoints Tested

The following API endpoints are covered by the test suite:

1.  `/api/companies/count`
2.  `/api/companies/top-paid`
3.  `/api/companies/by-skill/:skill`
4.  `/api/companies/by-location/:location`
5.  `/api/companies/headcount-range`
6.  `/api/companies/benefit/:benefit`

## Running the Tests

To run the tests, use the following command:

```bash
npx playwright test
```
