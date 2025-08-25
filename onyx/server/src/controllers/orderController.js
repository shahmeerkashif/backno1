const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Product = require('../models/Product');
const DeliveryCharge = require('../models/DeliveryCharge');

const validateOrder = [
  body('customer.name').notEmpty(),
  body('customer.address').notEmpty(),
  body('customer.phone').notEmpty(),
  body('customer.email').isEmail(),
  body('items').isArray({ min: 1 }),
  body('deliveryCity').notEmpty(),
];

async function createOrder(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { items, deliveryCity, customer } = req.body;
  const city = await DeliveryCharge.findOne({ city: deliveryCity });
  if (!city) return res.status(400).json({ message: 'Invalid delivery city' });

  // build order items with current prices
  const productIds = items.map((i) => i.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = Object.fromEntries(products.map((p) => [String(p._id), p]));
  const orderItems = items.map((i) => {
    const p = productMap[i.product];
    if (!p) throw new Error('Product not found');
    const effectivePrice = p.isOnSale && p.salePrice ? p.salePrice : p.price;
    return { product: p._id, name: p.name, price: effectivePrice, quantity: i.quantity };
  });
  const subtotal = orderItems.reduce((acc, it) => acc + it.price * it.quantity, 0);
  const total = subtotal + city.price;
  const order = await Order.create({ items: orderItems, total, deliveryCity, deliveryPrice: city.price, customer });
  res.status(201).json(order);
}

async function listOrders(req, res) {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
}

async function updateOrderStatus(req, res) {
  const { status } = req.body;
  const updated = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

module.exports = { validateOrder, createOrder, listOrders, updateOrderStatus };

