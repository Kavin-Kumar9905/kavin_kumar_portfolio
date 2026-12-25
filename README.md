# Hearth & Brew — Coffee Shop React Frontend

A single-page React application for **Hearth & Brew**, a neighborhood specialty coffee shop and small-batch roastery. The application connects to a Spring Boot REST API and MySQL database to provide a full-stack experience: browse the menu, manage a cart, register/login, place orders, view order history, and use role-based dashboards for admins and delivery staff.

## Tech Stack

- React 19
- React Router DOM 7
- Axios
- Bootstrap 5
- Vite

## Features

### Customer
- Browse the menu with category filtering (`coffee`, `tea`, `pastries`, `merch`, `food`, `baked`).
- View product details with ingredients, calories, and size options.
- Add items to a persistent cart (`localStorage`).
- Register and login (JWT token stored in `localStorage`).
- Place orders with a delivery address.
- View order history and status timeline (`PENDING -> CONFIRMED -> PREPARING -> OUT_FOR_DELIVERY -> DELIVERED`).

### Admin
- View all orders.
- Confirm and prepare orders.
- Assign a delivery person to an order.

### Delivery
- View assigned orders.
- Mark orders as `OUT_FOR_DELIVERY` and `DELIVERED`.

### Contact
- Submit contact form messages.

## Component Architecture

```text
App
├── Navbar (role-based links)
├── Hero
├── FilterBar
├── MenuCard (× N)
├── Story
├── Visit
│   └── ContactForm
├── Footer
├── CartModal
└── Pages
    ├── ProductDetail
    ├── Login
    ├── Register
    ├── MyOrders
    ├── AdminDashboard
    └── DeliveryDashboard