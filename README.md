# HappyBasket

**Pre-Packed Grocery Kits E-commerce Platform**

A full-stack web application for ordering pre-packed grocery kits with fresh ingredients delivered to your door.

## Features

### User Features
- 🛒 Browse and search grocery kits by category
- 🔍 Filter products by breakfast, lunch, dinner, snacks, healthy, family, or single servings
- 🛍️ Shopping cart with quantity management
- 👤 User authentication (register/login)
- 📦 Order history and tracking
- 💳 Checkout process with address management

### Admin Features
- ➕ Add, edit, and delete products
- 📊 View and manage all orders
- 📈 Update order status (pending, processing, shipped, delivered)

### Technical Features
- Responsive design for mobile and desktop
- Real-time cart updates
- JWT-based authentication
- RESTful API architecture
- MongoDB database
- TypeScript for type safety

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **React Router** for navigation
- **React Context API** for state management
- **Axios** for API calls
- **React Icons** for UI icons
- **React Toastify** for notifications
- **CSS3** with custom styling

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** enabled
- **Morgan** for logging
- **Express Validator** for input validation

## Project Structure

```
HappyBasket/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── orderController.js
│   │   │   └── productController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── Order.js
│   │   │   ├── Product.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── productRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Navbar.css
│   │   │   ├── ProductCard.tsx
│   │   │   └── ProductCard.css
│   │   ├── context/
│   │   │   ├── AuthContext.tsx
│   │   │   └── CartContext.tsx
│   │   ├── pages/
│   │   │   ├── Auth.css
│   │   │   ├── Cart.css
│   │   │   ├── Cart.tsx
│   │   │   ├── Home.css
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Products.css
│   │   │   ├── Products.tsx
│   │   │   └── Register.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── .gitignore
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HappyBasket
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `.env` and update the following:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/happybasket
   JWT_SECRET=your_secure_secret_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running
   mongod
   ```

5. **Run the application**
   
   **Development Mode (both frontend & backend):**
   ```bash
   npm run dev
   ```
   
   **Or run separately:**
   
   Backend only:
   ```bash
   npm run dev:backend
   ```
   
   Frontend only:
   ```bash
   npm run dev:frontend
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get all orders (admin only)
- `GET /api/orders/myorders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)
- `PUT /api/orders/:id/pay` - Update order to paid (protected)
- `PUT /api/orders/:id/deliver` - Update order to delivered (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

## Usage

### For Users

1. **Browse Products**: Visit the homepage and click "Shop Now" or navigate to Products
2. **Filter Products**: Use category filters and search to find what you need
3. **Add to Cart**: Click the "Add" button on product cards
4. **View Cart**: Click the cart icon in the navbar
5. **Checkout**: Review your cart and click "Proceed to Checkout"
6. **Login/Register**: Create an account or login to complete your order
7. **Track Orders**: View your order history in "My Orders"

### For Admins

1. **Login** with admin credentials
2. **Manage Products**: Add, edit, or remove grocery kits
3. **View Orders**: See all customer orders
4. **Update Status**: Change order status (processing, shipped, delivered)

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  address: {
    street, city, state, zipCode, country
  },
  phone: String,
  role: String (user|admin)
}
```

### Product
```javascript
{
  name: String,
  description: String,
  category: String (breakfast|lunch|dinner|snacks|healthy|family|single),
  price: Number,
  image: String,
  items: [{name, quantity}],
  servings: Number,
  stock: Number,
  rating: Number,
  numReviews: Number,
  tags: [String],
  isActive: Boolean
}
```

### Order
```javascript
{
  user: ObjectId,
  orderItems: [{product, name, quantity, image, price}],
  shippingAddress: {street, city, state, zipCode, country},
  paymentMethod: String,
  itemsPrice: Number,
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  status: String (pending|processing|shipped|delivered|cancelled)
}
```

## Development

### Available Scripts

**Root directory:**
- `npm run dev` - Run both frontend and backend
- `npm run install:all` - Install all dependencies
- `npm run build` - Build frontend for production
- `npm start` - Start backend server

**Backend:**
- `npm start` - Run production server
- `npm run dev` - Run development server with nodemon

**Frontend:**
- `npm run dev` - Run development server with Vite
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Production Build

1. **Build frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Set environment to production**
   ```bash
   cd backend
   # Update .env
   NODE_ENV=production
   ```

3. **Start server**
   ```bash
   npm start
   ```

## Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Advanced admin dashboard
- [ ] Inventory management
- [ ] Discount codes and promotions
- [ ] Multi-image product gallery
- [ ] Order tracking with real-time updates
- [ ] Social media integration

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ for fresh, healthy eating**
