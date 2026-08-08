// pages/Checkout.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || '',
    paymentMethod: 'COD',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        products: cartItems.map((item) => ({ product: item._id, quantity: item.quantity })),
        shippingAddress: {
          street: form.street,
          city: form.city,
          state: form.state,
          zipCode: form.zipCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
      };

      await api.post('/orders', payload);
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 card p-6 space-y-4">
          <h3 className="font-semibold text-lg">Shipping Address</h3>
          <input
            name="street" placeholder="Street Address" required
            value={form.street} onChange={handleChange} className="input-field"
          />
          <div className="grid grid-cols-2 gap-4">
            <input name="city" placeholder="City" required value={form.city} onChange={handleChange} className="input-field" />
            <input name="state" placeholder="State" required value={form.state} onChange={handleChange} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input name="zipCode" placeholder="Zip Code" required value={form.zipCode} onChange={handleChange} className="input-field" />
            <input name="country" placeholder="Country" required value={form.country} onChange={handleChange} className="input-field" />
          </div>

          <h3 className="font-semibold text-lg pt-4">Payment Method</h3>
          <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange} className="input-field">
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Credit / Debit Card</option>
            <option value="PayPal">PayPal</option>
            <option value="UPI">UPI</option>
          </select>

          <button type="submit" disabled={loading} className="btn-gradient w-full mt-4 disabled:opacity-50">
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>

        <div className="card p-6 h-fit">
          <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between text-sm mb-2">
              <span className="line-clamp-1">{item.title} x{item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-gray-200 dark:border-gray-700 my-3" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
