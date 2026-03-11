const express = require('express');
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBooking,
  cancelBooking
} = require('../controllers/bookings');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All booking routes are protected

router
  .route('/')
  .post(createBooking)
  .get(authorize('admin'), getAllBookings);

router.get('/my-bookings', getMyBookings);

router.route('/:id').put(authorize('admin'), updateBooking);
router.put('/:id/cancel', cancelBooking);

module.exports = router;
