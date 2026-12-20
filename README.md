# E-Commerce Web App — Angular

An Angular 19 e-commerce front end with server-side rendering (SSR), product
listing, categories, product details, a shopping cart, and login/register
pages. It runs from a clean clone with no external API: the catalog is a
bundled demo seed and authentication is a local demo (see Limitations).

## Features

- Home page with featured and popular products
- Product listing with name search
- Category browsing and per-category product lists
- Product details pages
- Shopping cart persisted in `localStorage`
- Login and register pages with route guards
- Responsive layouts with PrimeNG components

## Tech Stack

- Angular 19, TypeScript, RxJS
- Angular SSR (`@angular/ssr`)
- PrimeNG

## Run it locally

Prerequisites: Node.js `^18.19.0 || ^20.11.1 || >=22.0.0` and npm.
No global Angular CLI is needed.

```bash
git clone https://github.com/abuoismal/anglar2.git
cd anglar2/anglar2
npm ci
npm start
```

Then open http://localhost:4200/ and log in with the demo account:

- Email: `demo@shop.local`
- Password: `demo1234`

You can also register a new account; it is stored only in your browser.

## Production build

```bash
npm run build
npm run serve:ssr:anglar2
```

The SSR server listens on http://localhost:4000/ by default (`PORT` env var
overrides it).

## Project structure

- `anglar2/` — the Angular application (project root)
- `anglar2/src/app/pages/` — home, products, category, details, cart, login, register
- `anglar2/src/app/core/service/` — catalog, category, cart, and demo auth services
- `anglar2/src/app/core/data/demo-catalog.ts` — bundled demo products/categories

## Limitations

- Demo data only: products come from a bundled seed catalog, not a live store API.
- Demo authentication only: accounts live in the browser's `localStorage`.
  This is not production authentication and must be replaced by a real
  backend before any real deployment.
- There is no checkout or payment flow yet.
