const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../utils/upload');
const { validateImage, addImage, listImages, deleteImage } = require('../controllers/galleryController');

router.get('/', listImages);
router.post('/', requireAdmin, upload.single('image'), validateImage, addImage);
router.delete('/:id', requireAdmin, deleteImage);

module.exports = router;

