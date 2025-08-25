const mongoose = require('mongoose');

const deliveryChargeSchema = new mongoose.Schema(
  {
    city: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DeliveryCharge', deliveryChargeSchema);

