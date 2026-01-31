const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// CREATE an order
router.post('/', orderController.placeOrder);

// GET all orders (This is the missing piece!)
router.get('/', orderController.getAllOrders);

module.exports = router;