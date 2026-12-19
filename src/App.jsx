import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ProductListing from './pages/ProductListing.jsx'
import Bag from './pages/Bag.jsx'
import Coupons from './pages/Coupons.jsx'
import Checkout from './pages/Checkout.jsx'
import Success from './pages/Success.jsx'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<ProductListing />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
