import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { products, categories } from '../data/products';
import { FaShippingFast, FaHeadset, FaShieldAlt, FaTags } from 'react-icons/fa';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const topCategories = categories.slice(0, 4);

  return (
    <div>
      <HeroSection />
      
      {/* Features Section */}
      {/* <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShippingFast className="text-3xl text-blue-600" />
            </div>
            <h3 className="font-bold text-xl mb-2">Free Shipping</h3>
            <p className="text-gray-600">On orders over $100</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHeadset className="text-3xl text-green-600" />
            </div>
            <h3 className="font-bold text-xl mb-2">24/7 Support</h3>
            <p className="text-gray-600">Dedicated support team</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="text-3xl text-yellow-600" />
            </div>
            <h3 className="font-bold text-xl mb-2">2 Year Warranty</h3>
            <p className="text-gray-600">On all products</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTags className="text-3xl text-red-600" />
            </div>
            <h3 className="font-bold text-xl mb-2">Best Prices</h3>
            <p className="text-gray-600">Price match guarantee</p>
          </div>
        </div>
      </div> */}
      
      {/* Categories Section */}
      {/* <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold heading-font mb-4">Browse Categories</h2>
          <p className="text-gray-600 text-lg">Find the perfect computer for your needs</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topCategories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div> */}
      
      {/* Featured Products */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold heading-font mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Our top picks for this month</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/products"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition transform hover:-translate-y-1"
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold heading-font mb-6">
            Ready to Upgrade Your Setup?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who chose TechStore for their computing needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/products"
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition"
            >
              Shop Now
            </Link>
            <Link 
              to="/contact"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 font-bold py-3 px-8 rounded-lg text-lg transition"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;