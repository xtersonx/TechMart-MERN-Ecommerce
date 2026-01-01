const express = require('express');
const {
  createOrder,
  getMyOrders,
  getOrders
} = require('../controllers/orderController');

const { protect } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

// User
router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);

// Admin
router.get('/', protect, isAdmin, getOrders);

module.exports = router;
