const express = require('express');
const { createPaymentIntent, confirmPayment } = require('../controllers/payments');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/create-intent', createPaymentIntent);
router.post('/confirm', confirmPayment);

module.exports = router;
