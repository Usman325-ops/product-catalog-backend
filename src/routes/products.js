import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

// Seed dummy data
router.post("/seed", async (req, res) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany([
      {
        name: "Wireless Mouse",
        price: 1499,
        category: "Accessories",
        description: "Smooth and reliable",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80"
      },
      {
        name: "Mechanical Keyboard",
        price: 6999,
        category: "Accessories",
        description: "Tactile keys",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80"
      },
      {
        name: "Smartphone X",
        price: 52999,
        category: "Mobiles",
        description: "Great camera",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
      },
      {
        name: "Laptop Pro 14",
        price: 229999,
        category: "Laptops",
        description: "Powerful performance",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80"
      },
      {
        name: "Noise Cancelling Headphones",
        price: 19999,
        category: "Audio",
        description: "Immersive sound",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
      },
      {
        name: "USB-C Hub",
        price: 3499,
        category: "Accessories",
        description: "7-in-1 hub",
        image: "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&q=80"
      },
      {
        name: "4K Monitor",
        price: 89999,
        category: "Displays",
        description: "Crystal clear display",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80"
      },
      {
        name: "Wireless Earbuds",
        price: 8999,
        category: "Audio",
        description: "True wireless experience",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80"
      }
    ]);
    res.json({ ok: true, message: "Seeded successfully!" });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// GET /api/products?search=&category=
router.get("/", async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    const q = {};
    if (search) q.name = { $regex: search, $options: "i" };
    if (category) q.category = { $regex: "^" + category + "$", $options: "i" };
    const items = await Product.find(q).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET all unique categories
router.get("/categories", async (req, res) => {
  try {
    const cats = await Product.distinct("category");
    res.json(cats);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST — create product
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PUT — update product
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE — delete product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;