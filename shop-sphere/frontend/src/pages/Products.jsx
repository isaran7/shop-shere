// pages/Products.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter } from 'react-icons/fi';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

const categories = ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books'];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (keyword) params.set('keyword', keyword);
      if (category) params.set('category', category);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      params.set('page', page);

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.data);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [keyword, category, minPrice, maxPrice, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryClick = (cat) => {
    setPage(1);
    const next = new URLSearchParams(searchParams);
    if (cat) next.set('category', cat);
    else next.delete('category');
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {keyword ? `Results for "${keyword}"` : 'All Products'}
        </h1>
        <button
          className="md:hidden flex items-center gap-2 btn-outline py-2 px-4 text-sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FiFilter /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block card p-5 h-fit`}>
          <h3 className="font-semibold mb-3">Category</h3>
          <div className="space-y-2 mb-6">
            <button
              onClick={() => handleCategoryClick('')}
              className={`block text-sm ${!category ? 'text-primary-600 font-semibold' : 'text-gray-500'}`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`block text-sm ${category === cat ? 'text-primary-600 font-semibold' : 'text-gray-500'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <h3 className="font-semibold mb-3">Price Range</h3>
          <div className="flex gap-2 mb-3">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="input-field text-sm py-1.5"
            />
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="input-field text-sm py-1.5"
            />
          </div>
          <button onClick={() => setPage(1)} className="btn-gradient w-full py-2 text-sm">
            Apply
          </button>
        </aside>

        {/* Product Grid */}
        <div className="md:col-span-3">
          {loading ? (
            <Loading />
          ) : products.length === 0 ? (
            <p className="text-gray-500 py-10 text-center">No products found.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-full text-sm ${
                        p === page
                          ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white'
                          : 'border border-gray-300 dark:border-gray-600'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
