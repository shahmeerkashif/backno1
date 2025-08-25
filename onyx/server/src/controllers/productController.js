const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');

const validateProduct = [
  body('name').notEmpty(),
  body('category').isIn(['Rings', 'Necklaces', 'Bracelets', 'Earrings']),
  body('price').isFloat({ gt: 0 }),
  body('stock').optional().isInt({ min: 0 }),
];

async function createProduct(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const images = (req.files || []).map((f) => ({ url: `/uploads/${f.filename}`, alt: f.originalname }));
  const data = { ...req.body, images, isOnSale: !!req.body.isOnSale, isNewArrival: !!req.body.isNewArrival };
  const product = await Product.create(data);
  res.status(201).json(product);
}

async function listProducts(req, res) {
  const { page = 1, limit = 12, category, minPrice, maxPrice, stockStatus, onSale, newArrival, q, sort } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (onSale) filter.isOnSale = onSale === 'true';
  if (newArrival) filter.isNewArrival = newArrival === 'true';
  if (stockStatus === 'in') filter.stock = { $gt: 0 };
  if (stockStatus === 'out') filter.stock = 0;
  if (minPrice || maxPrice) filter.price = {
    ...(minPrice ? { $gte: Number(minPrice) } : {}),
    ...(maxPrice ? { $lte: Number(maxPrice) } : {}),
  };
  if (q) filter.$text = { $search: q };
  const sortMap = { newest: { createdAt: -1 }, priceAsc: { price: 1 }, priceDesc: { price: -1 } };
  const sortObj = sortMap[sort] || { createdAt: -1 };
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
}

async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
}

async function updateProduct(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const images = (req.files || []).map((f) => ({ url: `/uploads/${f.filename}`, alt: f.originalname }));
  const data = { ...req.body };
  if (images.length) data.$push = { images: { $each: images } };
  ['isOnSale', 'isNewArrival'].forEach((flag) => {
    if (flag in data) data[flag] = data[flag] === 'true' || data[flag] === true;
  });
  const updated = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

async function deleteProduct(req, res) {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
}

module.exports = { validateProduct, createProduct, listProducts, getProduct, updateProduct, deleteProduct };

