const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  alt: { type: String, default: '' },
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, enum: ['Rings', 'Necklaces', 'Bracelets', 'Earrings'], required: true },
    price: { type: Number, required: true },
    salePrice: { type: Number },
    isOnSale: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    stock: { type: Number, default: 0 },
    images: { type: [imageSchema], default: [] },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', category: 1 });

module.exports = mongoose.model('Product', productSchema);

