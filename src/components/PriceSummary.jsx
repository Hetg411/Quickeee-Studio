import {
  formatCurrency,
  getCouponDiscount,
  getDeliveryFee,
  getFinalPayableAmount,
  getProductDiscount,
  getSubtotal,
  getTotalMrp,
} from '../utils/pricing.js'

function PriceSummary({ bagItems, appliedCoupon }) {
  const subtotal = getSubtotal(bagItems)
  const deliveryFee = getDeliveryFee(subtotal)
  const couponDiscount = getCouponDiscount(appliedCoupon, subtotal)

  return (
    <aside className="price-summary">
      <h2>Price Details</h2>
      <div className="summary-row"><span>Total MRP</span><span>{formatCurrency(getTotalMrp(bagItems))}</span></div>
      <div className="summary-row savings"><span>Product discount</span><span>-{formatCurrency(getProductDiscount(bagItems))}</span></div>
      <div className="summary-row savings"><span>Coupon discount</span><span>-{formatCurrency(couponDiscount)}</span></div>
      <div className="summary-row"><span>Delivery fee</span><span>{deliveryFee ? formatCurrency(deliveryFee) : 'FREE'}</span></div>
      <div className="summary-total"><span>Amount payable</span><strong>{formatCurrency(getFinalPayableAmount(bagItems, appliedCoupon))}</strong></div>
      {subtotal > 999 ? (
        <p className="delivery-message success-message">You have unlocked free delivery.</p>
      ) : (
        <p className="delivery-message">Add {formatCurrency(1000 - subtotal)} more for free delivery.</p>
      )}
    </aside>
  )
}

export default PriceSummary
