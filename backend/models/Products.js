const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: String, required: true },
  details: { type: String, required: true },
  images: [String], 
});

module.exports = mongoose.model("Product", productSchema);
