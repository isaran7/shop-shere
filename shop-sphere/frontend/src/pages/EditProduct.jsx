// pages/EditProduct.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import Loading from '../components/Loading';

const categories = ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books'];

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setForm({
          title: data.data.title,
          description: data.data.description,
          category: data.data.category,
          price: data.data.price,
          stock: data.data.stock,
        });
        setPreview(data.data.image);
      } catch (err) {
        toast.error('Failed to load product');
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id]);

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

      await api.put(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Product updated successfully');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <Loading full />;
  if (!form) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <input name="title" required value={form.title} onChange={handleChange} className="input-field" />
        <textarea name="description" required rows={4} value={form.description} onChange={handleChange} className="input-field" />

        <select name="category" value={form.category} onChange={handleChange} className="input-field">
          {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <div className="grid grid-cols-2 gap-4">
          <input type="number" step="0.01" name="price" required value={form.price} onChange={handleChange} className="input-field" />
          <input type="number" name="stock" required value={form.stock} onChange={handleChange} className="input-field" />
        </div>

        <div>
          <label className="text-sm font-medium block mb-2">Product Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
          {preview && <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-xl mt-3" />}
        </div>

        <button type="submit" disabled={loading} className="btn-gradient w-full disabled:opacity-50">
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
