# Deploying the RagheedBookStore API

The React storefront stays on **GitHub Pages**. Host this Node.js API on **Railway** or **Render** with a MySQL database.

## Option A — Railway (recommended for MySQL)

1. Create a project at [railway.app](https://railway.app).
2. Add a **MySQL** plugin/service and copy host, port, user, password, database.
3. Add a **GitHub Repo** service pointing at this repository.
4. Set the service **Root Directory** to `server`.
5. Start command: `npm start` (see `railway.json` / `Procfile`).
6. Set environment variables:

| Variable | Example |
|----------|---------|
| `DB_HOST` | Railway MySQL host |
| `DB_PORT` | `3306` (or Railway port) |
| `DB_USER` | MySQL user |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | `ragheed_bookstore` |
| `JWT_SECRET` | long random string |
| `CORS_ORIGIN` | `https://42220016-RagheedSalika.github.io` |
| `ADMIN_EMAIL` | `admin@ragheedbookstore.com` |
| `ADMIN_PASSWORD` | strong password |

7. After the first deploy, open a one-off shell / local machine with production DB env and run:

```bash
cd server
npm run db:init
```

8. Public API URL looks like `https://your-service.up.railway.app`.
9. In GitHub Pages frontend build, set `VITE_API_URL` to that URL (GitHub Actions secret or `.env` for local).

## Option B — Render

1. Create a **Web Service** from this GitHub repo.
2. **Root Directory:** `server`
3. **Build:** `npm install`
4. **Start:** `npm start`
5. Attach / use an external MySQL (Railway MySQL, Aiven, PlanetScale-compatible MySQL, etc.) and set the same `DB_*` + `JWT_SECRET` + `CORS_ORIGIN` variables.
6. Health check path: `/api/health`
7. Run `npm run db:init` once against that MySQL (from your machine with production env values).

You can also apply [`render.yaml`](../render.yaml) from the repo root (Blueprint).

## Frontend CORS

`CORS_ORIGIN` may be a comma-separated list, for example:

```
https://42220016-RagheedSalika.github.io,http://localhost:5173
```

## Verify

```bash
curl https://YOUR-API-URL/api/health
curl https://YOUR-API-URL/api/books
```
