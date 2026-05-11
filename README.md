# 🛍️ Product Catalog (Backend)

REST API for the Product Catalog app built with Node.js, Express & MongoDB.

## 🚀 Tech Stack
- Node.js
- Express.js
- MongoDB & Mongoose
- dotenv, cors

## ⚙️ Setup
1. Clone the repo
2. `npm install`
3. Create `.env` file: `MONGO_URI=mongodb://localhost:27017/product_catalog_db`
4. `npm run dev`

## 📡 API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/products | Get all products |
| POST | /api/products | Add new product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| POST | /api/products/seed | Seed sample data |