const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../utils/upload');
const {
  validateProduct,
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', requireAdmin, upload.array('images', 6), validateProduct, createProduct);
router.put('/:id', requireAdmin, upload.array('images', 6), validateProduct, updateProduct);
router.delete('/:id', requireAdmin, deleteProduct);

module.exports = router;

