import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import coupons from '../data/coupons.json'
import { useBag } from '../context/BagContext.jsx'
import { formatCurrency, getCouponEligibility, getSubtotal } from '../utils/pricing.js'

function Coupons() {
  const navigate = useNavigate()
  const { bagItems, applyCoupon } = useBag()
  const [couponCode, setCouponCode] = useState('')
  const [message, setMessage] = useState('')
  const subtotal = getSubtotal(bagItems)

  function getStatus(coupon) {
    if (subtotal === 0) return { isEligible: false, reason: 'Add items to your bag to use this coupon.' }
    return getCouponEligibility(coupon, subtotal)
  }

  const availableCoupons = coupons.filter((coupon) => getStatus(coupon).isEligible)
  const unavailableCoupons = coupons.filter((coupon) => !getStatus(coupon).isEligible)

  function handleApply(coupon) {
    const result = applyCoupon(coupon)
    if (result.isEligible) navigate('/bag')
    else setMessage(result.reason)
  }

  function handleManualApply(event) {
    event.preventDefault()
    const normalizedCode = couponCode.trim().toUpperCase()
    if (!normalizedCode) {
      setMessage('Enter a coupon code.')
      return
    }
    const coupon = coupons.find((item) => item.code.toUpperCase() === normalizedCode)
    if (!coupon) {
      setMessage('That coupon code is not valid.')
      return
    }
    const status = getStatus(coupon)
    if (!status.isEligible) {
      setMessage(status.reason)
      return
    }
    handleApply(coupon)
  }

  function CouponCard({ coupon, available }) {
    const status = getStatus(coupon)
    return (
      <article className={`coupon-card${available ? '' : ' unavailable'}`}>
        <div className="coupon-card-header"><strong>{coupon.code}</strong><span>{coupon.type === 'flat' ? `${formatCurrency(coupon.value)} off` : `${coupon.value}% off`}</span></div>
        <h2>{coupon.title}</h2>
        <p>{coupon.description}</p>
        <small>Minimum order: {formatCurrency(coupon.minimumOrder)} · Expires {new Date(`${coupon.expiryDate}T00:00:00`).toLocaleDateString('en-IN')}</small>
        {!available && <p className="coupon-reason">{status.reason}</p>}
        <button type="button" className="coupon-apply" disabled={!available} onClick={() => handleApply(coupon)}>Apply</button>
      </article>
    )
  }

  return (
    <section className="coupons-page">
      <div className="page-heading"><p className="eyebrow">Save on your edit</p><h1>Coupons</h1></div>
      <form className="coupon-form" onSubmit={handleManualApply}>
        <label htmlFor="coupon-code">Have a coupon code?</label>
        <div><input id="coupon-code" value={couponCode} onChange={(event) => setCouponCode(event.target.value)} placeholder="Enter code" /><button type="submit">Apply</button></div>
        {message && <p role="alert" className="coupon-form-message">{message}</p>}
      </form>
      <section className="coupon-section"><h2>Available Coupons</h2><div className="coupon-list">{availableCoupons.map((coupon) => <CouponCard key={coupon.code} coupon={coupon} available />)}</div>{availableCoupons.length === 0 && <p className="page-state">No coupons are unlocked for this bag yet.</p>}</section>
      <section className="coupon-section"><h2>Unavailable Coupons</h2><div className="coupon-list">{unavailableCoupons.map((coupon) => <CouponCard key={coupon.code} coupon={coupon} available={false} />)}</div></section>
    </section>
  )
}

export default Coupons
