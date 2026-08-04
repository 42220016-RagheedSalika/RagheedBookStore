# RagheedBookStore API (Phase 2)

Node.js + Express + MySQL backend for authentication, book CRUD, orders, and admin tools.

## Prerequisites

- Node.js 18+
- MySQL running locally

## Setup

1. Copy environment file and edit MySQL credentials:

```bash
cd server
copy .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Create tables, seed the catalog, and create the admin user:

```bash
npm run db:init
```

Default admin (change in `.env` before init if you want):

- Email: `admin@ragheedbookstore.com`
- Password: `Admin123!`

4. Start the API (default port `4000`):

```bash
npm run dev
```

Health check: `GET http://localhost:4000/api/health`

## Main endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/signup` | No | Create customer account |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/books` | No | List/filter books |
| GET | `/api/books/:id` | No | Book detail |
| POST/PUT/DELETE | `/api/books` | Admin | Book CRUD |
| POST | `/api/orders` | Yes | Place order |
| GET | `/api/orders` | Admin | All orders |
| GET | `/api/orders/mine` | Yes | My orders |
| GET | `/api/orders/:id` | Yes | Order detail (owner/admin) |
| GET | `/api/admin/stats` | Admin | Dashboard counts |
| GET | `/api/admin/users` | Admin | User list |

## Deploy

See [`DEPLOY.md`](DEPLOY.md) for Railway / Render + MySQL steps.

## Frontend

In the project root, copy `.env.example` to `.env` with:

```
VITE_API_URL=http://localhost:4000
```

Then run `npm run dev` for the React storefront. Open `/admin` while logged in as admin.
