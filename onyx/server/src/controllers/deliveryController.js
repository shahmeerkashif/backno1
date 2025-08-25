const { body, validationResult } = require('express-validator');
const DeliveryCharge = require('../models/DeliveryCharge');

const validateEntry = [
  body('city').notEmpty(),
  body('price').isFloat({ gt: 0 }),
];

async function createEntry(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const entry = await DeliveryCharge.create(req.body);
  res.status(201).json(entry);
}

async function listEntries(req, res) {
  const items = await DeliveryCharge.find().sort({ city: 1 });
  res.json(items);
}

async function updateEntry(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const updated = await DeliveryCharge.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

async function deleteEntry(req, res) {
  const deleted = await DeliveryCharge.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
}

module.exports = { validateEntry, createEntry, listEntries, updateEntry, deleteEntry };

