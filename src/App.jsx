import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import AboutUs from './components/AboutUs'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'
import './App.css'

function LandingPage() {
  return (
    <section className="landing">
      <div className="landing__overlay" />
      <div className="landing__content">
        <p className="landing__eyebrow">Online plant shop</p>
        <h1 className="landing__title">Paradise Nursery</h1>
        <p className="landing__tagline">
          Where green dreams take root. Bring home hand-picked houseplants that
          clean your air, calm your mind and turn any room into a little paradise.
        </p>
        <Link to="/plants" className="btn btn--primary btn--large">
          Get Started
        </Link>
      </div>
    </section>
  )
}

function ShopLayout({ children }) {
  return (
    <div className="shop">
      <Navbar />
      <main className="shop__main">{children}</main>
      <footer className="shop__footer">
        <p>Paradise Nursery — plants grown with care since 2020.</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/plants"
        element={
          <ShopLayout>
            <ProductList />
          </ShopLayout>
        }
      />
      <Route
        path="/about"
        element={
          <ShopLayout>
            <AboutUs />
          </ShopLayout>
        }
      />
      <Route
        path="/cart"
        element={
          <ShopLayout>
            <CartItem />
          </ShopLayout>
        }
      />
    </Routes>
  )
}
