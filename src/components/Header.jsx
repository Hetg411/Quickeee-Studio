import { Link } from 'react-router-dom'
import { useBag } from '../context/BagContext.jsx'

function Header() {
  const { itemCount } = useBag()
  return (
    <header className="site-header">
      <div className="content-width header-content">
        <Link className="store-name" to="/"><span aria-hidden="true">Q.</span> Quickeee Studio</Link>
        <nav aria-label="Main navigation">
          <Link to="/">Shop</Link>
          <Link className="bag-link" to="/bag"><span aria-hidden="true">🛍</span> Bag <span className="bag-count" aria-label={`${itemCount} items`}>{itemCount}</span></Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
