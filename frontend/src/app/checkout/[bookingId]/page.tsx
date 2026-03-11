'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import api from '@/lib/api';
import CheckoutForm from '@/components/booking/CheckoutForm';
import { Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const stripePromise = loadStripe('pk_test_placeholder_replace_with_real_one');

export default function CheckoutPage() {
  const { bookingId } = useParams();
  const router = useRouter();
  const [clientSecret, setClientSecret] = useState('');
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchBookingAndIntent = async () => {
      try {
        // Here we'd normally fetch the booking details first
        // But for brevity, let's assume we have them or fetch them
        const { data: bookingRes } = await api.get('/bookings/my-bookings');
        const currentBooking = bookingRes.data.find((b: any) => b._id === bookingId);
        
        if (!currentBooking) {
          router.push('/dashboard');
          return;
        }

        setBooking(currentBooking);

        const { data } = await api.post('/payments/create-intent', {
          amount: currentBooking.totalPrice,
          bookingId
        });
        setClientSecret(data.clientSecret);
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) fetchBookingAndIntent();
  }, [bookingId]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
    </div>
  );

  if (isSuccess) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-gray-100 text-center max-w-lg w-full">
        <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-500 font-medium text-lg mb-10 leading-relaxed">
          Your booking is now confirmed. Get ready for your premium drive!
        </p>
        <Link 
          href="/dashboard"
          className="block w-full bg-gray-900 text-white font-black py-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto px-4 py-20">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 font-bold mb-8 hover:text-blue-600 transition-all"
      >
        <ArrowLeft className="h-5 w-5" />
        Back
      </button>

      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl border border-gray-100">
        <h1 className="text-4xl font-black text-gray-900 mb-2 text-center">Checkout</h1>
        <p className="text-gray-500 font-medium text-center mb-10">Complete your payment for {booking?.car?.name}</p>

        {clientSecret && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm 
              bookingId={bookingId} 
              amount={booking?.totalPrice} 
              onSuccess={() => setIsSuccess(true)} 
            />
          </Elements>
        )}
      </div>
    </div>
  );
}
