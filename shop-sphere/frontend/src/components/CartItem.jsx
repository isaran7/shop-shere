// components/CartItem.jsx
import React from 'react';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const imageUrl = item.image || 'https://placehold.co/150x150?text=ShopSphere';

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200 dark:border-gray-700">
      <img src={imageUrl} alt={item.title} className="w-20 h-20 object-cover rounded-xl" />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold line-clamp-1">{item.title}</h4>
        <p className="text-sm text-gray-500">${item.price?.toFixed(2)} each</p>
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() => decreaseQuantity(item._id)}
            className="p-1.5 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiMinus size={14} />
          </button>
          <span className="w-6 text-center">{item.quantity}</span>
          <button
            onClick={() => increaseQuantity(item._id)}
            className="p-1.5 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FiPlus size={14} />
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
        <button
          onClick={() => removeFromCart(item._id)}
          className="text-red-500 hover:text-red-600 mt-2"
          aria-label="Remove item"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
