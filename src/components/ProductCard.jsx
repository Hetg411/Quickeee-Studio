import { useState } from 'react'
import { useBag } from '../context/BagContext.jsx'
import { formatCurrency, getDiscountPercentage } from '../utils/pricing.js'

function ProductCard({ product }) {
  const { addToBag } = useBag()
  const [selectedSize, setSelectedSize] = useState('')
  const [message, setMessage] = useState('')
  const discount = getDiscountPercentage(product.price, product.mrp)

  function handleAddToBag() {
    if (!selectedSize) {
      setMessage('Select a size to add this item.')
      return
    }
    addToBag(product, selectedSize)
    setMessage('Added to your bag.')
  }

  return (
    <article className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-details">
        <p className="product-brand">{product.brand}</p>
        <h2>{product.name}</h2>
        <p className="product-price">
          <strong>{formatCurrency(product.price)}</strong>
          <span>{formatCurrency(product.mrp)}</span>
          <em>{discount}% off</em>
        </p>
        <label className="size-label" htmlFor={`size-${product.id}`}>
          Size
          <select
            id={`size-${product.id}`}
            value={selectedSize}
            onChange={(event) => {
              setSelectedSize(event.target.value)
              setMessage('')
            }}
          >
            <option value="">Choose size</option>
            {product.sizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
        <button className="add-button" type="button" onClick={handleAddToBag}>Add to Bag</button>
        {message && <p className="card-message" role="status">{message}</p>}
      </div>
    </article>
  )
}

export default ProductCard
