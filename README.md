# Frontend Architecture Test — AI-Assisted Development Challenge

A Vue 3 + TypeScript refactor of the supplied single-file storefront. The original eight product IDs, names, prices, Traditional Chinese interface, NT$ currency and asynchronous mock behavior are preserved. No backend, payments or real image files were supplied; product symbols are intentional placeholders.

## Run locally

Node.js 20+ recommended.

```sh
npm install
npm run dev
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

## Architecture

- Vue 3 Composition API and typed props/emits for reusable presentation components.
- Pinia cart store owns mutations and computed totals; quantity is an integer from 1 to 999 per line.
- Product service isolates mock asynchronous operations; useProducts manages loading, errors and search.
- BaseDialog uses native modal behavior for focus, keyboard Escape, and confirmation.
- CartDrawer, CartItem, QuantityControl, ProductList, ProductCard, AppHeader, and ToastList have distinct responsibilities.
- Shared CSS uses design tokens, responsive grids, fluid dimensions and accessible focus indicators.

## Requirement mapping

| Requirement | Implementation |
| --- | --- |
| Checkout/remove confirmation | BaseDialog, explicit request/confirm flow, decrement at one prompts removal |
| Add notification | useToast, timed dismissible notifications |
| Total quantity | Pinia computed getter counts units |
| Product search | Search input, reactive filtering, empty results |
| Multiple quantities | Direct integer entry and increment/decrement; invalid values rejected |

Checkout is a simulation, not a payment integration. It locks mutations and disables repeat submission while pending. Search is local and synchronous, so debouncing an eight-item catalog is unnecessary. No global resize or click listeners, inline handlers, or HTML-string injection remain.

## AI-assisted development record

The supplied HTML was reviewed first; existing functionality and deliberately flagged issues were identified. AI was asked to propose a proportionate architecture, implement focused components and state, and verify each acceptance scenario including quantity boundaries and checkout race conditions. The original quantity arithmetic already supported deltas; a reproducible failure was not established, so direct multi-unit entry and validation were added rather than claiming a root cause. Human reviewers should inspect the test outcomes and explain each architectural choice.

## Testing

Unit tests cover repeat additions, total price/quantity, bulk updates, invalid and overflow quantities, missing IDs, removal, clearing and search. Playwright covers the full storefront flow at desktop and mobile sizes. See the QC record for the actual execution results.
