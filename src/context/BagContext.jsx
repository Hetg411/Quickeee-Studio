import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getCouponEligibility, getSubtotal } from '../utils/pricing.js'

const BagContext = createContext(null)
const BAG_STORAGE_KEY = 'quickeee-bag-items'
const COUPON_STORAGE_KEY = 'quickeee-applied-coupon'

function getSavedValue(key, fallbackValue) {
  try {
    const savedValue = localStorage.getItem(key)
    return savedValue ? JSON.parse(savedValue) : fallbackValue
  } catch {
    return fallbackValue
  }
}

export function BagProvider({ children }) {
  const [bagItems, setBagItems] = useState(() => getSavedValue(BAG_STORAGE_KEY, []))
  const [appliedCoupon, setAppliedCoupon] = useState(() => getSavedValue(COUPON_STORAGE_KEY, null))

  useEffect(() => {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems))
  }, [bagItems])

  useEffect(() => {
    localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(appliedCoupon))
  }, [appliedCoupon])

  useEffect(() => {
    if (appliedCoupon && !getCouponEligibility(appliedCoupon, getSubtotal(bagItems)).isEligible) {
      setAppliedCoupon(null)
    }
  }, [bagItems, appliedCoupon])

  function addToBag(product, selectedSize) {
    setBagItems((items) => {
      const matchingItem = items.find(
        (item) => item.id === product.id && item.selectedSize === selectedSize,
      )
      if (matchingItem) {
        return items.map((item) => item === matchingItem
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...items, { ...product, selectedSize, quantity: 1 }]
    })
  }

  function increaseQuantity(productId, selectedSize) {
    setBagItems((items) => items.map((item) => (
      item.id === productId && item.selectedSize === selectedSize
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )))
  }

  function decreaseQuantity(productId, selectedSize) {
    setBagItems((items) => items.flatMap((item) => {
      if (item.id !== productId || item.selectedSize !== selectedSize) return [item]
      return item.quantity === 1 ? [] : [{ ...item, quantity: item.quantity - 1 }]
    }))
  }

  function removeFromBag(productId, selectedSize) {
    setBagItems((items) => items.filter(
      (item) => item.id !== productId || item.selectedSize !== selectedSize,
    ))
  }

  function changeProductSize(productId, currentSize, newSize) {
    if (currentSize === newSize) return
    setBagItems((items) => {
      const currentItem = items.find(
        (item) => item.id === productId && item.selectedSize === currentSize,
      )
      const matchingItem = items.find(
        (item) => item.id === productId && item.selectedSize === newSize,
      )
      if (!currentItem) return items
      if (matchingItem) {
        return items
          .filter((item) => item !== currentItem)
          .map((item) => item === matchingItem
            ? { ...item, quantity: item.quantity + currentItem.quantity }
            : item)
      }
      return items.map((item) => item === currentItem ? { ...item, selectedSize: newSize } : item)
    })
  }

  function clearBag() {
    setBagItems([])
    setAppliedCoupon(null)
  }

  function applyCoupon(coupon) {
    const eligibility = getCouponEligibility(coupon, getSubtotal(bagItems))
    if (eligibility.isEligible) setAppliedCoupon(coupon)
    return eligibility
  }

  const value = useMemo(() => ({
    bagItems,
    appliedCoupon,
    itemCount: bagItems.reduce((count, item) => count + item.quantity, 0),
    addToBag,
    increaseQuantity,
    decreaseQuantity,
    removeFromBag,
    changeProductSize,
    clearBag,
    applyCoupon,
    removeCoupon: () => setAppliedCoupon(null),
  }), [bagItems, appliedCoupon])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const context = useContext(BagContext)
  if (!context) throw new Error('useBag must be used within a BagProvider')
  return context
}
