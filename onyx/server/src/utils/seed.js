require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const AdminUser = require('../models/AdminUser');
const DeliveryCharge = require('../models/DeliveryCharge');
const Product = require('../models/Product');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  // Admin user
  const email = 'admin@onyx.local';
  const passwordHash = await bcrypt.hash('password123', 10);
  await AdminUser.findOneAndUpdate(
    { email },
    { email, passwordHash },
    { upsert: true, new: true }
  );

  // Delivery charges
  const cities = [
    { city: 'Karachi', price: 200 },
    { city: 'Lahore', price: 250 },
    { city: 'Islamabad', price: 300 },
  ];
  for (const c of cities) {
    await DeliveryCharge.findOneAndUpdate({ city: c.city }, c, { upsert: true });
  }

  // Sample products
  const samples = [
    { name: 'Onyx Ring Classic', category: 'Rings', price: 1200, stock: 10, isNewArrival: true },
    { name: 'Onyx Necklace Premium', category: 'Necklaces', price: 2400, stock: 5, isOnSale: true, salePrice: 1999 },
    { name: 'Onyx Bracelet Minimal', category: 'Bracelets', price: 1500, stock: 0 },
    { name: 'Onyx Earrings Elegant', category: 'Earrings', price: 1100, stock: 8 },
  ];
  for (const p of samples) {
    await Product.findOneAndUpdate({ name: p.name }, p, { upsert: true });
  }

  console.log('Seed complete');
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

