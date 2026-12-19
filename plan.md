Read AGENTS.md and create a plan.md file in the root directory
using the following development plan.

# Quickeee Engineering Assignment - Development Plan

## Objective

Build a responsive clothing e-commerce application with five
screens, covering the complete shopping and mock payment flow.

## Phase 1: Project Setup

- [x] Initialize React application using Vite.
- [x] Install required dependencies.
- [x] Create a simple folder structure.
- [x] Configure React Router.
- [x] Create shared Header and Footer components.
- [x] Set up global CSS.

## Phase 2: Mock Data and Shared State

- [x] Create JSON data for at least 12 clothing products.
- [x] Include product ID, brand, name, image, category,
      selling price, MRP and available sizes.
- [x] Create JSON data for at least 5 coupons.
- [x] Include flat and percentage-based coupons.
- [x] Create a BagContext using React Context API.
- [x] Implement localStorage persistence for bag and coupon.
- [x] Create reusable price calculation functions.
- [x] Create an Indian currency formatting function.

## Phase 3: Product Listing Page

- [x] Display at least 12 products.
- [x] Display image, brand, name, price, MRP and discount.
- [x] Implement price sorting: low to high and high to low.
- [x] Implement sorting by discount.
- [x] Implement category filtering.
- [x] Implement size selection before adding to bag.
- [x] Display live bag item count in the header.
- [x] Implement loading and empty states.

## Phase 4: Bag Page

- [x] Display all selected products.
- [x] Implement quantity increment and decrement.
- [x] Implement product removal.
- [x] Allow changing product size.
- [x] Calculate total MRP.
- [x] Calculate product discount.
- [x] Calculate coupon discount.
- [x] Calculate delivery fee.
- [x] Apply free delivery for orders above Rs. 999.
- [x] Otherwise charge Rs. 49 for delivery.
- [x] Show remaining amount required for free delivery.
- [x] Display final payable amount.
- [x] Add navigation to coupons and checkout.
- [x] Display applied coupon with removal option.
- [x] Implement empty bag state.

## Phase 5: Coupons Page

- [x] Display at least 5 coupons.
- [x] Show code, title, description, minimum order and expiry.
- [x] Separate available and unavailable coupons.
- [x] Display reasons for unavailable coupons.
- [x] Support flat discounts.
- [x] Support percentage discounts with maximum limits.
- [x] Allow only one active coupon.
- [x] Implement manual coupon code entry.
- [x] Validate minimum order amount and expiry.
- [x] Display clear validation errors.
- [x] Return to bag after applying a coupon.
- [x] Revalidate coupons when bag contents change.

## Phase 6: Checkout and Payment Page

- [x] Display a mock saved delivery address.
- [x] Allow adding or changing the delivery address.
- [x] Display final order summary.
- [x] Keep order summary sticky on mobile.
- [x] Display order summary in side panel on desktop.

### UPI Payment

- [x] Provide Google Pay, PhonePe and Paytm options.
- [x] Allow manual UPI ID entry.
- [x] Validate UPI ID format.

### Card Payment

- [x] Format card number in groups of four digits.
- [x] Validate card number, expiry, CVV and cardholder name.
- [x] Detect Visa, Mastercard and RuPay card types.
- [x] Use dummy card details only.
- [x] Never persist card details.

### Net Banking

- [x] Display popular banks.
- [x] Provide a full mock bank list.
- [x] Validate bank selection.

### Cash on Delivery

- [x] Allow COD only for orders below Rs. 5,000.

### Payment Processing

- [x] Display exact payable amount on Pay button.
- [x] Disable the button when payment details are invalid at submission.
- [x] Implement mock payment processing.
- [x] Prevent duplicate payment submissions.
- [x] Create mock order details.
- [x] Navigate to payment success page.

## Phase 7: Payment Success Page

- [x] Display animated success confirmation.
- [x] Display generated order ID.
- [x] Display amount paid or payable on delivery.
- [x] Display payment method.
- [x] Display order date and time.
- [x] Display purchased items.
- [x] Display estimated delivery date.
- [x] Implement Continue Shopping button.
- [x] Clear bag and coupon when continuing shopping.
- [x] Return to product listing page.

## Phase 8: UI and Responsiveness

- [x] Create an original clothing store visual identity.
- [x] Maintain consistent colors, typography and spacing.
- [x] Improve product cards and buttons.
- [x] Add visible footer on every screen.
- [x] Add meaningful loading, empty and error states.
- [ ] Test layouts from 360px to 1440px.
- [x] Verify keyboard accessibility and visible focus in the implementation.
- [x] Add simple CSS transitions and animations.

## Phase 9: Manual Testing

- [-] Automated tests skipped to prioritize mandatory implementation.
- [ ] Manually test price and delivery fee boundary conditions.
- [ ] Manually test coupon eligibility and discount calculations.
- [ ] Manually test payment validation and COD eligibility.
- [ ] Manually test bag persistence after refresh.
- [ ] Test complete shopping flow manually.
- [ ] Fix identified bugs.
- [x] Verify production build.

## Phase 10: Documentation and Submission

- [x] Create README.md with setup instructions.
- [x] Document technology choices.
- [x] Document design decisions and trade-offs.
- [x] Document future improvements.
- [ ] Push code to a public GitHub repository.
- [ ] Deploy application on Vercel.
- [ ] Verify navigation on the deployed application.
- [ ] Capture mobile and desktop screenshots of all five pages.
- [ ] Record a 1-2 minute demonstration video.
- [ ] Prepare final submission links.

## Business Rules

- All monetary values must use Indian currency formatting.
- Delivery is free when the eligible subtotal exceeds Rs. 999.
- Otherwise, delivery costs Rs. 49.
- Only one coupon can be applied at a time.
- Coupons must satisfy minimum order and expiry conditions.
- Percentage coupons must respect their maximum discount.
- Discounts cannot exceed the applicable subtotal.
- COD is available only below Rs. 5,000.
- Bag, coupons and totals must remain synchronized.
- All payment processing is mocked.
- Do not store sensitive payment information.

## Development Priority

Complete all mandatory requirements before implementing
nice-to-have features.

