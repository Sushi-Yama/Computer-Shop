import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes, FaStar, FaClock, FaFire } from 'react-icons/fa';

// Import products data or fetch from API/context
import { products } from '../data/products';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();
  
  // Refs for click outside detection
  const searchRef = useRef(null);
  const searchDropdownRef = useRef(null);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      try {
        setRecentSearches(JSON.parse(savedSearches));
      } catch (e) {
        console.error('Failed to parse recent searches:', e);
      }
    }
  }, []);

  // Save recent searches to localStorage
  const saveToRecentSearches = (query) => {
    if (!query.trim()) return;
    
    const updatedSearches = [
      query,
      ...recentSearches.filter(s => s.toLowerCase() !== query.toLowerCase()).slice(0, 4)
    ];
    setRecentSearches(updatedSearches);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
  };

  // Handle search input change with debounce
  useEffect(() => {
    const searchProducts = () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }

      const query = searchQuery.toLowerCase().trim();
      
      // Search in products - only search existing properties
      const filtered = products.filter(product => {
        // Check name and category
        if (product.name.toLowerCase().includes(query) || 
            product.category.toLowerCase().includes(query)) {
          return true;
        }
        
        // Check in specs object values
        if (product.specs && typeof product.specs === 'object') {
          const specValues = Object.values(product.specs).map(value => 
            String(value).toLowerCase()
          );
          if (specValues.some(value => value.includes(query))) {
            return true;
          }
        }
        
        return false;
      }).slice(0, 6); // Limit to 6 results

      setSearchResults(filtered);
    };

    const timeoutId = setTimeout(searchProducts, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current && 
        !searchRef.current.contains(event.target) &&
        searchDropdownRef.current && 
        !searchDropdownRef.current.contains(event.target)
      ) {
        setShowSearchDropdown(false);
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search input focus
  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    setShowSearchDropdown(true);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearchDropdown(true);
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      saveToRecentSearches(searchQuery);
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setShowSearchDropdown(false);
      setIsMenuOpen(false);
    }
  };

  // Handle clicking on a search result
  const handleResultClick = (product) => {
    saveToRecentSearches(product.name);
    navigate(`/product/${product.id}`);
    setSearchQuery('');
    setShowSearchDropdown(false);
    setIsMenuOpen(false);
  };

  // Handle clicking on recent search
  const handleRecentSearchClick = (searchTerm) => {
    setSearchQuery(searchTerm);
    saveToRecentSearches(searchTerm);
    navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    setShowSearchDropdown(false);
    setIsMenuOpen(false);
  };

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  // Remove a single recent search
  const removeRecentSearch = (index, e) => {
    e.stopPropagation();
    const updatedSearches = recentSearches.filter((_, i) => i !== index);
    setRecentSearches(updatedSearches);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowSearchDropdown(false);
  };

  const categories = [
    { name: 'Gaming', path: '/products?category=Gaming' },
    { name: 'Laptops', path: '/products?category=Laptops' },
    { name: 'Desktops', path: '/products?category=Desktops' },
    { name: 'Components', path: '/products?category=Components' },
    // { name: 'Accessories', path: '/products?category=Accessories' },
    { name: 'Monitors', path: '/products?category=Monitors' }
  ];

  const mainNavItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    // { name: 'Account', path: '/account' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 heading-font hover:text-blue-700 transition">
              TechStore
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {mainNavItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className="text-gray-700 hover:text-blue-600 font-medium transition hover:-translate-y-0.5"
              >
                {item.name}
              </Link>
            ))}
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 font-medium transition hover:-translate-y-0.5 flex items-center">
                Categories
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-lg mt-2 w-48 z-50">
                {categories.map((cat) => (
                  <Link 
                    key={cat.name} 
                    to={cat.path}
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Search and Icons */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Search Bar */}
            <div className="relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  type="text" 
                  placeholder="Search products, brands, categories..." 
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={handleSearchFocus}
                  className="pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80 transition-all duration-300"
                />
                <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-10 top-3.5 text-gray-400 hover:text-gray-600 transition"
                  >
                    <FaTimes className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-3 top-2.5 bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-md transition"
                >
                  <FaSearch className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Search Dropdown */}
              {showSearchDropdown && (searchResults.length > 0 || recentSearches.length > 0) && (
                <div 
                  ref={searchDropdownRef}
                  className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl rounded-lg border z-50 max-h-96 overflow-y-auto"
                >
                  {/* Search Results */}
                  {searchResults.length > 0 && (
                    <div className="p-3 border-b">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-semibold text-gray-700 flex items-center">
                          <FaFire className="w-3.5 h-3.5 mr-2 text-orange-500" />
                          Search Results ({searchResults.length})
                        </p>
                        <Link 
                          to={`/products?search=${encodeURIComponent(searchQuery)}`}
                          className="text-xs text-blue-600 hover:text-blue-800"
                          onClick={() => setShowSearchDropdown(false)}
                        >
                          View all →
                        </Link>
                      </div>
                      {searchResults.map(product => (
                        <div
                          key={product.id}
                          onClick={() => handleResultClick(product)}
                          className="flex items-center p-2 hover:bg-blue-50 rounded-lg cursor-pointer transition group"
                        >
                          <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                            <img 
                              src={product.images[0]} // FIXED: Changed from product.image to product.images[0]
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/80x80/cccccc/969696?text=No+Image';
                              }}
                            />
                          </div>
                          <div className="ml-3 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {product.name}
                            </p>
                            <div className="flex items-center mt-0.5">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                  />
                                ))}
                                <span className="text-xs text-gray-500 ml-1">
                                  ({product.rating})
                                </span>
                              </div>
                              <span className="mx-2 text-gray-300">•</span>
                              <span className="text-sm font-bold text-blue-600">
                                ${product.price.toFixed(2)}
                              </span>
                            </div>
                            <div className="text-xs text-gray-500 truncate mt-1">
                              {Object.values(product.specs).slice(0, 2).join(' • ')}
                            </div>
                          </div>
                          <div className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600">
                            {product.category}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Recent Searches */}
                  {!searchQuery && recentSearches.length > 0 && (
                    <div className="p-3">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-semibold text-gray-700 flex items-center">
                          <FaClock className="w-3.5 h-3.5 mr-2 text-gray-500" />
                          Recent Searches
                        </p>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-gray-500 hover:text-gray-700"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((search, index) => (
                          <div
                            key={index}
                            onClick={() => handleRecentSearchClick(search)}
                            className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer group"
                          >
                            <div className="flex items-center">
                              <FaSearch className="w-3.5 h-3.5 text-gray-400 mr-3" />
                              <span className="text-sm text-gray-700">{search}</span>
                            </div>
                            <button
                              onClick={(e) => removeRecentSearch(index, e)}
                              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 p-1"
                            >
                              <FaTimes className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Categories */}
                  {!searchQuery && searchResults.length === 0 && (
                    <div className="p-3 border-t">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Popular Categories</p>
                      <div className="flex flex-wrap gap-2">
                        {categories.slice(0, 4).map(cat => (
                          <Link
                            key={cat.name}
                            to={cat.path}
                            onClick={() => setShowSearchDropdown(false)}
                            className="text-xs bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 px-3 py-1.5 rounded-full transition"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No Results */}
                  {searchQuery && searchResults.length === 0 && (
                    <div className="p-4 text-center">
                      <p className="text-gray-500 text-sm">No products found for "{searchQuery}"</p>
                      <p className="text-gray-400 text-xs mt-1">Try different keywords</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Cart Icon */}
            <div className="relative">
              <Link to="/cart" className="relative group">
                <div className="p-2 bg-gray-50 hover:bg-blue-50 rounded-lg transition">
                  <FaShoppingCart className="text-xl text-gray-700 group-hover:text-blue-600 transition" />
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
            
            {/* Account Icon */}
            <Link to="/account" className="group">
              <div className="p-2 bg-gray-50 hover:bg-blue-50 rounded-lg transition">
                <FaUser className="text-xl text-gray-700 group-hover:text-blue-600 transition" />
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col space-y-3">
              {mainNavItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path}
                  className="text-gray-700 hover:text-blue-600 py-2 px-2 rounded hover:bg-gray-50 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Categories in Mobile */}
              <div className="mt-2 pt-2 border-t">
                <p className="font-medium text-gray-500 px-2 py-2">Categories</p>
                {categories.map((cat) => (
                  <Link 
                    key={cat.name} 
                    to={cat.path}
                    className="block text-gray-700 hover:text-blue-600 py-2 px-4 rounded hover:bg-gray-50 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              
              {/* Mobile Search */}
              <div className="mt-4 relative" ref={searchRef}>
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={handleSearchFocus}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-10 top-3.5 text-gray-400 hover:text-gray-600 transition"
                    >
                      <FaTimes className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="absolute right-3 top-2.5 bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-md transition"
                  >
                    <FaSearch className="w-3.5 h-3.5" />
                  </button>
                </form>

                {/* Mobile Search Dropdown */}
                {showSearchDropdown && (searchResults.length > 0 || recentSearches.length > 0) && (
                  <div 
                    ref={searchDropdownRef}
                    className="absolute top-full left-0 mt-2 w-full bg-white shadow-xl rounded-lg border z-50 max-h-80 overflow-y-auto"
                  >
                    {searchResults.length > 0 ? (
                      <div className="p-3">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Search Results</p>
                        {searchResults.map(product => (
                          <div
                            key={product.id}
                            onClick={() => handleResultClick(product)}
                            className="flex items-center p-2 hover:bg-blue-50 rounded-lg cursor-pointer"
                          >
                            <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-lg overflow-hidden">
                              <img 
                                src={product.images[0]} // FIXED: Changed from product.image to product.images[0]
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.src = 'https://via.placeholder.com/40x40/cccccc/969696?text=No+Image';
                                }}
                              />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {product.name}
                              </p>
                              <p className="text-sm font-bold text-blue-600">
                                ${product.price.toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {product.category}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      recentSearches.length > 0 && (
                        <div className="p-3">
                          <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-semibold text-gray-700">Recent Searches</p>
                            <button
                              onClick={clearRecentSearches}
                              className="text-xs text-gray-500 hover:text-gray-700"
                            >
                              Clear
                            </button>
                          </div>
                          {recentSearches.map((search, index) => (
                            <div
                              key={index}
                              onClick={() => handleRecentSearchClick(search)}
                              className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                            >
                              <div className="flex items-center">
                                <FaSearch className="w-3.5 h-3.5 text-gray-400 mr-3" />
                                <span className="text-sm text-gray-700">{search}</span>
                              </div>
                              <button
                                onClick={(e) => removeRecentSearch(index, e)}
                                className="text-gray-400 hover:text-gray-600 p-1"
                              >
                                <FaTimes className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )
                    )}
                    
                    {/* No Results for Mobile */}
                    {searchQuery && searchResults.length === 0 && (
                      <div className="p-4 text-center">
                        <p className="text-gray-500 text-sm">No products found</p>
                        <button
                          onClick={clearSearch}
                          className="text-blue-600 text-sm mt-2 hover:text-blue-800"
                        >
                          Clear search
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;