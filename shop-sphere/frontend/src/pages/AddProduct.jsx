// pages/AddProduct.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

const categories = ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books'];

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', category: categories[0], price: '', stock: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (imageFile) formData.append('image', imageFile);

      await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Product added successfully');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <input name="title" placeholder="Product Title" required value={form.title} onChange={handleChange} className="input-field" />
        <textarea name="description" placeholder="Description" required rows={4} value={form.description} onChange={handleChange} className="input-field" />

        <select name="category" value={form.category} onChange={handleChange} className="input-field">
          {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <div className="grid grid-cols-2 gap-4">
          <input type="number" step="0.01" name="price" placeholder="Price" required value={form.price} onChange={handleChange} className="input-field" />
          <input type="number" name="stock" placeholder="Stock Quantity" required value={form.stock} onChange={handleChange} className="input-field" />
        </div>

        <div>
          <label className="text-sm font-medium block mb-2">Product Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
          {preview && <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-xl mt-3" />}
        </div>

        <button type="submit" disabled={loading} className="btn-gradient w-full disabled:opacity-50">
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
