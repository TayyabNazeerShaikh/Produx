# Full-Stack Product Management System

A production-ready application built with React (Vite), Fastify, Node.js, PostgreSQL (Prisma), JWT, and Zod.

## Features

### Frontend (React + Vite)
- **Authentication**: Login page with JWT stored securely in Zustand.
- **State Management**: TanStack Query for server state, Zustand for global state.
- **UI/UX**: Tailwind CSS, shadcn/ui inspired components, Lucide icons, Sonner toasts.
- **Product Management**: Paginated listing, search, create/edit modals (Admin only), delete confirmation.
- **Routing**: React Router v6 with protected routes.

### Backend (Fastify)
- **Authentication**: JWT-based login and registration.
- **Role-Based Access Control (RBAC)**: `ADMIN` and `USER` roles.
- **Product Management**: CRUD operations for products (Admin only for write operations).
- **Validation**: Request validation using Zod.
- **Logging**: Structured logging with Pino.
- **Security**: Helmet, CORS, and bcrypt password hashing.

## Setup Instructions

### 1. Prerequisites
- Node.js (LTS)
- PostgreSQL (or Docker to run the provided `docker-compose.yml`)

### 2. Environment Variables
Copy the `.env.example` file to `.env` and configure your variables:
```bash
cp .env.example .env
```

### 3. Database Setup (Docker)
If you have Docker installed, you can spin up the PostgreSQL database and the API using:
```bash
docker-compose up -d db
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Run Migrations
Run Prisma migrations to set up the database schema:
```bash
npx prisma migrate dev --name init
```

### 6. Start the Application
**Development Mode (Frontend + Backend):**
```bash
npm run dev
```
The Fastify server will start on port 3000 and serve the Vite frontend via middleware.

**Production Mode:**
```bash
npm run build
npm start
```

## Default Users
You can create an admin user via the API or directly in the database to access the admin features.

Example to create an admin user via cURL:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "password123", "role": "ADMIN"}'
```
