'use client';

import Link from 'next/link';
import { Search, Calendar, MapPin, ArrowRight, Shield, Clock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Car" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Premium Cars. <span className="text-blue-500">Simple Booking.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Rent the best cars at unbeatable prices. From luxury sedans to rugged SUVs, we have it all.
          </p>
          
          {/* Search Box */}
          <div className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto">
            <div className="flex-1 w-full bg-gray-50 p-3 rounded-xl flex items-center gap-3">
              <MapPin className="text-blue-600 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Pickup Location" 
                className="bg-transparent w-full outline-none text-gray-900 font-medium"
              />
            </div>
            <div className="flex-1 w-full bg-gray-50 p-3 rounded-xl flex items-center gap-3">
              <Calendar className="text-blue-600 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Pickup Date" 
                className="bg-transparent w-full outline-none text-gray-900 font-medium"
              />
            </div>
            <Link 
              href="/cars" 
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
            >
              <Search className="h-5 w-5" />
              Search Cars
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">Why Choose DriveSafe?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-white transition-all group shadow-sm hover:shadow-xl">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield className="text-blue-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Secure Payments</h3>
              <p className="text-gray-600 leading-relaxed">Multiple payment options with industry-standard encryption for your peace of mind.</p>
            </div>
            <div className="p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-white transition-all group shadow-sm hover:shadow-xl">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock className="text-blue-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">24/7 Support</h3>
              <p className="text-gray-600 leading-relaxed">Dedicated concierge team available around the clock to assist with your journey.</p>
            </div>
            <div className="p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-white transition-all group shadow-sm hover:shadow-xl">
              <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap className="text-blue-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Instant Booking</h3>
              <p className="text-gray-600 leading-relaxed">Book your car in less than 2 minutes with our streamlined checkout process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars CTA */}
      <section className="py-12 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div>
            <h2 className="text-3xl font-bold mb-2">Ready to hit the road?</h2>
            <p className="text-blue-100 text-lg">Browse our collection of 500+ premium vehicles.</p>
          </div>
          <Link 
            href="/cars" 
            className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
          >
            Explore Fleet
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
