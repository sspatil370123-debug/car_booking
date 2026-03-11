'use client';

import { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Loader2, ShieldCheck, Lock } from 'lucide-react';
import api from '@/lib/api';

export default function CheckoutForm({ bookingId, amount, onSuccess }: any) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (error) {
      setMessage(error.message || 'An unexpected error occurred.');
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      try {
        await api.post('/payments/confirm', {
          bookingId,
          paymentId: paymentIntent.id
        });
        onSuccess();
      } catch (err) {
        setMessage('Payment succeeded but failed to update status. Please contact support.');
      }
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Amount to Pay</span>
          <span className="text-3xl font-black text-gray-900">${amount}</span>
        </div>
        <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
          <ShieldCheck className="h-4 w-4" />
          Secure Encrypted Payment
        </div>
      </div>

      <PaymentElement className="stripe-element" />

      <button
        disabled={loading || !stripe || !elements}
        className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" /> : (
          <>
            <Lock className="h-5 w-5" />
            Pay Securely
          </>
        )}
      </button>

      {message && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100">
          {message}
        </div>
      )}
    </form>
  );
}
