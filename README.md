# Parshwa Ply & Glass — Full Stack Application

A production-ready full-stack application for Parshwa Ply & Glass, Mumbai.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| **Backend** | Node.js, Express, TypeScript |
| **ORM** | Prisma |
| **Database** | MySQL |
| **Auth** | JWT (HTTP-only cookies) |
| **Package Manager** | Yarn Workspaces |

---

## Project Structure

```
parshwa/
├── backend/       # Express API (Node.js + Prisma + MySQL)
└── frontend/      # Next.js 14 App Router (SSR + CSR)
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- Yarn
- MySQL (local or Docker)

### 1. Install Dependencies
```bash
yarn install
```

### 2. Configure Environment

**Backend:**
```bash
cp backend/.env.example backend/.env
# Edit backend/.env — set DATABASE_URL, JWT_SECRET, etc.
```

**Frontend:**
```bash
cp frontend/.env.example frontend/.env.local
# Edit frontend/.env.local — set NEXT_PUBLIC_API_URL
```

### 3. Database Setup
```bash
cd backend
yarn prisma migrate dev --name init
yarn prisma:seed
```

### 4. Run Development Servers
```bash
# From root — runs both backend & frontend in parallel
yarn dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/v1

---

## Default User Accounts (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@parshwaply.com | Admin@123 |
| Management | management@parshwaply.com | Mgmt@123 |
| Sales | sales@parshwaply.com | Sales@123 |
| Operations | operations@parshwaply.com | Ops@123 |

---

## Roles & Permissions

| Role | Access |
|------|--------|
| **ADMIN** | Full access — all modules + user management |
| **MANAGEMENT** | All modules except user creation/deletion |
| **SALES** | Orders, customers, invoices, payments |
| **OPERATIONS** | Inventory, vendors, logistics, delivery |

---

## API Routes

```
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
GET    /api/v1/auth/me
PATCH  /api/v1/auth/change-password

GET    /api/v1/users          (ADMIN, MANAGEMENT)
POST   /api/v1/users          (ADMIN)
GET    /api/v1/users/:id      (ADMIN, MANAGEMENT)
PATCH  /api/v1/users/:id      (ADMIN, MANAGEMENT)
DELETE /api/v1/users/:id      (ADMIN)
```

---

## Build for Production

```bash
# Backend
cd backend && yarn build && yarn start

# Frontend
cd frontend && yarn build && yarn start
```
