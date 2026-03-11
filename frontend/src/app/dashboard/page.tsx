'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import api from '@/lib/api';
import { 
  Calendar, Car, Clock, CheckCircle2, XCircle, 
  MapPin, User, Loader2, ChevronRight, History
} from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

export default function UserDashboard() {
  const { user } = useProtectedRoute();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/my-bookings');
        setBookings(data.data);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchBookings();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      case 'Completed': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleCancel = async (id: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      // Refresh bookings
      const { data } = await api.get('/bookings/my-bookings');
      setBookings(data.data);
    } catch (err) {
      alert('Failed to cancel booking');
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="bg-blue-600 h-20 w-20 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-blue-600/20">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">Hello, {user?.name}!</h1>
            <p className="text-gray-500 font-medium mt-1">Manage your bookings and profile settings</p>
          </div>
        </div>
        
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
          <div className="px-6 py-3 border-r border-gray-100 text-center">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Trips</p>
            <p className="text-2xl font-black text-gray-900">{bookings.length}</p>
          </div>
          <div className="px-6 py-3 text-center">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Active</p>
            <p className="text-2xl font-black text-blue-600">
              {bookings.filter((b: any) => b.bookingStatus === 'Confirmed').length}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-6 py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold transition-all">
            <History className="h-5 w-5" />
            My Bookings
          </Link>
          <div className="flex items-center gap-3 px-6 py-4 text-gray-500 hover:bg-gray-50 rounded-2xl font-bold transition-all cursor-pointer">
            <User className="h-5 w-5" />
            Profile Settings
          </div>
        </div>

        {/* Bookings List */}
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            Recent Bookings
            <span className="h-1 bg-gray-100 flex-1"></span>
          </h2>

          <div className="space-y-6">
            {bookings.length > 0 ? bookings.map((booking: any) => (
              <div key={booking._id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-48 h-32 rounded-2xl overflow-hidden bg-gray-50">
                    <img 
                      src={booking.car.images?.[0] || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400'} 
                      alt={booking.car.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{booking.car.name}</h3>
                        <p className="text-blue-600 font-bold text-sm tracking-wider uppercase">{booking.car.brand}</p>
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${getStatusColor(booking.bookingStatus)}`}>
                        {booking.bookingStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">Pickup</p>
                          <p className="font-bold">{format(new Date(booking.pickupDate), 'MMM dd, yyyy')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">Drop</p>
                          <p className="font-bold">{format(new Date(booking.dropDate), 'MMM dd, yyyy')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <div className="text-right w-full">
                          <p className="text-[10px] font-bold text-gray-400 uppercase">Total Paid</p>
                          <p className="text-xl font-black text-gray-900">${booking.totalPrice}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {booking.bookingStatus === 'Confirmed' && (
                  <div className="mt-6 pt-6 border-t border-gray-50 flex justify-end gap-4">
                    <button 
                      onClick={() => handleCancel(booking._id)}
                      className="px-6 py-2.5 rounded-xl border-2 border-red-50 text-red-600 font-bold hover:bg-red-50 transition-all text-sm"
                    >
                      Cancel Booking
                    </button>
                    <Link 
                      href={`/cars/${booking.car._id}`}
                      className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all text-sm"
                    >
                      View Car
                    </Link>
                  </div>
                )}
              </div>
            )) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl py-20 text-center">
                <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h3>
                <p className="text-gray-500 mb-8">Ready to start your first journey with DriveSafe?</p>
                <Link href="/cars" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                  Explore Fleet
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
