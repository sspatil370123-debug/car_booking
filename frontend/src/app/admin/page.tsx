'use client';

import { useState, useEffect } from 'react';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import api from '@/lib/api';
import { 
  Users, Car, Calendar, DollarSign, TrendingUp, 
  Plus, Edit, Trash2, CheckCircle2, XCircle, Loader2,
  Package, LayoutDashboard, Settings
} from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useProtectedRoute(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCars: 0,
    totalBookings: 0,
    totalRevenue: 0
  });
  const [cars, setCars] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [carsRes, bookingsRes, usersRes] = await Promise.all([
          api.get('/cars'),
          api.get('/bookings'),
          api.get('/auth/users')
        ]);

        const allCars = carsRes.data?.data || [];
        const allBookings = bookingsRes.data?.data || [];

        setCars(allCars);
        setBookings(allBookings);

        const revenue = allBookings
          .filter((b: any) => b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Completed')
          .reduce((acc: number, b: any) => acc + (b.totalPrice || 0), 0);

        setStats({
          totalUsers: usersRes.data?.count || 0,
          totalCars: allCars.length,
          totalBookings: allBookings.length,
          totalRevenue: revenue
        });
      } catch (err) {
        console.error('Error fetching admin data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'admin') fetchData();
  }, [user]);

  const handleDeleteCar = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    try {
      await api.delete(`/cars/${id}`);
      setCars(cars.filter((c: any) => c._id !== id));
    } catch (err) {
      alert('Failed to delete car');
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      await api.put(`/bookings/${id}`, { bookingStatus: status });
      setBookings(bookings.map((b: any) => b._id === id ? { ...b, bookingStatus: status } : b));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (authLoading || loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900">Admin Control</h1>
            <p className="text-gray-500 font-medium">Manage fleet, reservations and growth</p>
          </div>
          <Link 
            href="/admin/cars/add"
            className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-black flex items-center gap-2 shadow-xl shadow-blue-600/20 hover:scale-[1.02] transition-all"
          >
            <Plus className="h-5 w-5" />
            Add New Car
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total revenue', value: `$${stats.totalRevenue}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
            { label: 'Total Bookings', value: stats.totalBookings, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100' },
            { label: 'Fleet Size', value: stats.totalCars, icon: Car, color: 'text-purple-600', bg: 'bg-purple-100' },
            { label: 'Active Users', value: stats.totalUsers || bookings.length + 5, icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className={`${stat.bg} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-gray-900 mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Nav */}
          <div className="lg:w-64 space-y-2">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'bookings', label: 'Bookings', icon: Calendar },
              { id: 'cars', label: 'Manage Fleet', icon: Package },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${
                  activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-gray-500 hover:bg-white hover:shadow-sm'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[600px]">
            {activeTab === 'overview' && (
              <div className="p-8">
                <h2 className="text-2xl font-black mb-8">Recent Activity</h2>
                <div className="space-y-6">
                  {bookings.slice(0, 5).map((booking: any) => (
                    <div key={booking._id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
                          <Car className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{booking.user?.name || 'Customer'}</p>
                          <p className="text-xs text-gray-500 font-medium">Booked {booking.car?.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                          <p className="font-black text-gray-900">${booking.totalPrice}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">
                            {booking.createdAt ? format(new Date(booking.createdAt), 'MMM dd') : 'N/A'}
                          </p>
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="p-8">
                <h2 className="text-2xl font-black mb-8">Reservation Management</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left border-b border-gray-100">
                        <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Customer</th>
                        <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Car</th>
                        <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Period</th>
                        <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Status</th>
                        <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {bookings.map((booking: any) => (
                        <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 font-bold text-gray-900">{booking.user?.name}</td>
                          <td className="py-4 text-gray-600 font-medium">{booking.car?.name}</td>
                          <td className="py-4 text-xs font-bold text-gray-500">
                            {booking.pickupDate && booking.dropDate ? (
                              `${format(new Date(booking.pickupDate), 'MMM dd')} - ${format(new Date(booking.dropDate), 'MMM dd')}`
                            ) : 'N/A'}
                          </td>
                          <td className="py-4">
                            <select 
                              value={booking.bookingStatus}
                              onChange={(e) => updateBookingStatus(booking._id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest outline-none border-none cursor-pointer ${
                                booking.bookingStatus === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Cancelled">Cancelled</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td className="py-4 text-right font-black text-blue-600">${booking.totalPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'cars' && (
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black">Fleet Management</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cars.map((car: any) => (
                    <div key={car._id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-gray-50/50">
                      <div className="flex items-center gap-4">
                        <img 
                          src={car.images?.[0] || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=100'} 
                          className="h-16 w-24 object-cover rounded-xl"
                        />
                        <div>
                          <p className="font-bold text-gray-900">{car.name}</p>
                          <p className="text-xs text-blue-600 font-black uppercase tracking-wider">{car.brand}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link 
                          href={`/admin/cars/edit/${car._id}`}
                          className="p-2.5 bg-white rounded-xl shadow-sm hover:text-blue-600 hover:shadow-md transition-all"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button 
                          onClick={() => handleDeleteCar(car._id)}
                          className="p-2.5 bg-white rounded-xl shadow-sm hover:text-red-600 hover:shadow-md transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
