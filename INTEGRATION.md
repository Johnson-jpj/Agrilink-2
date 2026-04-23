# AgriLink Rwanda — Frontend-Backend Integration

## Overview
The AGRILINK frontend is now fully connected to the agriconect backend API.

## Backend API Routes (Port 5000)

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register new user (farmer, buyer, transporter, admin)
- `POST /api/auth/login` — Login and receive JWT token

### Users (`/api/users`)
- `GET /api/users/me` — Get current user profile (requires auth)
- `GET /api/users` — List all users (admin only)
- `DELETE /api/users/:id` — Delete user (admin only)

### Products (`/api/products`)
- `GET /api/products` — List all products
- `GET /api/products/me` — List farmer's own products (farmer only)
- `POST /api/products` — Create product (farmer only)
- `PUT /api/products/:id` — Update product (farmer only)
- `DELETE /api/products/:id` — Delete product (farmer only)

### Orders (`/api/orders`)
- `POST /api/orders` — Place order (buyer only)
- `GET /api/orders` — List user's orders (buyer only)
- `GET /api/orders/:id` — Get order details (buyer only)

### Transport (`/api/transport`)
- `POST /api/transport` — Assign transporter (admin only)
- `POST /api/transport/:id/accept` — Accept delivery (transporter only)
- `POST /api/transport/:id/reject` — Reject delivery (transporter only)
- `PATCH /api/transport/:id` — Update transport status (transporter only)
- `GET /api/transport` — List transport records

### Reviews (`/api/reviews`)
- `POST /api/reviews` — Create review
- `GET /api/reviews` — List reviews

### Admin (`/api/admin`)
- `GET /api/admin/analytics` — Get platform analytics (admin only)
- `GET /api/admin/orders` — Get all orders (admin only)

## Frontend Pages Connected

### ✅ login.html
- Calls `/api/auth/login`
- Stores JWT token and user data in localStorage
- Redirects to dashboard or admin panel based on role

### ✅ register.html
- Calls `/api/auth/register`
- Supports farmer, buyer, transporter roles
- Auto-login after registration

### ✅ dashboard.html
- Loads user profile
- Displays farmer's products (for farmers)
- Shows recent orders
- Create/edit/delete products

### ✅ products.html
- Lists all products from `/api/products`
- Place orders via `/api/orders`

### ✅ orders.html
- Lists user's orders
- Submit reviews
- Track order status

### ✅ tracking.html
- Lists transport records
- Shows delivery status

### ✅ admin.html
- Admin analytics
- User management (list/delete)
- Requires admin role

## Setup Instructions

### 1. Start Backend (Port 5000)
```bash
cd "C:\Users\Hello\Desktop\agriconect backend"
npm install
# Create .env file with DATABASE_URL, JWT_SECRET, etc.
npm run dev
```

### 2. Start Frontend (Port 5050)
```bash
cd "C:\Users\Hello\Desktop\AGRILINK"
npm install
npm start
```

### 3. Access the App
- Frontend: http://localhost:5050
- Backend API: http://localhost:5000/api
- API Docs: http://localhost:5000/api/docs

## API Client (`public/js/api/api.js`)
All API calls are centralized in this file with:
- Token management (localStorage)
- Request helper with auth headers
- Toast notifications
- Auth guards (requireAuth)

## Environment Variables

### Backend (.env)
```
PORT=5000
DATABASE_URL=postgres://username:password@localhost:5432/agrilink_rwanda
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Frontend (.env)
```
PORT=5050
```

## CORS Configuration
Backend allows origins:
- http://localhost:5050
- http://127.0.0.1:5050
- http://localhost:5500 (Live Server)
- http://127.0.0.1:5500

## Testing the Integration

1. **Register a new farmer:**
   - Go to http://localhost:5050/pages/register.html
   - Fill form, select "Farmer" role
   - Submit → Auto-login → Redirected to dashboard

2. **Create a product (as farmer):**
   - Dashboard → "Add New Listing" button
   - Fill product details → Submit
   - Product appears in "My Listings" table

3. **Browse products (as buyer):**
   - Register as "Buyer"
   - Go to Marketplace
   - Click product → Place order

4. **Admin panel:**
   - Register as "Admin"
   - Access admin.html
   - View analytics, manage users

## Notes
- All authenticated routes require `Authorization: Bearer <token>` header
- Role-based access is enforced on both frontend and backend
- Frontend validates roles before showing pages (requireAuth function)
- Backend validates roles via middleware (allowRoles)
