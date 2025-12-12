# Bug Report — Example

## Title

Checkout shows success but order is not created — Orders — blocks purchases

---

## Severity / Priority

- Severity: Critical
- Priority: P0

---

## Environment

| Field | Value |
|---|---|
| Environment | UAT |
| Build / Version | v2.5.0-rc3 |
| Browser / Device | Chrome 131 |
| OS | Windows 11 |
| User Role | Customer |
| Feature Flags | PAYMENTS_V2=true |

---

## Description

After completing payment, UI shows “Payment successful” and redirects to confirmation, but the order does not appear in order history and no confirmation email is sent. This blocks revenue and causes customer confusion.

---

## Steps to Reproduce

1. Login as `customer@testmail.com`
2. Add `prod-001` to cart
3. Checkout using card `4242 4242 4242 4242`
4. Confirm payment
5. Navigate to Orders page

---

## Actual Result

- UI shows success
- Orders list does not contain the new order
- No email notification

---

## Expected Result

- Order is created and visible in history
- Confirmation email sent

---

## Reproducibility

- Frequency: Often
- Repro rate: ~7/10

---

## Evidence

- Screenshot: `checkout-success.png`
- Video: `order-missing.mp4`
- Network:
  - `POST /payments/confirm` → 200 OK
  - `POST /orders` → 500 Internal Server Error
- Console:
  - `TypeError: cannot read property 'id' of undefined`

---

## Impact / Business Risk

- Blocks purchases (revenue loss)
- Data inconsistency between payment and order system

---

## Suspected Root Cause (Optional)

Order creation fails when payment confirmation response lacks `customerId` field under certain retry paths.

---

## Workaround

None.

---

## Acceptance Criteria for Fix

- [ ] Order is created reliably after payment confirmation
- [ ] Error handling shows failure if order creation fails
- [ ] E2E test added to cover retry path
- [ ] Verified in UAT + Staging
