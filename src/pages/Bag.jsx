import { Link } from 'react-router-dom'
import PriceSummary from '../components/PriceSummary.jsx'
import { useBag } from '../context/BagContext.jsx'
import { formatCurrency } from '../utils/pricing.js'

function Bag() {
  const {
    bagItems,
    appliedCoupon,
    increaseQuantity,
    decreaseQuantity,
    removeFromBag,
    changeProductSize,
    removeCoupon,
  } = useBag()

  if (bagItems.length === 0) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Your bag is waiting</p>
        <h1>Nothing here yet.</h1>
        <p>Choose something comfortable from the latest edit.</p>
        <Link className="primary-link" to="/">Continue Shopping</Link>
      </section>
    )
  }

  return (
    <section>
      <div className="page-heading"><p className="eyebrow">Your selection</p><h1>Shopping Bag</h1></div>
      <div className="bag-layout">
        <div className="bag-content">
          <div className="bag-items">
            {bagItems.map((item) => (
              <article className="bag-item" key={`${item.id}-${item.selectedSize}`}>
                <img src={item.image} alt={item.name} />
                <div className="bag-item-info">
                  <p className="product-brand">{item.brand}</p>
                  <h2>{item.name}</h2>
                  <p className="bag-prices"><strong>{formatCurrency(item.price)}</strong><span>{formatCurrency(item.mrp)}</span></p>
                  <label className="bag-size-label" htmlFor={`bag-size-${item.id}-${item.selectedSize}`}>
                    Size
                    <select
                      id={`bag-size-${item.id}-${item.selectedSize}`}
                      value={item.selectedSize}
                      onChange={(event) => changeProductSize(item.id, item.selectedSize, event.target.value)}
                    >
                      {item.sizes.map((size) => <option key={size}>{size}</option>)}
                    </select>
                  </label>
                  <div className="bag-item-actions">
                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => decreaseQuantity(item.id, item.selectedSize)}>−</button>
                      <span>{item.quantity}</span>
                      <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => increaseQuantity(item.id, item.selectedSize)}>+</button>
                    </div>
                    <button className="text-button" type="button" onClick={() => removeFromBag(item.id, item.selectedSize)}>Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <section className="coupon-panel">
            <div>
              <p className="eyebrow">Offers</p>
              <h2>{appliedCoupon ? `${appliedCoupon.code} applied` : 'Have a coupon?'}</h2>
            </div>
            {appliedCoupon ? (
              <button className="text-button" type="button" onClick={removeCoupon}>Remove coupon</button>
            ) : (
              <Link className="coupon-link" to="/coupons">Apply Coupon</Link>
            )}
          </section>
        </div>
        <div className="bag-sidebar">
          <PriceSummary bagItems={bagItems} appliedCoupon={appliedCoupon} />
          <Link className="checkout-button" to="/checkout">Proceed to Checkout</Link>
        </div>
      </div>
    </section>
  )
}

export default Bag
