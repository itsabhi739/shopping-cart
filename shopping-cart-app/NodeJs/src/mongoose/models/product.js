const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: String,
  price: Number,
  quantity: {type: Number,default: 0},
  inCart: {
    type: Boolean,
    default: false
  },
  cartQty: {
    type: Number,
    default: 0
  }
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;