# OrangeHRM — Playwright Tests

UI automation tests for [OrangeHRM](https://opensource-demo.orangehrmlive.com), an open-source HR management system used as a realistic practice target.

Written in **TypeScript** with [Playwright](https://playwright.dev/) using the **Page Object Model (POM)** pattern — page classes live in `pages/` and keep selectors/interactions separate from test logic.

## Test Coverage

| Spec | What it covers |
|------|----------------|
| `login.spec.ts` | Successful login, invalid credential error message, logout flow |
| `admin.spec.ts` | Admin module — searching users, filtering by role (e.g., ESS) |
| `pim.spec.ts` | PIM module — adding a new employee and verifying in Employee List |
| `my-info.spec.ts` | "My Info" page — updating personal details and verifying persistence after reload |
| `header.page.ts` | Shared header elements (profile menu, logout) — used across specs |

## Running the Tests

```bash
npm install
npx playwright install
npx playwright test
```

## Notes

- Demo credentials used: `Admin` / `admin123`.
- Tests run against the public demo instance, so results depend on site availability and demo data state.
