const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      enum: ['factory', 'machinery', 'showroom', 'products'],
      required: true,
    },
    url: { type: String, required: true },
    caption: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryImage', galleryImageSchema);

