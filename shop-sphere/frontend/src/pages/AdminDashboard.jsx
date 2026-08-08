// pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiBox, FiShoppingBag, FiDollarSign } from 'react-icons/fi';
import api from '../services/api';
import Loading from '../components/Loading';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/users/stats');
        setStats(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loading full />;

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: <FiUsers />, color: 'from-blue-500 to-blue-600' },
    { label: 'Total Products', value: stats.totalProducts, icon: <FiBox />, color: 'from-purple-500 to-purple-600' },
    { label: 'Total Orders', value: stats.totalOrders, icon: <FiShoppingBag />, color: 'from-amber-500 to-amber-600' },
    { label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, icon: <FiDollarSign />, color: 'from-green-500 to-green-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div key={card.label} className="card p-6">
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${card.color} text-white text-xl mb-3`}>
              {card.icon}
            </div>
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-sm text-gray-500">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link to="/admin/products" className="card p-6 text-center font-semibold hover:text-primary-600">
          Manage Products
        </Link>
        <Link to="/admin/products/add" className="card p-6 text-center font-semibold hover:text-primary-600">
          Add New Product
        </Link>
        <Link to="/admin/orders" className="card p-6 text-center font-semibold hover:text-primary-600">
          Manage Orders
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
