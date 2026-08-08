// components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const imageUrl = product.image
    ? product.image.startsWith('http')
      ? product.image
      : product.image
    : 'https://placehold.co/400x400?text=ShopSphere';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card group overflow-hidden flex flex-col"
    >
      <Link to={`/products/${product._id}`} className="block overflow-hidden aspect-square bg-gray-100 dark:bg-gray-700">
        <img
          src={imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs uppercase tracking-wide text-primary-600 dark:text-primary-400 font-semibold">
          {product.category}
        </span>
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold mt-1 line-clamp-1 hover:text-primary-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1 text-amber-500 text-sm">
          <FiStar className="fill-current" />
          <span>{product.rating?.toFixed(1) || '0.0'}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold">${product.price?.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="p-2.5 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white disabled:opacity-40 hover:scale-105 active:scale-95 transition-transform"
            aria-label="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
        {product.stock === 0 && (
          <span className="text-xs text-red-500 mt-1">Out of stock</span>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
