# 💳 PayShop Backend

A RESTful backend API that simulates a real-world payment flow inspired by Razorpay's architecture. Built with Node.js, Express, and MongoDB.

---

## 🚀 Live Demo

> Backend API: _coming soon (deployment in progress)_

---

## 🛠 Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB with Mongoose
- **Authentication** — JWT (JSON Web Tokens)
- **Password Hashing** — bcrypt
- **Payment Simulation** — HMAC-SHA256 signature verification (Node.js crypto)

---

## ✨ Features

- ✅ User Signup & Login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Role-based access control (user / admin)
- ✅ Product listing
- ✅ Order creation with stock validation
- ✅ Simulated payment flow following Razorpay's HMAC signature pattern
- ✅ Payment verification with signature matching
- ✅ Atomic stock deduction on successful payment
- ✅ Order history per user
- ✅ Admin route to view all orders

---

## 💡 Payment Flow (Razorpay Pattern)

```
POST /orders        → Creates order (status: pending)
                      Backend generates paymentId + HMAC signature
                      Returns them to frontend
                        ↓
                    Frontend opens payment modal
                    User clicks Pay or Fail
                        ↓
POST /payment/verify → Backend re-computes signature
                       Compares with received signature
                       If match → deducts stock → status: paid
                       If mismatch → status: failed
```

> The `PAYMENT_SECRET` never leaves the server. Signature is generated and verified on the backend only — same pattern Razorpay uses.

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── authController.js   # Signup, Login
│   ├── orderController.js  # Create, get orders
│   ├── paymentController.js# Payment verification
│   └── productController.js# Get products
├── middleware/
│   └── auth.js             # JWT auth + role authorization
├── models/
│   ├── User.js
│   ├── Product.js
│   └── Order.js
├── routes/
│   ├── authRoutes.js
│   ├── orderRoutes.js
│   ├── paymentRoutes.js
│   └── productRoutes.js
├── seed.js                 # Seed products to DB
├── server.js               # Entry point
└── .env                    # Environment variables (not pushed)
```

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/kishan1801/payment-practice-backend.git
cd payment-practice-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file in root
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/payshop
JWT_SECRET=your_jwt_secret_here
PAYMENT_SECRET=your_payment_secret_here
```

### 4. Seed the database
```bash
node seed.js
```

### 5. Start the server
```bash
npm start
```

Server runs at `http://localhost:3000`

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Register new user | ❌ |
| POST | `/api/auth/login` | Login and get token | ❌ |

### Products
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | Get all products | ❌ |

### Orders
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Create new order | ✅ |
| GET | `/api/orders` | Get user's orders | ✅ |
| GET | `/api/orders/:id` | Get single order | ✅ |
| GET | `/api/admin/orders` | Get all orders | ✅ Admin |

### Payment
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/payment/verify` | Verify payment signature | ✅ |

---

## 🔐 Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `PAYMENT_SECRET` | Secret key for HMAC signature generation |

---

## 👨‍💻 Author

**Kishan** — [github.com/kishan1801](https://github.com/kishan1801)
