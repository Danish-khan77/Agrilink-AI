# AgriLink AI - Farm to Table Marketplace

A modern, full-stack agricultural marketplace connecting farmers directly with consumers. Built with React, FastAPI, and PostgreSQL.

## Features

### Frontend (React + Vite + TailwindCSS)
- 🎨 **Beautiful UI** with custom earth-tone color scheme
- ✨ **Smooth Animations** powered by Framer Motion
- 🔐 **Authentication** - Login, Signup, Farmer Registration
- 🛒 **Shopping Cart** with real-time updates
- 👤 **User Profile** with order history and addresses
- 📱 **Fully Responsive** design
- ♿ **Accessible** components
- 📞 **Contact Us** page with inquiry form
- ❓ **FAQs** page with accordion categories
- 📚 **Help Center** with searchable knowledge base
- 👑 **Admin Dashboard** with sales/purchased analytics

### Backend (FastAPI + PostgreSQL)
- 🚀 **FastAPI** with async SQLAlchemy 2.0
- 🔒 **JWT Authentication** with secure password hashing
- 👥 **Role-based Access** (Buyer, Farmer, Logistics, Admin)
- 📦 **Product Management** with categories
- 🛍️ **Cart & Orders** with inventory tracking
- 📍 **Address Management**
- 🔍 **Search & Filter** products
- 📊 **Database Migrations** with Alembic
- 📈 **Admin Analytics** - total sold, total purchased, orders by status

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, TailwindCSS 4, Framer Motion, React Router 6 |
| Backend | FastAPI, SQLAlchemy 2.0, PostgreSQL, Pydantic 2 |
| Auth | JWT, bcrypt, python-jose |
| DevOps | Docker, Docker Compose |

## Project Structure

```
agrilink-ai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth.py          # Authentication routes
│   │   │   ├── products.py      # Product routes
│   │   │   ├── cart.py          # Cart routes
│   │   │   ├── orders.py        # Order routes
│   │   │   ├── users.py         # User routes
│   │   │   └── admin.py         # Admin analytics routes
│   │   ├── core/                # Config, security
│   │   ├── db/                  # Database session
│   │   ├── models/              # SQLAlchemy models
│   │   ├── schemas/             # Pydantic schemas
│   │   └── main.py              # FastAPI app
│   ├── requirements.txt
│   ├── Dockerfile
│   └── init_db.py
├── src/
│   ├── components/              # React components
│   │   ├── ui/                  # Reusable UI components
│   │   ├── Navbar.jsx           # Navigation with admin link
│   │   ├── Footer.jsx           # Footer with contact links
│   │   ├── ProtectedRoute.jsx   # Role-based route protection
│   │   └── ...
│   ├── pages/                   # Page components
│   │   ├── Home.jsx
│   │   ├── Marketplace.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Registration.jsx
│   │   ├── Contact.jsx          # Contact Us page
│   │   ├── FAQs.jsx             # FAQs page
│   │   ├── HelpCenter.jsx       # Help Center page
│   │   ├── About.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── TermsOfService.jsx
│   │   ├── CookiePolicy.jsx
│   │   ├── Cart.jsx
│   │   ├── Profile.jsx
│   │   ├── admin/
│   │   │   └── Dashboard.jsx    # Admin dashboard
│   │   ├── buyer/Orders.jsx
│   │   ├── farmer/Dashboard.jsx
│   │   ├── farmer/Products.jsx
│   │   ├── farmer/Orders.jsx
│   │   ├── farmer/FarmLocation.jsx
│   │   └── logistics/Dashboard.jsx
│   ├── context/                 # React Context (Auth)
│   ├── services/                # API services
│   │   └── api.js               # Axios instances + adminApi
│   ├── hooks/                   # Custom hooks
│   ├── App.jsx                  # Routing configuration
│   └── main.jsx
├── docker-compose.yml
├── docker-compose.prod.yml
├── Dockerfile.frontend
├── Dockerfile.frontend.prod
├── README.md
└── package.json
```

## Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.11+
- **PostgreSQL** 15+
- **Redis** 7+ (optional, for caching)

---

### Option 1: Using Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/Danish-khan77/Agrilink-AI.git
cd Agrilink-AI

# Copy environment file
cp backend/.env.example backend/.env

# Start all services (PostgreSQL, Redis, Backend, Frontend)
docker-compose up -d

# Initialize database with seed data
docker-compose exec backend python init_db.py
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/v1/docs

---

### Option 2: Manual Setup (Development)

#### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env with your database credentials (see Environment Variables below)

# Initialize database with seed data
python init_db.py

# Run development server
uvicorn app.main:app --reload --port 8000
```

#### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

---

## Environment Variables

### Backend (`backend/.env`)

```env
# Database
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/agrilink_ai

# Security
SECRET_KEY=your-super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

# CORS
BACKEND_CORS_ORIGINS=["http://localhost:5173","http://localhost:3000"]

# Redis (optional)
REDIS_URL=redis://localhost:6379/0

# Email (optional)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
EMAILS_FROM_EMAIL=
```

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:8000/api/v1
```

---

## Admin Setup

There is **no default admin account**. To create one:

1. Sign up a normal account via `/signup`
2. Update the role to `admin` directly in PostgreSQL/Supabase:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

3. Log out and log back in — you'll be redirected to `/admin/dashboard`
4. Ensure the backend is running on port 8000

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/signup` | Register new user |
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/register` | Farmer registration |
| GET | `/api/v1/auth/me` | Get current user |
| PUT | `/api/v1/auth/me` | Update profile |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/products` | List products (with filters) |
| GET | `/api/v1/products/search?q=` | Search products |
| GET | `/api/v1/products/{id}` | Get product details |
| POST | `/api/v1/products` | Create product (Farmer) |
| PUT | `/api/v1/products/{id}` | Update product (Farmer) |
| DELETE | `/api/v1/products/{id}` | Delete product (Farmer) |

### Categories
- `GET /api/v1/products/categories` - List categories
- `POST /api/v1/products/categories` - Create category (Admin)

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/cart` | Get cart |
| POST | `/api/v1/cart` | Add to cart |
| PUT | `/api/v1/cart/{product_id}` | Update quantity |
| DELETE | `/api/v1/cart/{product_id}` | Remove item |
| DELETE | `/api/v1/cart` | Clear cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/orders` | List orders |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders/{id}` | Get order details |
| PUT | `/api/v1/orders/{id}` | Update order (Admin) |
| DELETE | `/api/v1/orders/{id}` | Cancel order |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/users/profile` | Get profile |
| PUT | `/api/v1/users/profile` | Update profile |
| GET | `/api/v1/users/addresses` | List addresses |
| POST | `/api/v1/users/addresses` | Add address |
| PUT | `/api/v1/users/addresses/{id}` | Update address |
| DELETE | `/api/v1/users/addresses/{id}` | Delete address |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/admin/stats` | Dashboard analytics (sold, purchased, orders, users) |
| GET | `/api/v1/admin/users` | List all users |
| GET | `/api/v1/admin/orders` | List all orders |

---

## User Roles

| Role | Permissions | Redirects To |
|------|-------------|--------------|
| **Buyer** | Browse products, manage cart, place orders, manage addresses | `/marketplace` |
| **Farmer** | All buyer permissions + create/manage products, view farmer dashboard | `/farmer/dashboard` |
| **Logistics** | View assigned deliveries, update delivery status | `/logistics/dashboard` |
| **Admin** | Full access to all resources, analytics dashboard | `/admin/dashboard` |

---

## Database Schema

Key models:
- **User** - Authentication and profile
- **FarmerProfile** - Extended farmer information
- **Category** - Product categories
- **Product** - Products with pricing, inventory
- **CartItem** - Shopping cart items
- **Order** - Orders with status tracking
- **OrderItem** - Order line items
- **Address** - User addresses

---

## Development Commands

### Frontend
```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run Oxlint
```

### Backend
```bash
cd backend
uvicorn app.main:app --reload          # Start dev server
alembic revision --autogenerate -m "msg"  # Create migration
alembic upgrade head                   # Apply migrations
python init_db.py                      # Initialize with seed data
```

---

## Deployment

### Production Checklist
- [ ] Set strong `SECRET_KEY` in backend
- [ ] Configure production database
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure CORS for production domain
- [ ] Set up email service for notifications
- [ ] Configure Redis for caching/sessions
- [ ] Set up monitoring/logging
- [ ] Run database migrations

### Docker Production
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

---

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## Acknowledgments

- Built for Smart India Hackathon 2026
- Inspired by the need for fair agricultural markets
- Icons from Unicode emojis
- Images from Unsplash

---

**AgriLink AI** - Connecting Farms to Tables 🌱
