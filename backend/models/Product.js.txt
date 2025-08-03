const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  rating: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  reviews: [String]
});

module.exports = mongoose.model('Product', productSchema);
