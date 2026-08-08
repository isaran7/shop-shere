// pages/ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiStar, FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.data);
        setQuantity(1);

        const relatedRes = await api.get(`/products?category=${encodeURIComponent(data.data.category)}&limit=4`);
        setRelated(relatedRes.data.data.filter((p) => p._id !== id));
      } catch (err) {
        toast.error('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loading full />;
  if (!product) return <p className="text-center py-20">Product not found.</p>;

  const imageUrl = product.image || 'https://placehold.co/600x600?text=ShopSphere';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="card overflow-hidden">
          <img src={imageUrl} alt={product.title} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-sm uppercase tracking-wide text-primary-600 font-semibold">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold mt-2 mb-3">{product.title}</h1>
          <div className="flex items-center gap-2 text-amber-500 mb-4">
            <FiStar className="fill-current" />
            <span>{product.rating?.toFixed(1) || '0.0'}</span>
            <span className="text-gray-400 text-sm">({product.numReviews || 0} reviews)</span>
          </div>
          <p className="text-3xl font-extrabold mb-4">${product.price?.toFixed(2)}</p>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{product.description}</p>

          <p className="text-sm mb-4">
            Availability:{' '}
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">{product.stock} in stock</span>
            ) : (
              <span className="text-red-500 font-medium">Out of stock</span>
            )}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-full">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3"
                aria-label="Decrease quantity"
              >
                <FiMinus />
              </button>
              <span className="px-3">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="p-3"
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>
            <button
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
              className="btn-gradient flex items-center gap-2 disabled:opacity-40"
            >
              <FiShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
