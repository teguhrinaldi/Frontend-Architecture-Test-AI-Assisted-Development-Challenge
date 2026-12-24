# Storefront quality checks

Tested on 24 December 2026 with Node.js 22.23.2, Vitest 4.1.12 and Playwright 1.63.0 on Windows. The browser suite used Chromium at 1366 × 900 and 390 × 844 with mobile emulation.

| Objective | Checks performed | Result |
| --- | --- | --- |
| Confirm removal and checkout | Cancel an explicit removal, remove both units from one line, decrement at one, press Escape, confirm the final removal, verify empty checkout is disabled. Cancel and confirm checkout, check pending controls and verify focus returns to the cart. | Pass |
| Notify on add | Verify the product name and count after consecutive additions, manual dismissal and automatic expiry. | Pass |
| Count units and total price | Add two headphones and one watch. Verify 3 units and NT$ 14,997. Set headphones to 12. Verify 13 units and NT$ 44,987. | Pass |
| Search the eight products | Match a partial Chinese name and mixed-case USB with surrounding spaces. Verify empty results, clear the filter and check the cart is unchanged. | Pass |
| Update multiple units | Click + five times and − twice without reopening the drawer. Commit 12 by pressing Enter and 999 by leaving the field. Reject empty, text, zero, negative, fractional and overflow inputs while retaining the prior quantity. | Pass |

## Automated checks

| Command | Outcome |
| --- | --- |
| `npm ci` | Clean installation succeeded in a separate directory. |
| `npm run build` | Type check and single-file production build passed. |
| `npm test` | 12 of 12 unit tests passed, including failed requests, retry, unknown product IDs and duplicate checkout prevention. |
| `npm run test:e2e` | 10 of 10 browser tests passed across the two viewports. |
| `npm audit` | No vulnerabilities reported for the installed dependency tree. |

See [cart tests](tests/unit/cart.test.ts), [catalog tests](tests/unit/products.test.ts) and [browser scenarios](tests/e2e/store.spec.ts).

## Additional checks

- Checked widths of 320, 390, 591, 881, 1024, 1161 and 1366 px for horizontal page overflow. The 1161 px layout was adjusted and retested to keep the product price on one line.
- Used touch emulation at 320 × 640 on both the dev server and the offline production HTML. Added all eight products, changed the first quantity to 25 and checked out with 32 units for NT$ 94,568. Focus returned to the cart button.
- Checkout uses a mock service. No real payments, physical devices, Firefox or Safari were tested.
