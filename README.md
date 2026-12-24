# Frontend Architecture Test — AI-Assisted Development Challenge

A Vue 3 and TypeScript storefront with a searchable catalog, cart drawer and simulated checkout. The eight products keep their original IDs, Traditional Chinese names and NT$ prices. The original image files were missing, so the catalog and cart share one locally bundled image with eight AI-generated product illustrations.

## Run locally

Use Node.js 22.12 or later. Install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Run the following in a separate terminal. The build type-checks the project and creates a self-contained `dist/index.html` that opens offline. The root `index.html` is the Vite entry point.

```sh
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

Press Enter or leave the quantity field to apply an edit. Invalid entries restore the last accepted value. Search filters the eight local names immediately. Filtering leaves the cart intact. Cart state lives in memory and resets on refresh.

Checkout locks cart mutations until the simulated request finishes. A failed request leaves the cart available for retry. No payment or order data leaves the page.

## AI-assisted development record

The original page reproduced the quantity bug in Chromium at 390 px. After adding one product, opening the cart and pressing +, the count became 2 and the drawer closed. Replacing the cart HTML detached the clicked button. The document click listener then treated it as an outside click. Keyed Vue rows now preserve the controls, and native dialogs handle dismissal without a document click listener.

The refactor also replaced duplicate catalog renderers with a computed filter and moved quantity validation and totals into Pinia. During browser testing, consecutive invalid edits exposed a field reset bug. The quantity control now keeps a draft separate from the accepted cart value.

## Testing

Vitest checks the cart and product loading logic. Playwright runs five scenarios in desktop and mobile Chromium. See the [QC record](QC.md) for the tested cases and results.
