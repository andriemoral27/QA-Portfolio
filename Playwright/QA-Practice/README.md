# QA Practice — Playwright Tests

UI automation tests for [qa-practice.com](https://www.qa-practice.com), a public site designed for practicing Selenium/Playwright element interactions.

Written in **TypeScript** with [Playwright](https://playwright.dev/).

## Test Coverage

| File | What it covers |
|------|----------------|
| `alert.spec.ts` | Alert boxes and confirmation dialogs (accept/dismiss) |
| `buttons.spec.ts` | Button click interactions |
| `checkbox.spec.ts` | Checkbox selection and state verification |
| `inputs.spec.ts` | Text input fields |
| `newtab.spec.ts` | Opening and handling new browser tabs |
| `select.spec.ts` | Dropdown select elements |
| `textarea.spec.ts` | Multi-line text area input |

## Running the Tests

```bash
npm install
npx playwright install
npx playwright test
```

## Notes

- Tests target live public pages, so they depend on site availability.
- Dialog tests use Playwright's `page.on('dialog')` handler to accept or dismiss browser popups.
