import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from '../redux/CartSlice'
import { plantCategories } from '../data/plants'

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const [lastAdded, setLastAdded] = useState('')

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant))
    setLastAdded(plant.name)
  }

  return (
    <section className="page" aria-labelledby="plants-heading">
      <header className="page__header">
        <h1 id="plants-heading">Our Plants</h1>
        <p>
          Three collections, eighteen houseplants, all grown in our nursery. Add
          your favourites to the cart — the cart counter at the top keeps track
          of everything for you.
        </p>
        {lastAdded && (
          <p className="cart__notice" role="status">
            {lastAdded} was added to your cart.
          </p>
        )}
      </header>

      {plantCategories.map((category) => (
        <div className="category" key={category.id}>
          <h2>{category.title}</h2>
          <p className="category__description">{category.description}</p>

          <div className="plant-grid">
            {category.plants.map((plant) => {
              const inCart = cartItems.some((item) => item.id === plant.id)

              return (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="plant-card__body">
                    <h3>{plant.name}</h3>
                    <p className="plant-card__price">${plant.unitPrice.toFixed(2)}</p>
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => handleAddToCart(plant)}
                      disabled={inCart}
                    >
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}

export default ProductList
