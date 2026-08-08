// pages/Profile.jsx
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        address: {
          street: form.street,
          city: form.city,
          state: form.state,
          zipCode: form.zipCode,
          country: form.country,
        },
      };
      if (form.password) payload.password = form.password;

      const { data } = await api.put('/users/profile', payload);
      updateUser(data.data);
      toast.success('Profile updated successfully');
      setForm({ ...form, password: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input type="email" value={user?.email} disabled className="input-field mt-1 opacity-60" />
        </div>
        <div>
          <label className="text-sm font-medium">Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="input-field mt-1" />
        </div>

        <h3 className="font-semibold pt-2">Address</h3>
        <input name="street" placeholder="Street" value={form.street} onChange={handleChange} className="input-field" />
        <div className="grid grid-cols-2 gap-4">
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="input-field" />
          <input name="state" placeholder="State" value={form.state} onChange={handleChange} className="input-field" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input name="zipCode" placeholder="Zip Code" value={form.zipCode} onChange={handleChange} className="input-field" />
          <input name="country" placeholder="Country" value={form.country} onChange={handleChange} className="input-field" />
        </div>

        <h3 className="font-semibold pt-2">Change Password</h3>
        <input
          type="password" name="password" placeholder="New password (leave blank to keep current)"
          value={form.password} onChange={handleChange} className="input-field"
        />

        <button type="submit" disabled={loading} className="btn-gradient w-full disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
