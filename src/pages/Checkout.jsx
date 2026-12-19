import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PriceSummary from '../components/PriceSummary.jsx'
import { useBag } from '../context/BagContext.jsx'
import { formatCurrency, getFinalPayableAmount } from '../utils/pricing.js'

const savedAddress = { name: 'Het Gajjar', phone: '9876543210', address: '21, Sunrise Residency', city: 'Ahmedabad', state: 'Gujarat', pin: '380015' }
const emptyAddress = { name: '', phone: '', address: '', city: '', state: '', pin: '' }

function Checkout() {
  const navigate = useNavigate()
  const { bagItems, appliedCoupon } = useBag()
  const [address, setAddress] = useState(savedAddress)
  const [editingAddress, setEditingAddress] = useState(false)
  const [method, setMethod] = useState('upi')
  const [upiOption, setUpiOption] = useState('Google Pay')
  const [upiId, setUpiId] = useState('')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [bank, setBank] = useState('')
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const payableAmount = getFinalPayableAmount(bagItems, appliedCoupon)
  const codAvailable = payableAmount < 5000

  if (!bagItems.length) return <section className="empty-state"><h1>Your bag is empty.</h1><p>Add a few styles before checkout.</p><Link className="primary-link" to="/">Continue Shopping</Link></section>

  function updateAddress(field, value) { setAddress((current) => ({ ...current, [field]: value })) }
  function updateCard(field, value) {
    if (field === 'number') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    if (field === 'expiry') value = value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2')
    if (field === 'cvv') value = value.replace(/\D/g, '').slice(0, 3)
    setCard((current) => ({ ...current, [field]: value }))
  }
  function isAddressValid() { return Object.values(address).every((value) => String(value).trim()) }
  function cardType(number) {
    const digits = number.replace(/\s/g, '')
    if (/^4/.test(digits)) return 'Visa'
    if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard'
    if (/^(60|65|81|82)/.test(digits)) return 'RuPay'
    return ''
  }
  function paymentError() {
    if (!isAddressValid()) return 'Complete all delivery address fields.'
    if (method === 'upi' && upiOption === 'Manual UPI' && !/^[\w.-]+@[\w.-]+$/.test(upiId)) return 'Enter a valid UPI ID.'
    if (method === 'card') {
      if (card.number.replace(/\s/g, '').length !== 16 || !cardType(card.number)) return 'Enter a valid Visa, Mastercard, or RuPay card number.'
      if (!card.name.trim() || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry) || card.cvv.length !== 3) return 'Enter valid cardholder, expiry, and CVV details.'
    }
    if (method === 'banking' && !bank) return 'Select a bank.'
    if (method === 'cod' && !codAvailable) return 'Cash on Delivery is unavailable for orders of ₹5,000 or more.'
    return ''
  }
  function handleSubmit(event) {
    event.preventDefault()
    const validationError = paymentError()
    if (validationError) return setError(validationError)
    setError(''); setIsProcessing(true)
    const paymentMethod = method === 'upi' ? `UPI (${upiOption === 'Manual UPI' ? upiId : upiOption})` : method === 'card' ? `${cardType(card.number)} Card` : method === 'banking' ? `${bank} Net Banking` : 'Cash on Delivery'
    setTimeout(() => {
      const orderDate = new Date()
      const order = { id: `QK${Date.now().toString().slice(-8)}`, items: bagItems, total: payableAmount, paymentMethod, orderDate: orderDate.toISOString(), estimatedDelivery: new Date(orderDate.setDate(orderDate.getDate() + 5)).toISOString(), address }
      localStorage.setItem('quickeee-latest-order', JSON.stringify(order))
      navigate('/success')
    }, 1500)
  }
  const currentValidationError = paymentError()
  return <section><div className="page-heading"><p className="eyebrow">Almost there</p><h1>Checkout</h1></div><form className="checkout-layout" onSubmit={handleSubmit}><div className="checkout-main"><section className="checkout-card"><div className="section-title"><h2>Delivery Address</h2><button type="button" className="text-button" onClick={() => { setEditingAddress(!editingAddress); if (!editingAddress) setAddress(savedAddress) }}>{editingAddress ? 'Use saved address' : 'Change address'}</button></div>{editingAddress ? <div className="address-form">{Object.entries(address).map(([field, value]) => <label key={field}>{field === 'pin' ? 'PIN code' : field}<input value={value} onChange={(e) => updateAddress(field, e.target.value)} /></label>)}</div> : <address><strong>{address.name}</strong><br />{address.address}, {address.city}, {address.state} {address.pin}<br />Phone: {address.phone}</address>}</section><section className="checkout-card"><h2>Payment Method</h2><p className="demo-note">Demo checkout — use dummy payment details only.</p><div className="payment-methods"><label><input type="radio" checked={method === 'upi'} onChange={() => setMethod('upi')} /> UPI</label>{method === 'upi' && <div className="payment-fields"><select value={upiOption} onChange={(e) => setUpiOption(e.target.value)}><option>Google Pay</option><option>PhonePe</option><option>Paytm</option><option>Manual UPI</option></select>{upiOption === 'Manual UPI' && <input placeholder="name@bank" value={upiId} onChange={(e) => setUpiId(e.target.value)} />}</div>}<label><input type="radio" checked={method === 'card'} onChange={() => setMethod('card')} /> Credit / Debit Card</label>{method === 'card' && <div className="payment-fields"><input placeholder="Card number" value={card.number} onChange={(e) => updateCard('number', e.target.value)} />{cardType(card.number) && <small>{cardType(card.number)}</small>}<input placeholder="Cardholder name" value={card.name} onChange={(e) => updateCard('name', e.target.value)} /><div className="input-row"><input placeholder="MM/YY" value={card.expiry} onChange={(e) => updateCard('expiry', e.target.value)} /><input placeholder="CVV" value={card.cvv} onChange={(e) => updateCard('cvv', e.target.value)} /></div></div>}<label><input type="radio" checked={method === 'banking'} onChange={() => setMethod('banking')} /> Net Banking</label>{method === 'banking' && <div className="payment-fields"><select value={bank} onChange={(e) => setBank(e.target.value)}><option value="">Select bank</option><option>SBI</option><option>HDFC</option><option>ICICI</option><option>Axis</option><option>Kotak</option><option>Punjab National Bank</option></select></div>}<label className={!codAvailable ? 'disabled-option' : ''}><input type="radio" disabled={!codAvailable} checked={method === 'cod'} onChange={() => setMethod('cod')} /> Cash on Delivery</label>{!codAvailable && <p className="coupon-reason">COD is available below ₹5,000 only.</p>}</div></section>{(error || currentValidationError) && <p className="form-error" role="alert">{error || currentValidationError}</p>}</div><aside className="checkout-sidebar"><PriceSummary bagItems={bagItems} appliedCoupon={appliedCoupon} /><button className="checkout-button" disabled={isProcessing || Boolean(currentValidationError)}>{isProcessing ? 'Processing…' : `${method === 'cod' ? 'Place Order' : 'Pay'} ${formatCurrency(payableAmount)}`}</button></aside></form></section>
}

export default Checkout
