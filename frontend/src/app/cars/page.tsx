'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import CarCard from '@/components/cars/CarCard';
import { Filter, SlidersHorizontal, Search, Loader2 } from 'lucide-react';

export default function CarListingPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    brand: '',
    type: '',
    fuelType: '',
    minPrice: '',
    maxPrice: ''
  });

  const fetchCars = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(
        Object.entries(filters).filter(([_, v]) => v !== '')
      ).toString();
      
      const { data } = await api.get(`/cars?${queryParams}`);
      setCars(data.data);
    } catch (err) {
      console.error('Error fetching cars:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Explore Fleet</h1>
          <p className="text-gray-500">Pick from our premium collection of {cars.length} cars</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <select 
            className="bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 font-medium text-gray-700"
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="SUV">SUV</option>
            <option value="Sedan">Sedan</option>
            <option value="Hatchback">Hatchback</option>
            <option value="Luxury">Luxury</option>
          </select>

          <select 
            className="bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 font-medium text-gray-700"
            onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
          >
            <option value="">All Fuels</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </select>

          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 gap-2">
            <span className="text-gray-400 font-bold">$</span>
            <input 
              type="number" 
              placeholder="Min" 
              className="w-16 outline-none font-medium"
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            />
            <span className="text-gray-300">-</span>
            <input 
              type="number" 
              placeholder="Max" 
              className="w-16 outline-none font-medium"
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="h-96 flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
          <p className="text-gray-500 font-medium animate-pulse">Finding the best cars for you...</p>
        </div>
      ) : (
        <>
          {cars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.map((car: any) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No cars found</h2>
              <p className="text-gray-500 mb-8">Try adjusting your filters to find more results.</p>
              <button 
                onClick={() => setFilters({ brand: '', type: '', fuelType: '', minPrice: '', maxPrice: '' })}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
