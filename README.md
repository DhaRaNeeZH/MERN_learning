# MERN Learning Project

A full-stack **MERN** (MongoDB, Express, React, Node.js) e-commerce learning repository with authentication, product management, and shopping cart functionality.

## Project Structure

```text
MERN_learning/
├── Backend/                 # Express + MongoDB REST API
│   ├── Config/              # Database connection (DB.js)
│   ├── Controller/          # Route handlers (user, product, cart)
│   ├── Middleware/          # JWT auth & admin middleware
│   ├── Model/               # Mongoose schemas (User, Product, Cart)
│   ├── Routing/             # Express routers (/auth, /product, /cart)
│   ├── .env.example         # Environment variable template
│   ├── index.js             # Express server entry point
│   └── package.json
├── kec_frontend/            # React + Vite frontend
│   ├── public/              # Static public assets
│   ├── src/
│   │   ├── assets/          # Images and icons
│   │   ├── components/      # Reusable UI components (Navbar, Props)
│   │   ├── pages/           # Route pages (Products, Login, Register, Cart, AdminProducts)
│   │   ├── api.js           # Axios instance with JWT interceptor
│   │   ├── App.jsx          # App routes & auth state
│   │   └── main.jsx         # React entry point
│   └── package.json
├── notes/                   # JavaScript practice & learning notes
│   └── js-basics.js
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)

### 1. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/` based on `Backend/.env.example`:

```env
mongo_url=mongodb://localhost:27017/your_database_name
jwt_secret=your_jwt_secret_key
```

Start the backend server (runs on `http://localhost:3000`):

```bash
npm run dev
```

### 2. Frontend Setup

In a new terminal:

```bash
cd kec_frontend
npm install
npm run dev
```

The frontend dev server runs on `http://localhost:5173`.

## API Endpoints

### Auth (`/auth`)
- `POST /auth/register` — Register a new user
- `POST /auth/login` — Log in and receive a JWT token

### Products (`/product`)
- `GET /product` — Get all products
- `GET /product/:id` — Get a single product by ID
- `POST /product` — Create a product (Admin only)
- `PUT /product/:id` — Update a product (Admin only)
- `DELETE /product/:id` — Delete a product (Admin only)

### Cart (`/cart`)
- `POST /cart` — Get current user's cart (Authenticated)
- `POST /cart/add` — Add item to cart (Authenticated)
- `PUT /cart/increase/:id` — Increase item quantity (Authenticated)
- `PUT /cart/decrease/:id` — Decrease item quantity (Authenticated)
- `DELETE /cart/remove/:id` — Remove item from cart (Authenticated)

## Frontend Routes
- `/` — Products listing
- `/login` — User login
- `/register` — User registration
- `/cart` — Shopping cart (requires login)
- `/admin` — Admin product management (requires admin user)
