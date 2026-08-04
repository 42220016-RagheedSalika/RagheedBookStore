# RagheedBookStore — Online Bookstore

Full-stack bookstore: React storefront + Node.js/MySQL API with auth, orders, and an admin panel.

**Live frontend:** https://42220016-RagheedSalika.github.io/RagheedBookStore/  
**Repository:** https://github.com/42220016-RagheedSalika/RagheedBookStore  
**Backend:** deploy the `server/` API on [Railway](server/DEPLOY.md) or [Render](server/DEPLOY.md) (see setup below)

## Project description

**RagheedBookStore** is an online bookstore that solves browsing and purchasing books online. Users can:

- Browse and search a MySQL-backed catalog
- Filter by category and sort by price or rating
- Sign up / log in (JWT authentication)
- Manage a cart and place real orders stored in the database
- View order confirmation from the API

Administrators can:

- Open the **Admin panel** (`/admin`)
- Create, update, and delete books (CRUD)
- View all orders and registered users
- See dashboard stats (books, orders, users, revenue)

Built for Web Advanced coursework (Phase 1 frontend + Phase 2 backend).

## Screenshots

### Home
![Home page](docs/screenshots/home.png)

### Browse catalog
![Browse books](docs/screenshots/books.png)

### Book detail (dynamic page)
![Book detail](docs/screenshots/book-detail.png)

### Cart
![Filled cart](docs/screenshots/cart-filled.png)

### Checkout
![Checkout](docs/screenshots/checkout.png)

### Mobile home
![Mobile home](docs/screenshots/home-mobile.png)

> Tip: after Phase 2, capture Login and Admin panel screenshots and add them under `docs/screenshots/` (e.g. `login.png`, `admin.png`).

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About |
| `/services` | Services / Features |
| `/contact` | Contact |
| `/books` | Browse, search, filter & sort (API) |
| `/books/:id` | Book detail (API) |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (login required) |
| `/order-confirmation/:orderId` | Order confirmation |
| `/login` | Log in |
| `/signup` | Sign up |
| `/admin` | Admin panel (admin role only) |

## Tech stack

- **Frontend:** React 18 + Vite + React Router + Tailwind CSS
- **Backend:** Node.js + Express + MySQL (`server/`)
- **Auth:** JWT + bcrypt password hashing
- **Data:** Users, Books, Orders, Order items (related entities)
- **Hosting:** GitHub Pages (frontend) + Railway or Render (backend)

## Setup instructions

### Requirements

- Node.js 18+ (Node 20 LTS recommended)
- npm
- MySQL (local for development)

### 1. Backend API

```bash
cd server
copy .env.example .env
# set DB_PASSWORD, JWT_SECRET (and optional ADMIN_* values)
npm install
npm run db:init
npm run dev
```

API: `http://localhost:4000`  
Details: [`server/README.md`](server/README.md)

**Default admin account** (created by `db:init`):

- Email: `admin@ragheedbookstore.com`
- Password: `Admin123!`

### 2. Frontend storefront

```bash
# from project root
copy .env.example .env
# VITE_API_URL=http://localhost:4000
npm install
npm run dev
```

Open `http://localhost:5173`, log in as admin, then open **Admin** in the nav.

### Production build (frontend)

```bash
npm run build
npm run preview
```

### Build for GitHub Pages (local check)

```bash
npm run build:pages
npm run preview
```

## Deployment

### Frontend — GitHub Pages

The site is built with Vite (`npm run build:pages`) and published to the **`gh-pages`** branch (not the source `main` files).

**One-time setup on GitHub:**

1. Open the repo → **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**
3. Branch: **`gh-pages`** / folder: **`/` (root)** → Save

Each push to `main` runs `.github/workflows/deploy.yml`, which builds the app and updates `gh-pages`.

Optional: add repository secret **`VITE_API_URL`** = your live API base URL (e.g. `https://your-api.up.railway.app`).

Site: https://42220016-RagheedSalika.github.io/RagheedBookStore/

### Backend — Railway or Render

Follow the step-by-step guide: [`server/DEPLOY.md`](server/DEPLOY.md)

Summary:

1. Provision MySQL + a Node web service with root directory `server`
2. Set `DB_*`, `JWT_SECRET`, `CORS_ORIGIN` (include your GitHub Pages origin)
3. Run `npm run db:init` once against production MySQL
4. Point frontend `VITE_API_URL` at the public API URL

Repo helpers: [`render.yaml`](render.yaml), [`server/Procfile`](server/Procfile), [`server/railway.json`](server/railway.json)

## Database entities

| Table | Role |
|-------|------|
| `users` | Accounts (customer / admin) |
| `books` | Catalog |
| `orders` | Purchases linked to users |
| `order_items` | Line items linked to orders and books |

## Author

Ragheed Salika · GitHub: [42220016-RagheedSalika](https://github.com/42220016-RagheedSalika)

## License

Educational / coursework use.
