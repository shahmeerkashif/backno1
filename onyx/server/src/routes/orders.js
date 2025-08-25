const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { validateOrder, createOrder, listOrders, updateOrderStatus } = require('../controllers/orderController');

router.post('/', validateOrder, createOrder);
router.get('/', requireAdmin, listOrders);
router.put('/:id/status', requireAdmin, updateOrderStatus);

module.exports = router;

