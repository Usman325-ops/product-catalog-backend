import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productsRouter from "./src/routes/products.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5005;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/product_catalog_db";

mongoose.connect(MONGO_URI, { })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.json({ message: "Product Catalog API running" });
});

app.use("/api/products", productsRouter);

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
