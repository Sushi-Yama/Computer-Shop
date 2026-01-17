import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { FaFilter, FaSortAmountDown, FaSearch, FaTimes, FaStar, FaShoppingCart } from 'react-icons/fa';

const Products = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [cartNotification, setCartNotification] = useState(null);

  const categories = ['All', 'Gaming', 'Laptops', 'Desktops', 'Monitors', 'Accessories', 'Components', 'Workstations'];

  // Auto scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle search and filter
  useEffect(() => {
    let filtered = [...products];

    // 1. Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(product => {
        return (
          product.name.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term) ||
          (product.specs && 
            Object.values(product.specs).some(value => 
              String(value).toLowerCase().includes(term)
            )
          )
        );
      });
    }

    // 2. Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // 3. Price filter
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // 4. Rating filter
    if (selectedRating > 0) {
      filtered = filtered.filter(product => product.rating >= selectedRating);
    }

    // 5. Sort
    const sortedProducts = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sortedProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        sortedProducts.sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(sortedProducts);
  }, [selectedCategory, sortBy, searchTerm, priceRange, selectedRating]);

  // Handle product click for auto-scroll
  const handleProductClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory('All');
    setPriceRange([0, 3000]);
    setSortBy('default');
    setSearchTerm('');
    setSelectedRating(0);
    setShowFilters(false);
  };

  // Handle price range change
  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    const numValue = parseInt(value) || 0;
    
    if (index === 0) {
      newRange[0] = Math.min(numValue, priceRange[1]);
    } else {
      newRange[1] = Math.max(numValue, priceRange[0]);
    }
    
    newRange[0] = Math.max(0, newRange[0]);
    newRange[1] = Math.min(3000, newRange[1]);
    
    setPriceRange(newRange);
  };

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  // Handle Add to Cart Success notification
  const handleAddToCartSuccess = (productName) => {
    setCartNotification({
      message: `${productName} added to cart!`,
      type: 'success'
    });
    
    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      setCartNotification(null);
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Cart Notification */}
      {cartNotification && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg animate-slide-in ${
          cartNotification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          <div className="flex items-center">
            <FaShoppingCart className="mr-2" />
            {cartNotification.message}
            <button 
              onClick={() => setCartNotification(null)}
              className="ml-4 text-white hover:text-gray-200"
            >
              <FaTimes />
            </button>
          </div>
        </div>
      )}

      <h1 className="text-4xl font-bold mb-2 heading-font">All Products</h1>
      <p className="text-gray-600 mb-8">Discover our premium collection of tech products</p>
      
      {/* Top Bar with Search and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Left Side: Results Count */}
        <div className="text-gray-700">
          <span className="font-medium">{filteredProducts.length}</span> of <span className="font-medium">{products.length}</span> products
          {searchTerm && (
            <span className="ml-2 text-sm text-blue-600">
              for "{searchTerm}"
            </span>
          )}
        </div>

        {/* Right Side: Search, Filter, Sort */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products by name, category, or specs..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-80"
            />
            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            )}
          </form>

          {/* Filter & Sort Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`${
                showFilters ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } font-semibold py-3 px-4 rounded-lg flex items-center transition`}
            >
              <FaFilter className="mr-2" />
              Filter
              {(selectedCategory !== 'All' || priceRange[0] > 0 || priceRange[1] < 3000 || selectedRating > 0) && (
                <span className="ml-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  !
                </span>
              )}
            </button>

            <div className="relative group">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg flex items-center transition">
                <FaSortAmountDown className="mr-2" />
                Sort
                <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-48 z-10 hidden group-hover:block">
                <button
                  onClick={() => setSortBy('default')}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${sortBy === 'default' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                >
                  Default
                </button>
                <button
                  onClick={() => setSortBy('price-low')}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${sortBy === 'price-low' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => setSortBy('price-high')}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${sortBy === 'price-high' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                >
                  Price: High to Low
                </button>
                <button
                  onClick={() => setSortBy('rating')}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${sortBy === 'rating' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                >
                  Highest Rated
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Filters</h3>
            <div className="flex gap-2">
              <button
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Reset All
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category Filter */}
            <div>
              <h4 className="font-bold mb-4 text-gray-800">Category</h4>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={`${selectedCategory === category ? 'text-blue-600 font-medium' : 'text-gray-700'} group-hover:text-blue-500`}>
                      {category}
                    </span>
                    {category !== 'All' && (
                      <span className="ml-auto text-sm text-gray-500">
                        ({products.filter(p => p.category === category).length})
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="font-bold mb-4 text-gray-800">Price Range</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">${priceRange[0]}</span>
                  <span className="text-sm font-medium">${priceRange[1]}</span>
                </div>
                <div className="flex gap-4">
                  <input
                    type="number"
                    min="0"
                    max="3000"
                    value={priceRange[0]}
                    onChange={(e) => handlePriceChange(0, e.target.value)}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="self-center text-gray-400">to</span>
                  <input
                    type="number"
                    min="0"
                    max="3000"
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange(1, e.target.value)}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="3000"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(1, e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Ratings Filter */}
            <div>
              <h4 className="font-bold mb-4 text-gray-800">Minimum Rating</h4>
              <div className="space-y-3">
                {[4.5, 4, 3, 2, 1].map(rating => (
                  <label key={rating} className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === rating}
                      onChange={() => setSelectedRating(selectedRating === rating ? 0 : rating)}
                      className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-600">& up</span>
                    </div>
                    <span className="ml-auto text-sm text-gray-500">
                      ({products.filter(p => p.rating >= rating).length})
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {(selectedCategory !== 'All' || priceRange[0] > 0 || priceRange[1] < 3000 || selectedRating > 0 || searchTerm) && (
        <div className="flex flex-wrap gap-2 mb-6">
          {searchTerm && (
            <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center">
              Search: "{searchTerm}"
              <button onClick={() => setSearchTerm('')} className="ml-2 text-purple-600 hover:text-purple-800">
                <FaTimes className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedCategory !== 'All' && (
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center">
              Category: {selectedCategory}
              <button onClick={() => setSelectedCategory('All')} className="ml-2 text-blue-600 hover:text-blue-800">
                <FaTimes className="w-3 h-3" />
              </button>
            </span>
          )}
          {(priceRange[0] > 0 || priceRange[1] < 3000) && (
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center">
              Price: ${priceRange[0]} - ${priceRange[1]}
              <button onClick={() => setPriceRange([0, 3000])} className="ml-2 text-green-600 hover:text-green-800">
                <FaTimes className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedRating > 0 && (
            <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center">
              Rating: {selectedRating}+ stars
              <button onClick={() => setSelectedRating(0)} className="ml-2 text-yellow-600 hover:text-yellow-800">
                <FaTimes className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="group">
              <ProductCard 
                product={product} 
                onProductClick={handleProductClick}
                onAddToCartSuccess={() => handleAddToCartSuccess(product.name)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-gray-400 text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold mb-2">No products found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={resetFilters}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition"
            >
              Reset All Filters
            </button>
            <Link
              to="/products"
              onClick={resetFilters}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-6 rounded-lg transition text-center"
            >
              View All Products
            </Link>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="flex justify-center mt-12">
          <nav className="flex items-center space-x-2">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-lg transition">
              ← Previous
            </button>
            <button className="bg-blue-600 text-white py-2.5 px-4 rounded-lg">1</button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-lg transition">2</button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-lg transition">3</button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-lg transition">4</button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-lg transition">
              Next →
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Products;