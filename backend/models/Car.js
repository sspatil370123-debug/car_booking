const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a car name'],
    trim: true
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand']
  },
  type: {
    type: String,
    required: [true, 'Please add a car type'],
    enum: ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Convertible']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Please add price per day']
  },
  fuelType: {
    type: String,
    required: [true, 'Please add fuel type'],
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  },
  seats: {
    type: Number,
    required: [true, 'Please add number of seats']
  },
  images: {
    type: [String],
    default: []
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  availability: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    name: String,
    rating: Number,
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Car', carSchema);
