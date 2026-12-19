export function getTotalMrp(items) {
  return items.reduce((total, item) => total + item.mrp * item.quantity, 0)
}

export function getSubtotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

export function getProductDiscount(items) {
  return getTotalMrp(items) - getSubtotal(items)
}

export function getDiscountPercentage(price, mrp) {
  return Math.round(((mrp - price) / mrp) * 100)
}

export function getCouponEligibility(coupon, subtotal, currentDate = new Date()) {
  if (!coupon) return { isEligible: false, reason: 'Choose a coupon first.' }
  if (new Date(`${coupon.expiryDate}T23:59:59`) < currentDate) {
    return { isEligible: false, reason: 'This coupon has expired.' }
  }
  if (subtotal < coupon.minimumOrder) {
    return { isEligible: false, reason: `Add ₹${coupon.minimumOrder - subtotal} more to use this coupon.` }
  }
  return { isEligible: true, reason: '' }
}

export function getCouponDiscount(coupon, subtotal) {
  if (!coupon || !getCouponEligibility(coupon, subtotal).isEligible) return 0
  const discount = coupon.type === 'percentage'
    ? subtotal * (coupon.value / 100)
    : coupon.value
  const cappedDiscount = coupon.maxDiscount
    ? Math.min(discount, coupon.maxDiscount)
    : discount
  return Math.min(Math.round(cappedDiscount), subtotal)
}

export function getDeliveryFee(subtotal) {
  if (subtotal === 0 || subtotal > 999) return 0
  return 49
}

export function getFinalPayableAmount(items, coupon) {
  const subtotal = getSubtotal(items)
  return subtotal - getCouponDiscount(coupon, subtotal) + getDeliveryFee(subtotal)
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
