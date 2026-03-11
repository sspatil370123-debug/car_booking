const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '../.env') });
const Car = require(path.join(__dirname, '../models/Car'));

const cars = [
  {
    name: 'BMW M4 Competition',
    brand: 'BMW',
    type: 'Luxury',
    pricePerDay: 450,
    fuelType: 'Petrol',
    seats: 4,
    images: ['https://images.unsplash.com/photo-1617814076367-b759c7d6273c?auto=format&fit=crop&q=80&w=800'],
    description: 'Experience the ultimate driving machine. The BMW M4 Competition offers exhilarating performance and luxury.',
    availability: true
  },
  {
    name: 'Tesla Model S Plaid',
    brand: 'Tesla',
    type: 'Sedan',
    pricePerDay: 350,
    fuelType: 'Electric',
    seats: 5,
    images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800'],
    description: 'The quickest accelerating car in production today. Experience the future of electric performance.',
    availability: true
  },
  {
    name: 'Range Rover Sport',
    brand: 'Land Rover',
    type: 'SUV',
    pricePerDay: 300,
    fuelType: 'Diesel',
    seats: 7,
    images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'],
    description: 'Versatile and capable. The Range Rover Sport is perfect for any terrain with maximum comfort.',
    availability: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Car.deleteMany({});
    console.log('Cleared existing cars.');

    await Car.insertMany(cars);
    console.log('Added sample cars.');

    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
