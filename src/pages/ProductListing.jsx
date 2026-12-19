import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import products from '../data/products.json'
import { getDiscountPercentage } from '../utils/pricing.js'

function ProductListing() {
  const [isLoading, setIsLoading] = useState(true)
  const [category, setCategory] = useState('All Categories')
  const [sortOrder, setSortOrder] = useState('default')
  const categories = ['All Categories', ...new Set(products.map((product) => product.category))]

  useEffect(() => {
    setIsLoading(false)
  }, [])

  const visibleProducts = useMemo(() => {
    const filteredProducts = category === 'All Categories'
      ? products
      : products.filter((product) => product.category === category)
    return [...filteredProducts].sort((firstProduct, secondProduct) => {
      if (sortOrder === 'price-low') return firstProduct.price - secondProduct.price
      if (sortOrder === 'price-high') return secondProduct.price - firstProduct.price
      if (sortOrder === 'discount') {
        return getDiscountPercentage(secondProduct.price, secondProduct.mrp)
          - getDiscountPercentage(firstProduct.price, firstProduct.mrp)
      }
      return 0
    })
  }, [category, sortOrder])

  if (isLoading) return <p className="page-state">Loading the latest styles...</p>

  return (
    <section className="catalogue">
      <div className="catalogue-intro">
        <p className="eyebrow">The everyday edit</p>
        <h1>Style that fits your day.</h1>
        <p>Easy essentials, considered details, and comfortable layers.</p>
      </div>
      <div className="catalogue-controls">
        <label htmlFor="category-filter">
          Category
          <select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label htmlFor="sort-products">
          Sort by
          <select id="sort-products" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
          </select>
        </label>
      </div>
      {visibleProducts.length === 0 ? (
        <p className="page-state">No styles match this category yet.</p>
      ) : (
        <div className="product-grid">
          {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  )
}

export default ProductListing
