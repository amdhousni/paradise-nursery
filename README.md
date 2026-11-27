# Paradise Nursery — Online Plant Shop

**Project name:** Paradise Nursery Shopping Application
**Project type:** Final project — Developing Front-End Apps with React (IBM / Coursera)
**Author:** Ahmed Housni

Paradise Nursery is a single-page shopping cart application for an online plant
shop. Visitors land on the Paradise Nursery home page, start shopping, browse
eighteen houseplants grouped in three categories, add plants to a cart and manage
the cart quantities and totals before checkout.

## Features

- **Landing page** with the Paradise Nursery name, a short introduction and a
  **Get Started** button that opens the product listing.
- **Product listing** with three categories (Air Purifying, Aromatic, Low
  Maintenance) and six unique plants per category. Each plant card shows a
  thumbnail, the plant name, its unit price and an **Add to Cart** button.
- **Add to Cart** adds the plant to the Redux cart, disables the button for that
  plant and increments the cart icon counter in the navbar.
- **Navbar** on the product listing and cart pages with links to Home, Plants
  (and About Us) plus a cart icon showing the live total number of items.
- **Shopping cart** showing the thumbnail, name and unit price of every plant,
  the total cost per plant, buttons to increase or decrease the quantity, a
  delete button for each item, the total number of plants and the **total cart
  amount**.
- **Checkout** button that shows a "Checkout is coming soon!" message, and a
  **Continue Shopping** button that links back to the product listing.
- **About Us** page with company details.

## Tech stack

| Layer      | Technology                                  |
| ---------- | ------------------------------------------- |
| UI         | React 18 (function components and hooks)    |
| Routing    | React Router 6                              |
| State      | Redux Toolkit (`createSlice`, `configureStore`) |
| Build tool | Vite 5                                      |
| Styling    | Plain CSS (`App.css`, `index.css`)          |

## Project structure

```
paradise-nursery/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── images/            # landing background and plant thumbnails
└── src/
    ├── main.jsx           # React entry point (Provider + BrowserRouter)
    ├── App.jsx            # Landing page and routes
    ├── App.css            # Application styles, incl. landing background image
    ├── index.css          # Base styles
    ├── components/
    │   ├── Navbar.jsx     # Home / Plants / Cart links and cart counter
    │   ├── AboutUs.jsx    # Company details
    │   ├── ProductList.jsx# Product listing grouped by category
    │   └── CartItem.jsx   # Shopping cart page
    ├── data/
    │   └── plants.js      # 3 categories × 6 plants
    └── redux/
        ├── store.js       # Redux store
        └── CartSlice.jsx  # addItem, removeItem, updateQuantity
```

## Redux cart state

`CartSlice.jsx` keeps the cart as a map of plant id to cart item, together with
two running totals so the navbar and the order summary stay in sync:

```js
const initialState = {
  items: {},
  totalQuantity: 0,
  totalAmount: 0,
}
```

| Reducer          | What it does                                                        |
| ---------------- | ------------------------------------------------------------------- |
| `addItem`        | Adds a plant with quantity 1 (or increments it) and updates totals. |
| `removeItem`     | Removes a plant entirely, whatever its quantity.                    |
| `updateQuantity` | Sets a new quantity; a quantity of 0 removes the plant.             |

## Getting started

```bash
npm install
npm run dev      # development server on http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Routes

| Route     | Page                                              |
| --------- | ------------------------------------------------- |
| `/`       | Landing page with the Get Started button          |
| `/plants` | Product listing with categories and Add to Cart   |
| `/about`  | About Paradise Nursery                            |
| `/cart`   | Shopping cart with totals, quantity and checkout  |
