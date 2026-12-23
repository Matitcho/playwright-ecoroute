# EcoRoute Playwright E2E Suite

33 automated test cases for https://ecorouteai.com. All passed in the latest run.
Test case matrix: [docs/test-matrix.md](docs/test-matrix.md)

## Setup
    npm install
    npx playwright install chromium
    copy .env.example .env.test

In `.env.test`, set `LOGIN_PATH=/login` and add a username and password to both
`TEST_USER_*` and `SETUP_USER_*`. The account must still be on Account Setup Step 1.

## Run
    npm test
    npm run report

## Structure
    tests/e2e/       specs by feature
    tests/fixtures/  shared fixtures and login setup
    pages/           page objects
    utils/           helpers
    test-data/       test data

## Scope and limitations
- Covered: authentication, welcome page, collection area selection, mobile and desktop checks, login server error.
- Not covered: trip details, history, profile and CSV import.
- TC-41 and TC-48 failed once before the setup wait was improved.
- Continue is mocked or blocked, so area selections are not saved.
