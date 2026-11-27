import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  removeItem,
  selectCartItems,
  selectTotalAmount,
  selectTotalQuantity,
  updateQuantity,
} from '../redux/CartSlice'

function CartItem() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const totalAmount = useSelector(selectTotalAmount)
  const totalQuantity = useSelector(selectTotalQuantity)
  const [notice, setNotice] = useState('')

  const handleCheckout = () => {
    setNotice('Checkout is coming soon! Your plants are safely waiting in your cart.')
  }

  if (cartItems.length === 0) {
    return (
      <section className="page">
        <div className="cart__empty">
          <h2>Your cart is empty</h2>
          <p>Add a few plants and they will show up here, ready to be potted.</p>
          <Link to="/plants" className="btn btn--primary">
            Continue Shopping
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page" aria-labelledby="cart-heading">
      <header className="page__header">
        <h1 id="cart-heading">Shopping Cart</h1>
        <p>
          {totalQuantity} {totalQuantity === 1 ? 'plant' : 'plants'} in your cart.
        </p>
      </header>

      <div className="cart">
        <ul className="cart__list">
          {cartItems.map((item) => (
            <li className="cart__item" key={item.id}>
              <img className="cart__thumb" src={item.image} alt={item.name} />

              <div className="cart__details">
                <h3>{item.name}</h3>
                <p className="cart__unit-price">
                  Unit price: ${item.unitPrice.toFixed(2)}
                </p>

                <div className="quantity-control">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() =>
                      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                    }
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() =>
                      dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart__side">
                <p className="cart__item-total">
                  Total: ${(item.unitPrice * item.quantity).toFixed(2)}
                </p>
                <button
                  type="button"
                  className="btn btn--delete"
                  onClick={() => dispatch(removeItem(item.id))}
                  aria-label={`Delete ${item.name} from cart`}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="cart__summary">
          <h2>Order Summary</h2>

          <div className="cart__summary-row">
            <span>Total plants</span>
            <span>{totalQuantity}</span>
          </div>
          <div className="cart__summary-row">
            <span>Subtotal</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>

          <div className="cart__summary-total">
            <span>Total cart amount</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>

          <div className="cart__actions">
            <button type="button" className="btn btn--primary" onClick={handleCheckout}>
              Checkout
            </button>
            <Link to="/plants" className="btn btn--ghost">
              Continue Shopping
            </Link>
          </div>

          {notice && (
            <p className="cart__notice" role="status">
              {notice}
            </p>
          )}
        </aside>
      </div>
    </section>
  )
}

export default CartItem
