# Product Catalog (Backend)
## Setup
1. `cp .env.sample .env` and set `MONGO_URI`
2. `npm install`
3. `npm run dev` (or `npm start`)

## Routes
- `POST /api/products/seed` — insert dummy products
- `GET /api/products?search=mouse&category=Accessories`
