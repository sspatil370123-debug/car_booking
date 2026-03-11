'use client';

import { useState, useEffect } from 'react';
import { useProtectedRoute } from '@/hooks/useProtectedRoute';
import api from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';
import { 
  Car, Package, DollarSign, Fuel, Users, 
  Type, Info, CheckCircle2, Loader2, ArrowLeft, Image as ImageIcon,
  Save, Edit
} from 'lucide-react';
import Link from 'next/link';

export default function EditCarPage() {
  const { user, loading: authLoading } = useProtectedRoute(true);
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    type: '',
    pricePerDay: '',
    fuelType: '',
    seats: '',
    description: '',
    images: [''],
    availability: true
  });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await api.get(`/cars/${id}`);
        const car = data.data;
        setFormData({
          name: car.name,
          brand: car.brand,
          type: car.type,
          pricePerDay: car.pricePerDay.toString(),
          fuelType: car.fuelType,
          seats: car.seats.toString(),
          description: car.description,
          images: car.images,
          availability: car.availability
        });
      } catch (err) {
        setError('Failed to fetch car data');
      } finally {
        setFetchLoading(false);
      }
    };
    if (id) fetchCar();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.put(`/cars/${id}`, {
        ...formData,
        pricePerDay: Number(formData.pricePerDay),
        seats: Number(formData.seats)
      });
      router.push('/admin');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update car');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, images: [value] });
    } else if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  if (authLoading || fetchLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/admin" className="flex items-center gap-2 text-gray-500 font-bold hover:text-blue-600 transition-colors mb-8 group">
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border border-gray-100">
        <div className="flex items-center gap-6 mb-10">
          <div className="bg-blue-600 h-16 w-16 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20">
            <Edit className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-gray-900">Edit Vehicle</h1>
            <p className="text-gray-500 font-medium">Updating details for {formData.name}</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-8 flex items-center gap-2 border border-red-100">
            <Info className="h-5 w-5" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Car Model Name</label>
              <div className="relative">
                <Car className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input 
                  name="name"
                  required
                  value={formData.name}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Brand</label>
              <div className="relative">
                <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input 
                  name="brand"
                  required
                  value={formData.brand}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Daily Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input 
                  name="pricePerDay"
                  type="number"
                  required
                  value={formData.pricePerDay}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Car Type</label>
              <div className="relative">
                <Type className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select 
                  name="type"
                  value={formData.type}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-bold appearance-none"
                  onChange={handleChange}
                >
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Description</label>
            <textarea 
              name="description"
              required
              rows={4}
              value={formData.description}
              className="w-full p-6 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-[32px] outline-none transition-all font-bold resize-none"
              onChange={handleChange}
            />
          </div>

          <div className="flex items-center gap-2 pl-2">
            <input 
              type="checkbox"
              name="availability"
              checked={formData.availability}
              onChange={handleChange}
              className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
            />
            <label className="text-sm font-bold text-gray-700">Currently Available for Booking</label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-black py-5 rounded-[32px] hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 text-lg"
          >
            {loading ? <Loader2 className="animate-spin" /> : (
              <>
                <Save className="h-6 w-6" />
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
