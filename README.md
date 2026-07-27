# RagheedBookStore — Online Bookstore

Frontend React application for browsing, searching, and purchasing books.

**Live demo:** https://42220016-RagheedSalika.github.io/RagheedBookStore/  
**Repository:** https://github.com/42220016-RagheedSalika/RagheedBookStore

## Project description

**RagheedBookStore** is an online bookstore that lets users:

- Browse and search a book catalog
- Filter by category and sort by price or rating
- Open dynamic book detail pages
- Manage cart quantities with shipping and tax
- Complete a demo checkout and view an order confirmation

Built as a Web Advanced Phase 1 coursework project using React and Tailwind CSS.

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

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About |
| `/services` | Services / Features |
| `/contact` | Contact |
| `/books` | Browse, search, filter & sort |
| `/books/:id` | Book detail (dynamic) |
| `/cart` | Shopping cart |
| `/checkout` | Checkout form |
| `/order-confirmation/:orderId` | Order confirmation |

## Tech stack

- React 18 + Vite
- React Router
- Tailwind CSS
- Local storage for cart persistence
- GitHub Pages for hosting

## Setup instructions

### Requirements

- Node.js 18+ (Node 20 LTS recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

### Build for GitHub Pages (local check)

```bash
npm run build:pages
npm run preview
```

## Deployment (GitHub Pages)

This project deploys automatically with GitHub Actions on every push to `main`.

1. Open the repo on GitHub → **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, choose **GitHub Actions**
3. Push Part 3 (or run the workflow from the **Actions** tab)
4. Site URL: https://42220016-RagheedSalika.github.io/RagheedBookStore/

## Project report

A coursework report draft is in [`docs/Project-Report.md`](docs/Project-Report.md).  
Open it and **Print → Save as PDF** for the required PDF deliverable.

## Author

Ragheed Salika · GitHub: [42220016-RagheedSalika](https://github.com/42220016-RagheedSalika)

## License

Educational / coursework use.
