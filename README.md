# 🍨 IceHub Ice Cream Shop - Complete Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Technology Stack](#technology-stack)
4. [Features Implemented](#features-implemented)
5. [Installation & Setup](#installation--setup)
6. [Running the Application](#running-the-application)
7. [API Integration](#api-integration)
8. [User Guide](#user-guide)
9. [Admin Guide](#admin-guide)

---

## 🎯 Project Overview

**IceHub** is a full-stack e-commerce web application for an ice cream shop built with:
- **Frontend**: React.js with React Router
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

The application allows customers to browse, purchase ice cream products and admins to manage inventory.

---

## 📁 Project Structure

```
icehub-project/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── models/
│   │   ├── User.js               # User schema (email, password, name)
│   │   ├── Product.js            # Product schema (name, price, image)
│   │   ├── Order.js              # Order schema (items, total, status)
│   │   └── Seller.js             # Seller schema (email, password)
│   ├── routes/
│   │   ├── userRoutes.js         # User login, register, profile
│   │   ├── productRoutes.js      # Product CRUD operations
│   │   ├── orderRoutes.js        # Order management
│   │   ├── paymentRoutes.js      # Payment processing
│   │   └── sellerRoutes.js       # Admin/Seller operations
│   ├── server.js                 # Main Express server
│   ├── seed.js                   # Database seeding with 10 products
│   └── package.json              # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html            # Main HTML file
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation bar with cart badge
│   │   │   ├── Header.js         # Page header
│   │   │   ├── Footer.js         # Page footer
│   │   │   ├── ProductCard.js    # Reusable product card component
│   │   │   ├── Loader.js         # Loading spinner
│   │   │   └── ProtectedRoute.js # JWT-protected routes
│   │   ├── pages/
│   │   │   ├── Home.js           # Landing page (8 sections)
│   │   │   ├── Login.js          # User login
│   │   │   ├── Register.js       # User registration (auto-login)
│   │   │   ├── Profile.js        # User profile & order history
│   │   │   ├── Cart.js           # Shopping cart
│   │   │   ├── Checkout.js       # Order checkout form
│   │   │   ├── ProductDetail.js  # Single product details
│   │   │   ├── AdminLogin.js     # Admin login
│   │   │   ├── AdminRegister.js  # Admin registration
│   │   │   ├── AdminPanel.js     # Admin dashboard
│   │   │   └── AddProduct.js     # Add product (admin)
│   │   ├── css/
│   │   │   ├── home.css          # Home page styles
│   │   │   ├── login.css         # Auth pages
│   │   │   ├── Cart.css          # Cart & checkout
│   │   │   ├── ProductDetails.css # Product page
│   │   │   ├── AdminPanel.css    # Admin styles
│   │   │   └── animations.css    # UI animations
│   │   ├── api.js                # Axios configuration
│   │   ├── App.js                # React Router setup
│   │   └── index.js              # React entry point
│   └── package.json              # Frontend dependencies
│
├── package.json                  # Root package.json
└── README.md                     # This file
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Data Modeling)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests
- **Multer** - File uploads

### Frontend
- **React.js** - UI library
- **React Router v6** - Navigation & routing
- **Axios** - HTTP client
- **CSS3** - Modern styling with animations

---

## ✨ Features Implemented

### 1️⃣ **Project Structure & Components**
✅ Modular architecture with backend/frontend separation
✅ Reusable React components (ProductCard, Loader, etc.)
✅ Clean file organization by functionality
✅ Proper environment variable configuration
✅ Database models with Mongoose schemas

### 2️⃣ **Login & Registration System**

**User Features:**
- ✅ Email-based registration with validation
- ✅ User login with JWT authentication
- ✅ Auto-login after registration
- ✅ Auto-redirect to profile after login
- ✅ Password hashing with bcryptjs
- ✅ User profile edit functionality
- ✅ Logout with session cleanup

**Admin/Seller Features:**
- ✅ Separate seller registration
- ✅ Seller login with JWT
- ✅ Admin dashboard access
- ✅ Role-based access control

**Files:**
- `frontend/src/pages/Login.js` - Login form with validation
- `frontend/src/pages/Register.js` - Registration with auto-login
- `backend/routes/userRoutes.js` - Authentication endpoints

### 3️⃣ **API Integration for Authentication**

**Backend Structure:**
```javascript
// User Authentication Endpoints
POST   /users/register      # Create new user account
POST   /users/login         # Authenticate & return JWT token
GET    /users/profile       # Get user profile (protected)
PUT    /users/profile       # Update profile (protected)
```

**JWT Flow:**
1. User registers/logs in
2. Backend validates credentials
3. Generates JWT token
4. Returns token to frontend
5. Frontend stores in localStorage
6. Axios interceptor adds token to requests
7. Backend validates token on protected routes

**Axios Configuration (api.js):**
```javascript
const API = axios.create({ baseURL: 'http://localhost:5000' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**ProtectedRoute Component:**
- Validates token in localStorage
- Checks for user object
- Redirects to login if unauthorized
- Protects: Profile, Cart, Checkout

**Files:**
- `frontend/src/api.js` - API configuration
- `frontend/src/components/ProtectedRoute.js` - Route protection
- `backend/routes/userRoutes.js` - Auth endpoints

### 4️⃣ **Product Listing Page**

**Features:**
- ✅ Display all products from database
- ✅ Product cards with images & prices
- ✅ Responsive grid layout (3 columns on desktop)
- ✅ Lazy loading for images
- ✅ Hover effects & animations
- ✅ Quick add to cart
- ✅ Product detail view option

**Home Page Sections:**
1. **Hero Section** - Welcome banner with CTA
2. **Why Choose Us** - 4 feature cards
3. **About Section** - Company story & values
4. **Featured Flavors** - 4 highlighted products with prices
5. **Testimonials** - 3 customer reviews with 5-star ratings
6. **Newsletter** - Email signup form
7. **Product Grid** - Full catalog display
8. **Footer** - Company info, links, social media, hours

**Product Card Component:**
- Product image (from Unsplash)
- Product name
- Price in ₹ (Indian Rupees)
- Add to Cart button
- View Details link
- Star rating

**Files:**
- `frontend/src/pages/Home.js` - Home page with 8 sections
- `frontend/src/components/ProductCard.js` - Reusable card
- `frontend/src/css/home.css` - Home styling
- `frontend/src/css/ProductDetails.css` - Product page styles

**API Endpoints:**
```
GET  /products              # Get all products
GET  /products/:id          # Get single product details
POST /products              # Add product (seller only)
PUT  /products/:id          # Update product (seller only)
DEL  /products/:id          # Delete product (seller only)
```

### 5️⃣ **Cart Functionality**

**Features:**
- ✅ Add items to cart (localStorage)
- ✅ Remove items from cart
- ✅ Update product quantities
- ✅ Calculate item totals
- ✅ Calculate grand total
- ✅ Cart badge on navbar (item count)
- ✅ Clear entire cart with confirmation
- ✅ Persist cart across page refreshes
- ✅ Auth check before checkout

**Cart Page:**
- Product image & name
- Price per item
- Quantity selector (+/-)
- Item total (price × qty)
- Grand total calculation
- Remove button per item
- Clear cart button
- Continue shopping button
- Proceed to checkout button (requires login)

**Features:**
- Calculates subtotal, tax, delivery fee
- Real-time price updates
- Responsive table layout
- Empty cart message
- Smooth animations

**Storage Structure:**
```javascript
localStorage.cart = JSON.stringify([
  {
    _id: "productId",
    name: "Product Name",
    price: 120,
    image: "image_url",
    qty: 2
  }
])
```

**Files:**
- `frontend/src/pages/Cart.js` - Cart page & logic
- `frontend/src/css/Cart.css` - Cart styling
- `frontend/src/components/Navbar.js` - Cart badge

### 6️⃣ **Admin Dashboard**

**Admin Features:**

**1. Admin Authentication:**
- Separate seller registration
- Seller login (different from users)
- Role-based access control
- Session management

**2. Dashboard:**
- View all products
- Sales statistics
- Order count
- Revenue tracking
- Quick actions

**3. Product Management:**
- ✅ Add new ice cream flavors
- ✅ Edit product details (name, price, desc, image)
- ✅ Delete products
- ✅ Upload product images
- ✅ View product inventory

**4. Order Management:**
- ✅ View all customer orders
- ✅ Order details (items, total, customer)
- ✅ Update order status
- ✅ Payment verification
- ✅ Delivery tracking

**5. Inventory:**
- Stock management
- Best selling products
- Out of stock alerts

**Add Product Form:**
- Product name
- Description
- Price
- Image upload
- Category selector
- Save/Cancel buttons

**Files:**
- `frontend/src/pages/AdminLogin.js` - Admin login
- `frontend/src/pages/AdminRegister.js` - Seller registration
- `frontend/src/pages/AdminPanel.js` - Main dashboard
- `frontend/src/pages/AddProduct.js` - Add product form
- `frontend/src/css/AdminPanel.css` - Admin styling
- `backend/routes/sellerRoutes.js` - Admin routes

**Admin API Endpoints:**
```
POST   /sellers/register    # Register new seller
POST   /sellers/login       # Login seller
GET    /sellers/dashboard   # Dashboard data (protected)
POST   /products            # Add product (seller only)
PUT    /products/:id        # Edit product (seller only)
DELETE /products/:id        # Delete product (seller only)
GET    /orders              # View all orders (seller)
PUT    /orders/:id          # Update order status (seller)
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v14+ 
- npm or yarn
- MongoDB running locally
- Windows PowerShell or terminal

### Step 1: Start MongoDB

**Windows:**
```powershell
# If MongoDB is installed as a service
net start MongoDB

# Or manually start mongod.exe
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Step 2: Backend Setup

```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file (optional for local dev)
# PORT=5000
# MONGODB_URI=mongodb://127.0.0.1:27017/iceDB
# JWT_SECRET=your_secret_key

# Seed database with 10 ice cream products
npm run seed

# Start backend server
npm run dev       # Development with nodemon
# or
npm start         # Production mode
```

**Expected Output:**
```
🍨 IceHub API is running on port 5000
MongoDB connected successfully
```

### Step 3: Frontend Setup

```powershell
# In new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start React development server
npm start

# Browser opens at http://localhost:3000
```

---

## ▶️ Running the Application

### Terminal 1 - Backend
```powershell
cd backend
npm run seed    # Seed sample data (run once)
npm run dev     # Start server
```

### Terminal 2 - Frontend
```powershell
cd frontend
npm start       # Auto-opens localhost:3000
```

### Access Points
- **Frontend UI:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Products Endpoint:** http://localhost:5000/products

---

## 🔌 API Integration

### Authentication Flow

```
┌─────────────────┐
│   User Register │
└────────┬────────┘
         │ POST /users/register
         ▼
    ┌────────────┐
    │ Hash Pass  │
    │ Save User  │
    └────┬───────┘
         │ Returns token
         ▼
┌─────────────────────┐
│ Storage in localStorage
│ - token
│ - user (object)
│ - loggedUser (backup)
└─────────────────────┘
         │
         ▼
┌─────────────────────┐
│ Auto-login & Redirect
│ to /profile
└─────────────────────┘
```

### Request/Response Example

**Login Request:**
```javascript
POST http://localhost:5000/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "user@example.com",
    "avatar": "https://..."
  }
}
```

### All API Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| **USERS** |
| POST | `/users/register` | ❌ | Register user |
| POST | `/users/login` | ❌ | Login user |
| GET | `/users/profile` | ✅ | Get profile |
| PUT | `/users/profile` | ✅ | Update profile |
| **PRODUCTS** |
| GET | `/products` | ❌ | All products |
| GET | `/products/:id` | ❌ | Single product |
| POST | `/products` | ✅ Seller | Add product |
| PUT | `/products/:id` | ✅ Seller | Edit product |
| DELETE | `/products/:id` | ✅ Seller | Delete product |
| **ORDERS** |
| POST | `/orders` | ✅ | Create order |
| GET | `/orders/user/:id` | ✅ | User's orders |
| GET | `/orders` | ✅ Seller | All orders |
| PUT | `/orders/:id` | ✅ Seller | Update status |
| **PAYMENTS** |
| POST | `/payments/process` | ✅ | Process payment |
| **SELLERS** |
| POST | `/sellers/register` | ❌ | Register seller |
| POST | `/sellers/login` | ❌ | Login seller |

---

## 👥 User Guide (Customer)

### 1. **Browse Products**
1. Open http://localhost:3000
2. Scroll to view all 10 ice cream flavors
3. See product cards with images, names, and prices

### 2. **User Registration**
1. Click "Register" or "Sign Up" button
2. Fill in:
   - Full Name
   - Email address
   - Password
3. Click "Register"
4. **Auto-redirects to profile page**
5. Auto-logged in as user

### 3. **User Login**
1. Click "Login" button
2. Enter:
   - Email (registered email)
   - Password
3. Click "Login"
4. **Redirects to Profile page**

### 4. **Product Details**
1. Click product card or "View Details"
2. See:
   - Full-size product image
   - Product description
   - Price in ₹
   - Availability status
3. Click "Add to Cart" or "Buy Now"

### 5. **Shopping Cart**
1. Click cart icon on navbar (shows item count)
2. View cart items:
   - Product image
   - Product name
   - Price per item
   - Quantity (use +/- buttons)
   - Item total
   - Grand total
3. Options:
   - Update quantity
   - Remove item
   - Clear entire cart
   - Continue shopping (back to Home)
   - Proceed to checkout

### 6. **Checkout Process**
1. Click "Proceed to Checkout"
2. **Auto-redirects to login if not authenticated**
3. Fill checkout form:
   - Delivery Address (textarea)
   - Phone Number
   - Select Payment Method:
     - 💳 Card
     - 📱 UPI
     - 🏦 Bank Transfer
     - 🚚 Cash on Delivery
4. Review order summary table
5. Click "Place Order & Pay"
6. Order confirmation message
7. **Auto-redirects to Profile**

### 7. **View Order History**
1. Go to Profile page
2. Click "Orders" tab
3. See all placed orders in table:
   - Order ID
   - Order Date
   - Items count
   - Total amount
   - Payment Status (Paid/Pending)
4. Order status with badges

### 8. **User Profile**
1. Click "Profile" tab
2. View your information:
   - Name
   - Email
   - Avatar (if set)
3. Edit profile:
   - Update name
   - Change password
   - Upload avatar
4. Click "Logout" to logout

### Navigation Map
```
Home (Menu) → Product Details → Cart → Checkout → Profile Orders
   ↓                                                     ↓
Featured                                            Logout
Sections

Register → Auto-Login → Profile
Login → Profile
```

---

## 🛠️ Admin Guide (Seller)

### 1. **Seller Registration**
1. Click "Admin Register" link on login page
2. Fill:
   - Shop Name
   - Email address
   - Password
3. Click "Register as Seller"
4. Navigate to Admin Login

### 2. **Seller Login**
1. Click "Admin Login" link
2. Enter:
   - Email (seller email)
   - Password
3. Click "Login"
4. **Enters Admin Dashboard**

### 3. **Admin Dashboard**
View dashboard with:
- Total products count
- Total orders count
- Recent orders
- Quick action buttons
- Product list

### 4. **Add New Product**
1. Click "Add Product" button
2. Fill form:
   - Product Name (e.g., "Vanilla Bliss")
   - Description (flavor details)
   - Price (in ₹)
   - Image URL or upload
   - Category (optional)
3. Click "Save Product"
4. Product added to inventory

### 5. **Edit Product**
1. In Dashboard, find product
2. Click "Edit" button
3. Update fields:
   - Name
   - Description
   - Price
   - Image
4. Click "Update"
5. Changes saved

### 6. **Delete Product**
1. In Dashboard, find product
2. Click "Delete" button
3. Confirm deletion
4. Product removed from inventory

### 7. **View Orders**
1. Click "Orders" section in dashboard
2. See all customer orders with:
   - Order ID
   - Customer name
   - Items ordered
   - Total amount
   - Current status
   - Payment status
3. Click order for details

### 8. **Update Order Status**
1. In Orders list, click order
2. View order items and customer address
3. Update status:
   - Processing
   - Shipped
   - Delivered
   - Cancelled
4. Click "Update Status"
5. Customer notified (if email configured)

---

## 📊 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String (URL),
  role: "user",
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image: String (URL),
  sellerId: ObjectId (ref: Seller),
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [
    {
      productId: ObjectId,
      name: String,
      price: Number,
      qty: Number,
      image: String
    }
  ],
  totalPrice: Number,
  shippingAddress: {
    line1: String (address)
  },
  phone: String,
  paymentMethod: String,
  isPaid: Boolean,
  isDelivered: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Seller Model
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  shopName: String,
  role: "seller",
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Security Features

✅ **Password Security**
- Bcryptjs hashing (10 salt rounds)
- Passwords never stored plain text
- Salted hash prevents rainbow attacks

✅ **Authentication**
- JWT token-based auth
- Token expiration (configurable)
- Token stored in localStorage
- Secure token validation

✅ **Protected Routes**
- ProtectedRoute component checks token
- Redirects unauthenticated users to login
- Admin routes check seller role
- Token sent with every API request

✅ **API Security**
- CORS configured for frontend origin
- Authorization headers validated
- Role-based access control
- Input validation & sanitization

---

## 📦 Sample Data (Pre-loaded)

Database seeded with 10 ice cream products:

| # | Name | Price | Image |
|---|------|-------|-------|
| 1 | Chocolate Bliss | ₹120 | ✅ Unsplash |
| 2 | Strawberry Dream | ₹110 | ✅ Unsplash |
| 3 | Classic Vanilla | ₹100 | ✅ Unsplash |
| 4 | Mango Magic | ₹130 | ✅ Unsplash |
| 5 | Mint Choco Chip | ₹125 | ✅ Unsplash |
| 6 | Pistachio Paradise | ₹135 | ✅ Unsplash |
| 7 | Cookie Crunch | ₹128 | ✅ Unsplash |
| 8 | Butterscotch Bliss | ₹128 | ✅ Unsplash |
| 9 | Rum & Raisin | ₹140 | ✅ Unsplash |
| 10 | Coffee Craze | ₹124 | ✅ Unsplash |

---

## 🐛 Troubleshooting

### MongoDB Not Running
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** Start MongoDB service
```powershell
net start MongoDB
```

### Port 5000 Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Fix:** Kill process or change port in server.js

### CORS Errors
```
Access blocked by CORS policy
```
**Fix:** Check CORS settings in backend server.js

### Token Invalid/Expired
- Clear localStorage
- Login again to get new token

### Products Not Showing
- Run `npm run seed` in backend
- Check MongoDB is running
- Verify API at http://localhost:5000/products

---

## 🚀 Next Steps

1. ✅ Start MongoDB
2. ✅ Start Backend (`npm run dev` in backend)
3. ✅ Start Frontend (`npm start` in frontend)
4. ✅ Register new user account
5. ✅ Browse products on home page
6. ✅ Add items to cart
7. ✅ Complete checkout
8. ✅ View order in profile

---

## 📚 File Reference Guide

| File | Purpose | Key Variables |
|------|---------|---------------|
| **Backend** |
| `server.js` | Express app setup | `PORT`, routes, middleware |
| `config/db.js` | MongoDB connection | `MONGODB_URI` |
| `models/User.js` | User schema | name, email, password, avatar |
| `models/Product.js` | Product schema | name, description, price, image |
| `models/Order.js` | Order schema | items, totalPrice, status |
| `routes/userRoutes.js` | Auth endpoints | register, login, profile |
| `routes/productRoutes.js` | Product endpoints | GET, POST, PUT, DELETE |
| **Frontend** |
| `App.js` | React Router setup | Routes, PrivateRoute |
| `pages/Home.js` | Landing page | 8 sections, product cards |
| `pages/Login.js` | Login form | Email, password, JWT |
| `pages/Register.js` | Registration | Auto-login after signup |
| `pages/Profile.js` | User profile | Orders tab, profile edit |
| `pages/Cart.js` | Shopping cart | Cart items, total, checkout |
| `pages/Checkout.js` | Order form | Address, phone, payment method |
| `components/ProtectedRoute.js` | Route guard | Token validation |
| `api.js` | Axios config | API interceptors, baseURL |

---

## 💡 Tips & Best Practices

1. **Data Persistence**: Cart data stored in localStorage survives page refreshes
2. **Token Storage**: Both "token" and "user" keys stored for compatibility
3. **Error Handling**: All endpoints include try-catch and error messages
4. **Responsive Design**: Works on desktop, tablet, and mobile
5. **Performance**: Images lazy-loaded from Unsplash for faster loading

---

## 👨‍💻 Support

For issues, refer to:
- Inline code comments in files
- This documentation
- Error messages in browser console
- Backend logs in terminal

---

## 📄 License

Open source project. Use freely for learning and development.

**Ready to serve delicious ice cream! 🍨✨**
