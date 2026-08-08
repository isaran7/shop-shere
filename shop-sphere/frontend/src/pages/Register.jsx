// pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card w-full max-w-md p-8"
      >
        <h1 className="text-2xl font-bold mb-1">Create Account</h1>
        <p className="text-gray-500 mb-6 text-sm">Join ShopSphere and start shopping</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text" placeholder="Full name" required
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field"
          />
          <input
            type="email" placeholder="Email address" required
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input-field"
          />
          <input
            type="password" placeholder="Password (min 6 characters)" required minLength={6}
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="input-field"
          />
          <input
            type="password" placeholder="Confirm password" required
            value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            className="input-field"
          />
          <button type="submit" disabled={loading} className="btn-gradient w-full disabled:opacity-50">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-semibold">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
