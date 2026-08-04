# RagheedBookStore API (Phase 2 — Part 1)

Node.js + Express + MySQL backend for authentication, book CRUD, and orders.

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

3. Create tables and seed the catalog:

```bash
npm run db:init
```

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
| POST/PUT/DELETE | `/api/books` | Yes | Book CRUD (admin UI in Part 2) |
| POST | `/api/orders` | Yes | Place order |
| GET | `/api/orders/mine` | Yes | My orders |
| GET | `/api/orders/:id` | Yes | Order detail (owner) |

## Frontend

In the project root, copy `.env.example` to `.env` with:

```
VITE_API_URL=http://localhost:4000
```

Then run `npm run dev` for the React storefront.
