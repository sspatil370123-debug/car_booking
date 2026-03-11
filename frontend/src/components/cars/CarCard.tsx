import { User, Calendar, MapPin, Star, Fuel, Users, Gauge } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface CarProps {
  car: {
    _id: string;
    name: string;
    brand: string;
    type: string;
    pricePerDay: number;
    fuelType: string;
    seats: number;
    images: string[];
    rating: number;
  };
}

export default function CarCard({ car }: CarProps) {
  const defaultImage = "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={car.images?.[0] || defaultImage} 
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-gray-900">{car.rating || '4.8'}</span>
        </div>
        <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
          {car.type}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{car.brand}</p>
            <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-blue-600">${car.pricePerDay}</p>
            <p className="text-gray-400 text-xs font-medium">per day</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-50 mb-6">
          <div className="flex flex-col items-center gap-1">
            <Users className="h-4 w-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-600">{car.seats} Seats</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Fuel className="h-4 w-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-600">{car.fuelType}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Gauge className="h-4 w-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-600">Auto</span>
          </div>
        </div>

        <Link 
          href={`/cars/${car._id}`}
          className="block w-full text-center bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg active:scale-[0.98]"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
