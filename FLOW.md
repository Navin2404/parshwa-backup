# Parshwa Ply & Glass — ERP System

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| **Backend** | Node.js, Express, TypeScript |
| **ORM** | Prisma |
| **Database** | MySQL |
| **Auth** | JWT (HTTP-only cookies) + bcryptjs |
| **State** | TanStack Query v5 (server state), React useState (local) |
| **Charts** | Recharts |
| **Animations** | motion (Framer Motion) |
| **Monorepo** | Yarn Workspaces |

---

## Project Structure

```
parshwa/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── controllers/       # Request handlers (auth, user, customer, vendor, product, order, invoice, inventory, payable, report)
│   │   │   ├── middlewares/        # auth, errorHandler, rateLimiter, validation
│   │   │   ├── routes/
│   │   │   │   ├── index.ts        # Route registrar — mounts all /v1/* routes
│   │   │   │   └── v1/             # Route files per module
│   │   │   └── validations/        # Zod schemas per module
│   │   ├── core/
│   │   │   ├── constants/          # roles, permissions
│   │   │   └── utils/              # AppError, catchAsync, generateToken, sendResponse
│   │   ├── prisma/
│   │   │   ├── schema.prisma       # Complete schema (12 models, 8 enums)
│   │   │   ├── seeds/index.ts      # Seed data (users, customers, vendors, products, orders, invoices, payables, inventory)
│   │   │   └── migrations/
│   │   ├── services/               # Business logic (one per module)
│   │   ├── types/                  # Express augmentation, env types
│   │   ├── app.ts                  # Express app setup
│   │   └── server.ts               # HTTP server entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/login/       # Login page
│   │   │   ├── (super-admin)/      # Super admin panel
│   │   │   ├── erp/                # Main ERP pages
│   │   │   │   ├── dashboard/
│   │   │   │   ├── orders/         # List + /new (create order)
│   │   │   │   ├── vendors/
│   │   │   │   ├── inventory/
│   │   │   │   ├── invoicing/
│   │   │   │   ├── payments/
│   │   │   │   ├── capital/
│   │   │   │   ├── logistics/
│   │   │   │   ├── labour/
│   │   │   │   └── layout.tsx      # ERP shell (sidebar + header)
│   │   │   └── home/               # Public landing page
│   │   ├── components/
│   │   │   ├── erp/                # ERP page components (Dashboard, OrderManagement, etc.)
│   │   │   ├── landing/            # LandingPage (ported from Figma)
│   │   │   ├── layout/             # Sidebar, Header, BottomNav
│   │   │   ├── forms/              # LoginForm
│   │   │   ├── super-admin/        # Super admin components
│   │   │   ├── providers/          # QueryProvider (TanStack Query)
│   │   │   └── ui/                 # shadcn/ui primitives
│   │   └── lib/
│   │       ├── api/
│   │       │   ├── axios.ts        # Axios instance with interceptors
│   │       │   └── endpoints.ts    # API_ENDPOINTS constants
│   │       ├── hooks/              # TanStack Query hooks (useOrders, useProducts, etc.)
│   │       ├── types/              # TypeScript interfaces per entity
│   │       ├── constants/          # roles, routes
│   │       └── utils/              # cn() utility
│   └── package.json
├── Paeshwa-figma/                  # Original Figma export (reference only)
├── package.json                    # Root workspace config
└── FLOW.md                         # This file
```

---

## Getting Started

```bash
# 1. Install dependencies (from project root)
yarn install

# 2. Set up environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Configure backend/.env
#    DATABASE_URL="mysql://root:password@localhost:3306/parshwa_erp"
#    JWT_SECRET="your-secret"
#    PORT=5000

# 4. Run database migrations
cd backend && npx prisma migrate dev

# 5. Seed the database
npx prisma db seed

# 6. Start both servers (from root)
cd .. && yarn dev
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```

---

## Authentication Flow

```
Browser                    Frontend                   Backend
  │                           │                          │
  │  Enter credentials        │                          │
  │ ─────────────────────────>│                          │
  │                           │  POST /api/v1/auth/login │
  │                           │ ────────────────────────>│
  │                           │                          │  Validate with Zod
  │                           │                          │  Find user by email
  │                           │                          │  Compare bcrypt hash
  │                           │                          │  Generate JWT
  │                           │    Set-Cookie: token=JWT │
  │                           │ <────────────────────────│
  │                           │                          │
  │  Redirect based on role   │                          │
  │ <─────────────────────────│                          │
  │  SUPER_ADMIN → /super-admin                          │
  │  Others → /erp/dashboard                             │
```

**Middleware chain**: `protect` (verify JWT) → `restrictTo(roles)` → `requirePermission(perm)` → controller

---

## Data Flow (Order Example)

```
1. User clicks "New Order" → navigates to /erp/orders/new
2. CreateOrderForm loads customers (useCustomers) and products (useProducts)
3. User selects customer, adds line items, sets delivery details
4. User clicks "Save as Enquiry" or "Create Proforma"
5. Frontend calls POST /api/v1/orders with CreateOrderPayload
6. Backend (in transaction):
   a. Auto-generates orderNumber (PPG-ORD-xxxxx)
   b. Creates Order record
   c. Creates OrderItem records
   d. Calculates subtotal, taxAmount (18% GST), totalAmount
7. Response returns created Order with items
8. TanStack Query invalidates ['orders'] cache
9. User is redirected to /erp/orders list
```

---

## Entity Relationships

```
User ─────────┐
  │ profile   │ createdOrders
  ▼           ▼
Profile     Order ◄──────── Invoice
              │                │
              │ items          │ (orderId)
              ▼                │
           OrderItem           │
              │                │
              │ productId      │
              ▼                │
           Product             │
              │                │
              │ vendorId       │
              ▼                │
           Vendor ◄──────── Payable
              │
              │ movements
              ▼
        InventoryMovement

Customer ──── Order (1:N)
Vendor ────── Product (1:N)
Vendor ────── Payable (1:N)
Order ─────── OrderItem (1:N)
Order ─────── Invoice (1:N)
Product ───── OrderItem (1:N)
Product ───── InventoryMovement (1:N)
Product ───── ProductImage (1:N)
```

---

## Roles & Permissions

| Role | Dashboard | Orders | Vendors | Inventory | Invoicing | Payments | Capital | Logistics | Labour | Super Admin |
|------|-----------|--------|---------|-----------|-----------|----------|---------|-----------|--------|-------------|
| SUPER_ADMIN | — | — | — | — | — | — | — | — | — | Full |
| ADMIN | Full | Full | Full | Full | Full | Full | Full | Full | Full | — |
| MANAGEMENT | Full | Full | Full | Full | Full | Full | Full | Full | Full | — |
| SALES | View | Create/View | View | View | View | View | — | View | — | — |
| OPERATIONS | View | View | View | Full | View | — | — | Full | Full | — |

---

## Default Dev Credentials

| Email | Password | Role |
|-------|----------|------|
| superadmin@parshwaply.com | SuperAdmin@123 | SUPER_ADMIN |
| admin@parshwaply.com | Admin@123 | ADMIN |
| sales@parshwaply.com | Sales@123 | SALES |
| operations@parshwaply.com | Ops@123 | OPERATIONS |

---

## API Routes Reference

All routes are prefixed with `/api/v1/` and require authentication (`protect` middleware) unless noted.

| Method | Route | Description |
|--------|-------|-------------|
| POST | /auth/login | Login (public) |
| POST | /auth/register | Register (admin only) |
| GET | /auth/me | Get current user |
| POST | /auth/logout | Logout |
| | | |
| GET | /users | List users |
| GET | /users/:id | Get user |
| PATCH | /users/:id | Update user |
| DELETE | /users/:id | Delete user |
| | | |
| GET | /customers | List customers (search, pagination) |
| GET | /customers/:id | Get customer |
| POST | /customers | Create customer |
| PATCH | /customers/:id | Update customer |
| DELETE | /customers/:id | Delete customer |
| | | |
| GET | /vendors | List vendors (search, status filter) |
| GET | /vendors/:id | Get vendor |
| POST | /vendors | Create vendor |
| PATCH | /vendors/:id | Update vendor |
| DELETE | /vendors/:id | Delete vendor |
| | | |
| GET | /products | List products (search, category filter) |
| GET | /products/:id | Get product |
| POST | /products | Create product |
| PATCH | /products/:id | Update product |
| DELETE | /products/:id | Delete product |
| | | |
| GET | /orders | List orders (search, status, paymentStatus filter) |
| GET | /orders/:id | Get order with items |
| POST | /orders | Create order (with items, in transaction) |
| PATCH | /orders/:id | Update order |
| PATCH | /orders/:id/status | Update order status |
| DELETE | /orders/:id | Delete order (ENQUIRY only) |
| | | |
| GET | /invoices | List invoices |
| GET | /invoices/:id | Get invoice |
| POST | /invoices | Create invoice |
| PATCH | /invoices/:id | Update invoice |
| | | |
| GET | /inventory/movements | List inventory movements |
| POST | /inventory/adjust | Adjust stock (IN/OUT/ADJUSTMENT) |
| | | |
| GET | /payables | List payables |
| GET | /payables/:id | Get payable |
| POST | /payables | Create payable |
| PATCH | /payables/:id | Update payable |
| POST | /payables/:id/payment | Record payment |
| | | |
| GET | /reports/dashboard | Dashboard stats (KPIs, charts) |
| GET | /reports/sales | Sales report (date range) |
| GET | /reports/inventory | Inventory report |

---

## ERP Routes (Frontend)

| Route | Component | Data Source |
|-------|-----------|-------------|
| /erp/dashboard | Dashboard | useDashboardStats |
| /erp/orders | OrderManagement | useOrders |
| /erp/orders/new | CreateOrderForm | useCustomers, useProducts, useCreateOrder |
| /erp/vendors | VendorManagement | useVendors, useCreateVendor |
| /erp/inventory | InventoryTracking | useProducts |
| /erp/invoicing | InvoicingDelivery | useInvoices |
| /erp/payments | PaymentManagement | usePayables, useInvoices, useRecordPayment |
| /erp/capital | WorkingCapital | useDashboardStats, usePayables, useInvoices |
| /erp/logistics | LogisticsTracking | useOrders (delivery statuses) |
| /erp/labour | LabourTracking | Mock data (no backend model) |

---

## Seeded Data

The seed script (`npx prisma db seed`) populates:
- **5 Users**: superadmin, admin, management, sales, operations
- **5 Customers**: Ahmedabad-based interior design firms with GST numbers
- **5 Vendors**: Greenply, Century, Saint-Gobain, AGL, Merino
- **6 Products**: Plywood, glass, veneer, laminate with realistic pricing
- **5 Orders**: Various statuses (ENQUIRY → DELIVERED) with order items
- **3 Invoices**: Linked to orders
- **4 Payables**: Vendor payments at different stages
- **7 Inventory Movements**: Initial stock and adjustments

---

## Adding New Data

### Via UI
1. **Orders**: Navigate to `/erp/orders` → click "New Order" → fill form → submit
2. **Vendors**: Navigate to `/erp/vendors` → click "Add Vendor" → fill tabs → submit
3. **Payments**: Navigate to `/erp/payments` → Payables tab → click "Details" → "Mark as Paid"

### Via Seed
Edit `backend/src/prisma/seeds/index.ts`, then run:
```bash
cd backend && npx prisma db seed
```

### Via API (curl)
```bash
# Login first
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@parshwaply.com","password":"Admin@123"}' \
  -c cookies.txt

# Create a customer
curl -X POST http://localhost:5000/api/v1/customers \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"name":"New Client","phone":"+91 99999 88888","city":"Mumbai"}'
```
