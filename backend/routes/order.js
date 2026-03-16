
const express = require('express');
const router = express.Router();

const { createOrder } = require('../controllers/ordercontroller');

// order route
router.route('/order').post(createOrder);

module.exports = router;
