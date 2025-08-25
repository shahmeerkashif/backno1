const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const { validateEntry, createEntry, listEntries, updateEntry, deleteEntry } = require('../controllers/deliveryController');

router.get('/', listEntries);
router.post('/', requireAdmin, validateEntry, createEntry);
router.put('/:id', requireAdmin, validateEntry, updateEntry);
router.delete('/:id', requireAdmin, deleteEntry);

module.exports = router;

