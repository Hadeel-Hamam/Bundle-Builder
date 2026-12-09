# Bundle Builder

A front-end implementation of the "Bundle Builder" product configurator, built from the provided Figma design.

Users move through four steps (cameras, plan, sensors, accessories), set quantities per product and per colour variant, and see a live summary with totals, savings and the monthly price.

## Live demo

[Try the Bundle Builder](https://bundle-builder-hadeel.vercel.app/)

## Tech stack

- React + TypeScript
- Vite
- Plain CSS (one stylesheet per component, no UI framework)
- React Context + useReducer for state
- localStorage for persistence

## Getting started

### Prerequisites

Node.js 20.19+ or 22.12+ (required by the Vite version used here).

### Install and run

```
npm install
npm run dev
```

Open the local URL printed in the terminal.

### Build and preview

```
npm run build
npm run preview
```

### Lint

```
npm run lint
```

## Project structure

```
src/
  components/
    Builder/
      Accordion.tsx / Accordion.css
      ProductCard.tsx / ProductCard.css
    Review/
      ReviewPanel.tsx / ReviewPanel.css
    ui/
      QuantityStepper.tsx / QuantityStepper.css
  data/
    bundle.json
  state/
    bundleState.ts      reducer, makeKey and the initial state
    bundleContext.ts    the context object
    BundleProvider.tsx  provider that wires reducer + storage
    selectors.ts        derived data (quantities, review lines, totals)
    storage.ts          localStorage load/save
  types/
    index.ts            Product, Variant, Step, BundleData
  App.tsx
  main.tsx
public/
  images/               product and step images exported from the Figma
```

## How it works

**Data-driven.** Step and product content comes from `src/data/bundle.json`: steps, products, prices, badges, colour variants and the starting quantity of each product (`defaultQty`). The shipping row, guarantee graphic, checkout placeholder and 12-month financing calculation are fixed in the UI. Adding a product or a step is a data change, not a component change.

**State.** One reducer holds three things:

- `quantities`: a map from key to quantity. The key is `productId:variantId` (or `productId:default` when a product has no variants). Keeping the variant inside the key is what lets the same camera hold a different quantity per colour.
- `selectedVariant`: the active colour for each product.
- `openStep`: which accordion step is expanded.

**The review panel is derived, not duplicated.** `getReviewLines()` filters the same state to the lines with a quantity above zero, and `getTotals()` sums them. The builder and the summary can never disagree.

**Persistence.** Clicking **Save my system for later** writes the current state to localStorage. On a later visit or refresh, the saved state is restored through `useReducer`'s lazy initializer. Changes made after saving are not persisted until the link is clicked again.

**Quantity rules.** `defaultQty` sets the starting quantity only; quantities can be changed freely with the steppers. The required item (Wyze Sense Hub) is added when a product is selected and has disabled steppers.

## Decisions and notes

1. **Totals are calculated from the card prices.** The numbers in the Figma summary do not fully match the card prices (for example Wyze Cam Pan v3 is $34.98 on the card but $23.99 in the summary). I treated the card prices as the source of truth and computed the summary from them, so the final total can differ slightly from the static numbers in the design. This keeps the app consistent when quantities change.

2. **Font.** The design uses Gilroy, which is a commercial font and cannot be redistributed in a public repository. The project uses Plus Jakarta Sans (Google Fonts, weights 400/500/600/700) instead. Because the two fonts have different letter widths and metrics, some text wraps differently and spacing can look slightly less tight than the Figma. Sizes, weights and colours follow the design.

3. **Monthly price.** The "as low as $X/mo" figure is derived from the discounted total divided by 12 months, so it updates with the bundle. The design does not state a plan length, so 12 months is an assumption.

4. **Responsive behaviour.**
   - Desktop (above 992px): the builder and review panel sit side by side, with a two-column product grid.
   - Mid-size screens (768–992px): the review panel sits below the builder, with a four-column product grid.
   - Narrow screens (below 768px): the review panel sits below the builder, with a single-column product grid.

5. **Images.** All product and step images are exported from the provided Figma and live in `public/images`.

## Not included

- Checkout is a UI placeholder: there is no backend, cart or payment integration.
- No automated tests.
- The saved bundle is per browser (localStorage) and is not synced across devices.
