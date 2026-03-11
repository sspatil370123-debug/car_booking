'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';
import { 
  Calendar, CheckCircle2, ChevronRight, Fuel, Gauge, 
  MapPin, ShieldCheck, Star, Users, Loader2, Info
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

export default function CarDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [dates, setDates] = useState({
    pickup: '',
    drop: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await api.get(`/cars/${id}`);
        setCar(data.data);
      } catch (err) {
        console.error('Error fetching car:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const calculateTotal = () => {
    if (!dates.pickup || !dates.drop) return 0;
    const days = differenceInDays(new Date(dates.drop), new Date(dates.pickup));
    return days > 0 ? days * car.pricePerDay : 0;
  };

  const handleBooking = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (!dates.pickup || !dates.drop) {
      setError('Please select both pickup and drop dates');
      return;
    }

    const total = calculateTotal();
    if (total <= 0) {
      setError('Drop date must be after pickup date');
      return;
    }

    setBookingLoading(true);
    setError('');

    try {
      const { data } = await api.post('/bookings', {
        carId: id,
        pickupDate: dates.pickup,
        dropDate: dates.drop,
        totalPrice: total
      });
      router.push(`/checkout/${data.data._id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
    </div>
  );

  if (!car) return <div className="text-center py-20 text-2xl font-bold">Car not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Image & Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <img 
              src={car.images?.[0] || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200'} 
              alt={car.name}
              className="w-full h-[500px] object-cover"
            />
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{car.name}</h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-sm">{car.brand}</span>
                  <span className="h-1 w-1 bg-gray-300 rounded-full"></span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-gray-900">{car.rating || '4.8'}</span>
                    <span>(120 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-blue-600">${car.pricePerDay}</p>
                <p className="text-gray-400 font-medium">per day</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-gray-50">
              <div className="flex items-center gap-3">
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase">Seats</p>
                  <p className="text-lg font-bold text-gray-900">{car.seats} Person</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <Fuel className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase">Fuel</p>
                  <p className="text-lg font-bold text-gray-900">{car.fuelType}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <Gauge className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase">Transmission</p>
                  <p className="text-lg font-bold text-gray-900">Automatic</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <ShieldCheck className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase">Insurance</p>
                  <p className="text-lg font-bold text-gray-900">Full Cover</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Description</h3>
              <p className="text-gray-600 leading-relaxed text-lg italic">
                {car.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Widget */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 sticky top-24">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <Calendar className="h-6 w-6 text-blue-600" />
              Book This Car
            </h3>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center gap-2 border border-red-100">
                <Info className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Pickup Date</label>
                <input 
                  type="date" 
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-xl px-4 py-3 outline-none transition-all font-medium"
                  onChange={(e) => setDates({ ...dates, pickup: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Drop Date</label>
                <input 
                  type="date" 
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-xl px-4 py-3 outline-none transition-all font-medium"
                  onChange={(e) => setDates({ ...dates, drop: e.target.value })}
                />
              </div>

              <div className="pt-6 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-center text-gray-600 font-medium text-lg">
                  <span>Rental Price</span>
                  <span>${car.pricePerDay} x {calculateTotal() / car.pricePerDay || 0} days</span>
                </div>
                <div className="flex justify-between items-center text-gray-900 text-2xl font-black">
                  <span>Total Amount</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>

              <button 
                onClick={handleBooking}
                disabled={bookingLoading}
                className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-3"
              >
                {bookingLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                  <>
                    Reserve Now
                    <ChevronRight className="h-5 w-5" />
                  </>
                )}
              </button>

              <p className="text-center text-gray-400 text-sm font-medium">
                No advanced payment required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
