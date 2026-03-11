'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Car, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">DriveSafe</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/cars" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Browse Cars</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium">My Bookings</Link>
                {user.role === 'admin' && (
                  <Link href="/admin" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium underline">Admin Panel</Link>
                )}
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full uppercase tracking-wider">{user.name}</span>
                  <button 
                    onClick={logout}
                    className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium">Login</Link>
                <Link 
                  href="/signup" 
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-400">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-b dark:border-gray-800 px-4 pb-4 space-y-2">
          <Link href="/cars" className="block py-2 text-gray-600 dark:text-gray-400">Browse Cars</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="block py-2 text-gray-600 dark:text-gray-400">My Bookings</Link>
              <button onClick={logout} className="block py-2 text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="block py-2 text-gray-600 dark:text-gray-400">Login</Link>
              <Link href="/signup" className="block py-2 text-blue-600">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
