// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiMoon, FiSun, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?keyword=${encodeURIComponent(search)}`);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-extrabold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            ShopSphere
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="input-field pr-10 py-2"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <FiSearch />
              </button>
            </div>
          </form>

          <div className="hidden md:flex items-center gap-5">
            <Link to="/products" className="hover:text-primary-600 transition-colors">Products</Link>
            {isAdmin && (
              <Link to="/admin" className="hover:text-primary-600 transition-colors">Admin</Link>
            )}
            <button onClick={() => setDarkMode(!darkMode)} aria-label="Toggle dark mode">
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
            <Link to="/cart" className="relative">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-1">
                  <FiUser /> {user.name?.split(' ')[0]}
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 shadow-lg rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Profile</Link>
                  <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Orders</Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-gradient py-2 px-5 text-sm">Login</Link>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-3 animate-fade-in">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="input-field pr-10 py-2"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <FiSearch />
              </button>
            </form>
            <Link to="/products" className="block py-1" onClick={() => setMenuOpen(false)}>Products</Link>
            <Link to="/cart" className="block py-1" onClick={() => setMenuOpen(false)}>Cart ({totalItems})</Link>
            {isAdmin && <Link to="/admin" className="block py-1" onClick={() => setMenuOpen(false)}>Admin</Link>}
            {user ? (
              <>
                <Link to="/profile" className="block py-1" onClick={() => setMenuOpen(false)}>Profile</Link>
                <Link to="/orders" className="block py-1" onClick={() => setMenuOpen(false)}>Orders</Link>
                <button onClick={handleLogout} className="block py-1 text-red-500">Logout</button>
              </>
            ) : (
              <Link to="/login" className="block py-1" onClick={() => setMenuOpen(false)}>Login</Link>
            )}
            <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-2 py-1">
              {darkMode ? <FiSun /> : <FiMoon />} Toggle theme
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
