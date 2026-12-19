# Quickeee Studio

A responsive, frontend-only clothing e-commerce experience built for the Quickeee Engineering Assignment. It covers product discovery, bag management, coupons, mock checkout, and order confirmation without a backend or real payment processing.

## Features

- **Shop:** 12 clothing products with category filtering, sorting, size selection, calculated discounts, and live bag count.
- **Bag:** quantity and size updates, item removal, delivery progress, coupon status, and a shared price summary.
- **Coupons:** five flat and percentage offers, eligibility feedback, manual code entry, and one active coupon at a time.
- **Checkout:** mocked delivery address, UPI, card, net-banking, and COD selections with client-side validation.
- **Success:** persisted order confirmation with items, payment method, address, amount, and delivery estimate.

## Technology

- React with Vite and React Router DOM
- JavaScript (ES6) and plain CSS
- React Context API for shared bag state
- JSON files for product and coupon mock data
- `localStorage` for bag, coupon, and latest-order persistence

React keeps screen state and UI components simple and reusable. Plain CSS provides a lightweight, custom fashion-store visual identity without a UI library. JSON data and `localStorage` keep the project fully frontend-only, matching the assignment's mocked backend and payment requirement.

## Project structure

```text
src/
  components/   Shared header, footer, product card, and price summary
  context/      Bag state and persistence
  data/         Product and coupon JSON data
  pages/        Product listing, bag, coupons, checkout, and success screens
  styles/       Global responsive CSS
  utils/        Pricing and currency helpers
```

## Local setup

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To create a production bundle:

```bash
npm run build
```

## Business rules

- Prices use Indian currency formatting.
- Delivery is free when the selling-price subtotal is above ₹999; otherwise it is ₹49. Empty bags have no delivery fee.
- Product discount is calculated from MRP and selling price.
- Only one valid coupon can be active. Coupon eligibility checks expiry and minimum order amount; percentage discounts honour their maximum cap.
- COD is available only when the final payable amount is below ₹5,000.

## Mock payments and persistence

Payments are simulated only. Card number, CVV, and other payment credentials are never stored. The bag and applied coupon persist through refreshes, while a safe latest-order snapshot is saved separately so the success page can be refreshed.

## Design decisions

Quickeee Studio uses a neutral editorial palette, compact product grid, consistent image ratios, and high-contrast action buttons. The bag and checkout use a two-column layout with a sticky summary where space allows, then collapse to a single column on smaller screens. Forms use visible labels and keyboard-focus styles.

## Future improvements

- Connect products, inventory, user accounts, and orders to an API.
- Add authenticated address management and real payment integration.
- Add server-side validation, image optimization, and automated test coverage.
- Complete manual cross-browser and device verification before release.
