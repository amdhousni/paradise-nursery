import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTotalQuantity } from '../redux/CartSlice'

function Navbar() {
  const totalQuantity = useSelector(selectTotalQuantity)

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        Paradise Nursery
      </Link>

      <nav className="navbar__links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/cart" className="navbar__cart">
          <span aria-hidden="true">🛒</span>
          <span>Cart</span>
          <span className="navbar__badge" aria-label={`${totalQuantity} items in cart`}>
            {totalQuantity}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
