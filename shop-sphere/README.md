# ShopSphere - Full Stack E-Commerce Web Application

ShopSphere is a complete, production-ready full stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). It includes customer-facing shopping features and a full admin dashboard for managing products and orders.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [MongoDB Setup](#mongodb-setup)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Environment Variables](#environment-variables)
  - [Run the Project](#run-the-project)
- [API Documentation](#api-documentation)
- [Default Admin Access](#default-admin-access)
- [Deployment](#deployment)
- [License](#license)

## Project Overview

ShopSphere provides:

- Product browsing with search, category and price filtering, and pagination
- Shopping cart with persistent storage (localStorage) via Context API
- Secure JWT authentication (register/login) with bcrypt password hashing
- Checkout flow with shipping address and payment method selection
- Order history for customers
- A full admin dashboard: manage products (add/edit/delete with image upload), manage orders (update status), and view store stats (users, products, orders, revenue)
- Responsive, modern UI built with Tailwind CSS, Framer Motion animations, loading skeletons, and toast notifications
- Dark mode support
- Hardened backend with Helmet, rate limiting, input validation, and centralized error handling

## Tech Stack

**Frontend:** React (Vite), React Router DOM, Axios, Tailwind CSS, React Icons, Framer Motion, React Hot Toast, Context API

**Backend:** Node.js, Express.js

**Database:** MongoDB with Mongoose

**Auth:** JWT + bcryptjs

**File Upload:** Multer

**Security/Utilities:** helmet, express-rate-limit, cors, morgan, dotenv, validator

## Folder Structure

```
shop-sphere/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── asyncHandler.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartItem.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ManageProducts.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   ├── EditProduct.jsx
│   │   │   ├── ManageOrders.jsx
│   │   │   └── NotFound.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation

### Prerequisites

- Node.js v18+ and npm
- MongoDB (local install or a MongoDB Atlas cluster)

### MongoDB Setup

**Option A — Local MongoDB:**

1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start the MongoDB service (`mongod`)
3. Use the connection string: `mongodb://127.0.0.1:27017/shopsphere`

**Option B — MongoDB Atlas (cloud, recommended):**

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user and whitelist your IP (or `0.0.0.0/0` for development)
3. Copy the provided connection string and use it as `MONGO_URI`

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your own values (see Environment Variables below)
npm run dev
```

The API server will start on `http://localhost:5000` (or the port you set).

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# edit .env if your API runs on a different URL
npm run dev
```

The frontend will start on `http://localhost:5173`.

### Environment Variables

**backend/.env**

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the API server runs on | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/shopsphere` |
| `JWT_SECRET` | Secret key for signing JWTs (use a long random string) | `your_long_random_secret` |
| `JWT_EXPIRES_IN` | JWT expiry duration | `30d` |
| `CLIENT_URL` | Frontend origin, used for CORS | `http://localhost:5173` |

**frontend/.env**

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000/api` |

### Run the Project

Open two terminals:

```bash
# Terminal 1 - backend
cd backend
npm run dev

# Terminal 2 - frontend
cd frontend
npm run dev
```

Then visit `http://localhost:5173` in your browser.

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Login and receive a JWT |
| GET | `/auth/profile` | Private | Get the logged-in user's profile |

### Products

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/products` | Public | List products (supports `keyword`, `category`, `minPrice`, `maxPrice`, `page`, `limit`) |
| GET | `/products/:id` | Public | Get a single product |
| POST | `/products` | Admin | Create a product (multipart form, field `image`) |
| PUT | `/products/:id` | Admin | Update a product |
| DELETE | `/products/:id` | Admin | Delete a product |

### Orders

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/orders` | Private | Place a new order |
| GET | `/orders/my` | Private | Get the logged-in user's orders |
| GET | `/orders` | Admin | Get all orders |
| PUT | `/orders/:id` | Admin | Update order status |
| DELETE | `/orders/:id` | Admin | Delete an order |

### Users

| Method | Endpoint | Access | Description |
|---|---|---|---|
| PUT | `/users/profile` | Private | Update the logged-in user's profile |
| GET | `/users` | Admin | List all users |
| GET | `/users/stats` | Admin | Get dashboard stats (users, products, orders, revenue) |

Authenticated requests must include the header: `Authorization: Bearer <token>`

## Default Admin Access

There is no seeded admin account. To create one:

1. Register a normal account through the app (`/register`)
2. In your MongoDB database, open the `users` collection and change that user's `role` field from `"user"` to `"admin"`
3. Log out and log back in — the Admin link will now appear in the navbar

## Deployment

**Backend:** Deploy to a Node host such as Render, Railway, or an AWS/DigitalOcean VM. Set the environment variables from the table above in your hosting provider's dashboard, and point `MONGO_URI` to your production MongoDB (e.g., MongoDB Atlas).

**Frontend:** Build the production bundle and deploy the static output to Vercel, Netlify, or any static host:

```bash
cd frontend
npm run build
```

This outputs a `dist/` folder. Set `VITE_API_URL` in your hosting provider to your deployed backend's URL before building. Remember to update `CLIENT_URL` in the backend's environment variables to match your deployed frontend's URL so CORS works correctly.

## License

MIT
