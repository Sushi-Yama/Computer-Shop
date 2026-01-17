import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FaStar, FaShoppingCart, FaHeart, FaTruck, FaShieldAlt, FaArrowLeft } from 'react-icons/fa';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id)) || products[0];
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const { addToCart } = useCart();
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id);

  // Auto scroll to top when component loads or product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, product]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"} 
      />
    ));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleAddToWishlist = () => {
    setIsInWishlist(!isInWishlist);
    console.log(`${isInWishlist ? 'Removed from' : 'Added to'} wishlist: ${product.name}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center text-gray-600 mb-6">
        <Link to="/" className="hover:text-blue-600 transition">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-blue-600 transition">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-96 object-contain rounded-lg"
            />
          </div>
          
          {/* Thumbnail Images */}
          <div className="flex space-x-4">
            {product.images.map((img, index) => (
              <button 
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                  selectedImage === img ? 'border-blue-500 scale-105' : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} view ${index + 1}`} 
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4 heading-font">{product.name}</h1>
          
          <div className="flex items-center mb-6">
            <div className="flex mr-4">
              {renderStars(product.rating)}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-2xl text-gray-500 line-through ml-3">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="ml-3 bg-red-100 text-red-600 px-3 py-1 rounded-full font-semibold">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-8">
            Experience unparalleled performance with this cutting-edge {product.category.toLowerCase()}. 
            Perfect for gaming, content creation, and professional workloads. 
            Built with premium components and backed by our 2-year warranty.
          </p>

          {/* Specs */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-lg mb-4">Specifications</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b pb-2">
                  <span className="text-gray-600 capitalize">{key}:</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <span className="mr-4 font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100 transition"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 min-w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100 transition"
                >
                  +
                </button>
              </div>
              <span className="ml-4 text-gray-600">
                Total: <span className="font-bold">${(product.price * quantity).toFixed(2)}</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleAddToCart}
                className={`${
                  isAddedToCart ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                } text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition flex-grow`}
              >
                {isAddedToCart ? (
                  <>
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <FaShoppingCart className="mr-3" />
                    Add to Cart
                  </>
                )}
              </button>
              <button 
                onClick={handleAddToWishlist}
                className={`${
                  isInWishlist ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } font-bold py-4 px-8 rounded-lg flex items-center justify-center transition`}
              >
                <FaHeart className={`mr-3 ${isInWishlist ? 'fill-current' : ''}`} />
                {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center p-3 bg-blue-50 rounded-lg">
              <FaTruck className="text-blue-500 mr-3 text-xl" />
              <div>
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-gray-600">Delivery in 2-3 days</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-green-50 rounded-lg">
              <FaShieldAlt className="text-green-500 mr-3 text-xl" />
              <div>
                <p className="font-medium">2-Year Warranty</p>
                <p className="text-sm text-gray-600">Full coverage</p>
              </div>
            </div>
          </div>

          {/* Stock Status */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span className="font-medium">In Stock</span>
              <span className="ml-2 text-gray-600">- Ready to ship</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Order within the next 2 hours for same-day shipping</p>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-16">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-blue-600">
              Description
            </button>
            <button className="py-4 px-1 text-gray-500 hover:text-gray-700 font-medium">
              Specifications
            </button>
            <button className="py-4 px-1 text-gray-500 hover:text-gray-700 font-medium">
              Reviews ({product.reviews})
            </button>
            <button className="py-4 px-1 text-gray-500 hover:text-gray-700 font-medium">
              FAQ
            </button>
          </nav>
        </div>
        
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Product Description</h3>
          <p className="text-gray-700 mb-4">
            The {product.name} is engineered for peak performance and reliability. 
            Featuring {product.specs.cpu || product.specs.cores || product.specs.resolution} 
            {product.specs.gpu ? ` and ${product.specs.gpu}` : ''}, this {product.category.toLowerCase()} 
            delivers exceptional performance for demanding applications.
          </p>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Premium build quality with durable materials</li>
            <li>Optimized for maximum performance and efficiency</li>
            <li>Compatible with the latest software and hardware</li>
            <li>Backed by comprehensive technical support</li>
            <li>Easy to set up and use right out of the box</li>
          </ul>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold heading-font">Related Products</h2>
            <Link 
              to={`/products?category=${product.category}`}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View all {product.category}
              <FaArrowLeft className="ml-2 rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.slice(0, 4).map(relatedProduct => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;