import { createSlice } from '@reduxjs/toolkit'

/**
 * The cart is stored as a map of plant id -> item so that:
 * - a plant can be added only once (the "Add to Cart" button is then disabled)
 * - quantities stay in sync with the totals kept in the store
 */
const initialState = {
  items: {},
  totalQuantity: 0,
  totalAmount: 0,
}

const getItemTotal = (item) => item.quantity * item.unitPrice

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Adds a plant to the cart, or increments it when it is already there.
    addItem(state, action) {
      const { id, name, image, unitPrice } = action.payload
      if (!id) return

      const existingItem = state.items[id]
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items[id] = { id, name, image, unitPrice, quantity: 1 }
      }

      state.totalQuantity += 1
      state.totalAmount += unitPrice
    },

    // Removes a plant from the cart entirely, whatever its quantity.
    removeItem(state, action) {
      const item = state.items[action.payload]
      if (!item) return

      state.totalQuantity -= item.quantity
      state.totalAmount -= getItemTotal(item)
      delete state.items[action.payload]
    },

    // Sets the quantity of a plant; a quantity of 0 removes it from the cart.
    updateQuantity(state, action) {
      const { id, quantity } = action.payload
      const item = state.items[id]
      if (!item) return

      const nextQuantity = Math.max(0, Number(quantity) || 0)
      const difference = nextQuantity - item.quantity

      state.totalQuantity += difference
      state.totalAmount += difference * item.unitPrice

      if (nextQuantity === 0) {
        delete state.items[id]
      } else {
        item.quantity = nextQuantity
      }
    },
  },
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions

export const selectCartItems = (state) => Object.values(state.cart.items)
export const selectTotalQuantity = (state) => state.cart.totalQuantity
export const selectTotalAmount = (state) => state.cart.totalAmount

export default cartSlice.reducer
