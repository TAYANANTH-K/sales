const express = require("express");
const router = express.Router();
const multer = require("multer");
const Product = require("../models/Products");
const path = require("path");


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


router.post("/add", upload.array("images", 5), async (req, res) => {
  try {
    const { name, username, price, details, type } = req.body;
    const imagePaths = req.files.map(
      (file) => `http://localhost:5000/uploads/${file.filename}`
    );

    const newProduct = new Product({
      name,
      username,
      price,
      details,
      type,
      images: imagePaths,
    });

    await newProduct.save();
    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (err) {
    console.error("Error adding product:", err);
    res.status(500).json({ message: "Failed to add product" });
  }
});


router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

module.exports = router;
