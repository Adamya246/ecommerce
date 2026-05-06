![GitHub stars](https://img.shields.io/github/stars/Adamya246/ecommerce?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/Adamya246/ecommerce?style=for-the-badge)
![GitHub repo size](https://img.shields.io/github/repo-size/Adamya246/ecommerce?style=for-the-badge)
![GitHub issues](https://img.shields.io/github/issues/Adamya246/ecommerce?style=for-the-badge)

# 🛒 ShopDev E-Commerce Platform

Full-stack e-commerce platform built with React, Node.js, Express, JWT authentication, shopping cart management, simulated checkout flow, and real-time analytics dashboard.

---

# ✨ Features

## 🛍️ Customer Features
- User authentication
- Browse products
- Add/remove cart items
- Quantity management
- Checkout simulation
- Order history
- Inventory-aware purchasing

## ⚙️ Admin Features
- Add/delete products
- Revenue analytics dashboard
- Regional sales breakdown
- Top selling products tracking
- Inventory monitoring
- Low stock alerts
- Revenue trend charts

---

# 🛠 Tech Stack

## Frontend
- React
- React Router DOM
- Context API
- Axios
- Chart.js
- React ChartJS 2

## Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs

## Storage
- In-memory data store (upgradeable to PostgreSQL/MongoDB)

---

# 🧠 Core Functionalities

## Authentication System
- JWT-based authentication
- Protected routes
- Role-based access control
- Customer/Admin authorization

---

## Shopping Cart System
- Add to cart
- Quantity updates
- Cart persistence per user
- Automatic total calculation

---

## Checkout Flow
- Simulated Stripe-like payment flow
- Inventory deduction after purchase
- Order creation
- Regional sales tracking

---

## Analytics Dashboard
Admin dashboard includes:

- Revenue over time
- Top selling products
- Regional revenue breakdown
- Low stock monitoring
- Order/customer statistics

---

# 📊 Analytics Engine

The analytics system automatically calculates:

- Total revenue
- Orders per day
- Units sold
- Inventory trends
- Regional purchasing behavior

Charts are rendered using Chart.js.

---

# 📁 Project Structure

```bash
ecommerce/
├── server/
│   ├── middleware/
│   ├── routes/
│   ├── store.js
│   └── index.js
│
└── client/
    └── src/
        ├── components/
        ├── context/
        ├── api.js
        └── App.jsx
```

---

# 🚀 Running Locally

## 1. Clone Repository

```bash
git clone https://github.com/Adamya246/ecommerce.git
cd ecommerce
```

---

# 🔧 Backend Setup

```bash
cd server
npm install
node index.js
```

Backend runs on:

```text
http://localhost:5000
```

---

# 💻 Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

# 👤 Demo Roles

## Customer
Register as:
```text
customer
```

Features:
- browse products
- add to cart
- checkout
- manage quantities

---

## Admin
Register as:
```text
admin
```

Features:
- analytics dashboard
- revenue charts
- inventory management
- product management

---

# 📌 API Endpoints

## Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

## Products
- `GET /api/products`
- `POST /api/products`
- `DELETE /api/products/:id`

## Cart
- `GET /api/cart`
- `POST /api/cart/add`
- `PUT /api/cart/update`
- `DELETE /api/cart/clear`

## Orders
- `POST /api/orders/checkout`
- `GET /api/orders/mine`

## Analytics
- `GET /api/analytics/summary`
- `GET /api/analytics/revenue`
- `GET /api/analytics/top-products`
- `GET /api/analytics/regions`
- `GET /api/analytics/low-stock`

---

# 🔮 Future Improvements

- PostgreSQL integration
- Stripe payment gateway
- Product image uploads
- Wishlist system
- Coupon/discount engine
- Order status tracking
- Docker deployment
- Email notifications
- Admin authentication hardening

---

# 🔐 Security

- Password hashing with bcryptjs
- JWT authentication
- Protected admin routes
- Role-based middleware

---

# 📄 License

MIT License

---

# 👨‍💻 Author

Developed by Adamya.
