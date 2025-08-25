const { body, validationResult } = require('express-validator');
const GalleryImage = require('../models/GalleryImage');

const validateImage = [
  body('section').isIn(['factory', 'machinery', 'showroom', 'products']),
];

async function addImage(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const file = req.file;
  if (!file) return res.status(400).json({ message: 'Image required' });
  const { section, caption = '' } = req.body;
  const img = await GalleryImage.create({ section, caption, url: `/uploads/${file.filename}` });
  res.status(201).json(img);
}

async function listImages(req, res) {
  const { section } = req.query;
  const filter = section ? { section } : {};
  const images = await GalleryImage.find(filter).sort({ createdAt: -1 });
  res.json(images);
}

async function deleteImage(req, res) {
  const deleted = await GalleryImage.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
}

module.exports = { validateImage, addImage, listImages, deleteImage };

