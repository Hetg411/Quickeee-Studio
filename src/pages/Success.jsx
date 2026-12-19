import { Link, useNavigate } from 'react-router-dom'
import { useBag } from '../context/BagContext.jsx'
import { formatCurrency } from '../utils/pricing.js'

function Success() {
  const navigate = useNavigate()
  const { clearBag } = useBag()
  let order = null
  try { order = JSON.parse(localStorage.getItem('quickeee-latest-order')) } catch { order = null }
  if (!order) return <section className="empty-state"><h1>No order found.</h1><p>Start with a fresh style from our collection.</p><Link className="primary-link" to="/">Continue Shopping</Link></section>
  function continueShopping() { clearBag(); navigate('/') }
  return <section className="success-page"><div className="checkmark">✓</div><p className="eyebrow">Order confirmed</p><h1>Thank you for shopping with us.</h1><p>Your order <strong>{order.id}</strong> is confirmed.</p><div className="order-details"><p><span>{order.paymentMethod === 'Cash on Delivery' ? 'Amount payable on delivery' : 'Amount paid'}</span><strong>{formatCurrency(order.total)}</strong></p><p><span>Payment method</span><strong>{order.paymentMethod}</strong></p><p><span>Ordered on</span><strong>{new Date(order.orderDate).toLocaleString('en-IN')}</strong></p><p><span>Estimated delivery</span><strong>{new Date(order.estimatedDelivery).toLocaleDateString('en-IN')}</strong></p></div><div className="order-items">{order.items.map((item) => <article key={`${item.id}-${item.selectedSize}`}><img src={item.image} alt={item.name} /><span>{item.name}<small>Size {item.selectedSize} · Qty {item.quantity}</small></span></article>)}</div><button className="checkout-button" onClick={continueShopping}>Continue Shopping</button></section>
}

export default Success
