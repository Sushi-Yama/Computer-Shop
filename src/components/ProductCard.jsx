import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FaStar, FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const { addToCart } = useCart(); // Get addToCart function from context

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"} 
      />
    ));
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1); // Add product to cart via context
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
      {/* Sale Badge */}
      {product.originalPrice && (
        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
          Save ${(product.originalPrice - product.price).toFixed(2)}
        </div>
      )}
      
      {/* Wishlist Button */}
      <button 
        onClick={handleAddToWishlist}
        className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10"
      >
        <FaHeart className={`${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-600'} hover:text-red-500 transition`} />
      </button>
      
      {/* Product Image with Link */}
      <Link to={`/product/${product.id}`}>
        <div className="h-48 overflow-hidden relative">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition duration-500"
          />
          <div className="absolute inset-0 bg-black opacity-0 hover:opacity-10 transition duration-300"></div>
        </div>
      </Link>
      
      {/* Product Info */}
      <div className="p-6">
        <Link to={`/product/${product.id}`} className="block hover:text-blue-600 transition">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm text-blue-600 font-semibold">
                {product.category}
              </span>
              <h3 className="text-lg font-bold mt-1 heading-font hover:text-blue-600">
                {product.name}
              </h3>
            </div>
          </div>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center mt-2">
          <div className="flex">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-500 ml-2">
            ({product.reviews} reviews)
          </span>
        </div>
        
        {/* Specs */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="text-sm">
            <span className="text-gray-500">CPU:</span>
            <span className="font-medium ml-1">{product.specs.cpu}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-500">GPU:</span>
            <span className="font-medium ml-1">{product.specs.gpu}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-500">RAM:</span>
            <span className="font-medium ml-1">{product.specs.ram}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-500">Storage:</span>
            <span className="font-medium ml-1">{product.specs.storage}</span>
          </div>
        </div>
        
        {/* Price and Action */}
        <div className="flex justify-between items-center mt-6">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through ml-2">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={handleAddToCart}
              className={`${isAddedToCart ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} text-white p-3 rounded-lg transition flex items-center justify-center`}
            >
              {isAddedToCart ? (
                <span className="text-sm">Added!</span>
              ) : (
                <FaShoppingCart />
              )}
            </button>
            <Link 
              to={`/product/${product.id}`}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-lg transition flex items-center justify-center"
            >
              <FaEye />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;