# 🛍 ShopNow — Full Stack E-Commerce App

A full-stack e-commerce web application built with **React**, **Node.js**, **Express**, and **MongoDB**.

---

## 🗂 Project Structure

```
Ecommerce/
├── frontend/          # React app (Create React App + Tailwind CSS)
│   └── src/
│       ├── App.js
│       ├── Hello.js         # Category, Cart, Account pages
│       ├── Login.jsx
│       ├── Register.jsx
│       ├── productCard.js
│       └── axiosInstance.js
│
└── backend/           # Node.js + Express REST API
    ├── main.js              # Server entry point
    ├── env.js               # Port, DB URL, JWT secret
    ├── models/              # Mongoose schemas
    │   ├── user.js
    │   ├── admin.js
    │   ├── product.js
    │   ├── category.js
    │   ├── cart.js
    │   └── order.js
    ├── routes/
    │   ├── ruser.js
    │   ├── radmin.js
    │   ├── rproduct.js
    │   ├── rcart.js
    │   └── rorder.js
    ├── Controllers/
    │   ├── content.js
    │   └── productController.js
    └── services/
        └── authentication.js
```

---

## ⚙️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, React Router v6, Tailwind CSS |
| HTTP      | Axios (with JWT interceptor)        |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB (Mongoose ODM)              |
| Auth      | JWT (jsonwebtoken) + bcrypt         |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/shopnow.git
cd shopnow
```

### 2. Start the Backend

```bash
cd backend
npm install
node main.js
```

> Server runs at **http://localhost:5000**  
> Make sure MongoDB is running locally on port **27017**

### 3. Start the Frontend

```bash
cd frontend
npm install
npm start
```

> App runs at **http://localhost:3000**

---

## 🔐 Authentication

- **Register** — `POST /api/Register` — creates a new user (role: `user` or `admin`)
- **Login** — `POST /api/Login` — returns a JWT token stored in `localStorage`
- Protected routes (Cart, Orders) require `Authorization: Bearer <token>` header — handled automatically by `axiosInstance.js`

---

## 📡 API Endpoints

### Auth (public)
| Method | Endpoint        | Description       |
|--------|-----------------|-------------------|
| POST   | /api/Register   | Register new user |
| POST   | /api/Login      | Login, get token  |

### Products (public)
| Method | Endpoint                        | Description                  |
|--------|---------------------------------|------------------------------|
| GET    | /api/products/:categoryName     | Get products by category     |
| GET    | /api/products/search/:query     | Search products by name      |
| GET    | /api/products                   | Get all products             |

### Cart (🔒 requires login)
| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/Cart       | Get current user's cart  |
| POST   | /api/Cart       | Add item to cart         |
| DELETE | /api/Cart/:id   | Remove item from cart    |

### Orders (🔒 requires login)
| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/Order      | Get current user's orders|
| POST   | /api/Order      | Place an order           |

### Admin only (🔒 requires admin token)
| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| POST   | /api/Addproduct    | Create a product     |
| POST   | /api/Category      | Create a category    |
| DELETE | /api/Category/:id  | Delete a category    |

---

## 🧩 Features

- 🗂 Browse products by category (Electronics, Fashion, Books, etc.)
- 🔍 Live search with debounce — results update as you type
- 🛒 Add to cart (per user, duplicate prevention)
- 🔐 JWT-based login/register with role support (`user` / `admin`)
- 📦 Order summary with total price calculation
- 🗑 Remove items from cart
- 📱 Responsive layout — works on mobile and desktop

---

## 🛠 Known Limitations / Future Improvements

- [ ] Payment gateway integration (Razorpay / Stripe)
- [ ] Product image upload (Cloudinary or S3)
- [ ] Admin dashboard for managing products and orders
- [ ] Order status tracking
- [ ] Pagination for large product lists

---

## 📄 License

MIT — free to use and modify.
