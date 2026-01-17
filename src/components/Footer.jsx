import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaCreditCard, FaShieldAlt, FaTruck, FaHeadphones } from 'react-icons/fa';

const Footer = () => {
  return (
    <>
      {/* Features Bar */}
      {/* <div className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center">
              <FaTruck className="text-3xl text-blue-400 mr-4" />
              <div>
                <h4 className="font-bold">Free Shipping</h4>
                <p className="text-gray-400 text-sm">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center">
              <FaCreditCard className="text-3xl text-green-400 mr-4" />
              <div>
                <h4 className="font-bold">Secure Payment</h4>
                <p className="text-gray-400 text-sm">100% secure payment</p>
              </div>
            </div>
            <div className="flex items-center">
              <FaShieldAlt className="text-3xl text-yellow-400 mr-4" />
              <div>
                <h4 className="font-bold">2 Year Warranty</h4>
                <p className="text-gray-400 text-sm">On all products</p>
              </div>
            </div>
            <div className="flex items-center">
              <FaHeadphones className="text-3xl text-red-400 mr-4" />
              <div>
                <h4 className="font-bold">24/7 Support</h4>
                <p className="text-gray-400 text-sm">Dedicated support</p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer */}
      <footer className="bg-gray-800 text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h2 className="text-2xl font-bold text-blue-400 mb-4 heading-font">TechStore</h2>
              <p className="text-gray-400 mb-6">
                Your one-stop shop for premium computers and accessories. 
                We deliver cutting-edge technology with exceptional service.
              </p>
              <div className="flex space-x-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-lg hover:bg-blue-600 transition">
                  <FaFacebook />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-lg hover:bg-blue-400 transition">
                  <FaTwitter />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-lg hover:bg-pink-600 transition">
                  <FaInstagram />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-2 rounded-lg hover:bg-blue-700 transition">
                  <FaLinkedin />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-400 hover:text-white transition block">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-gray-400 hover:text-white transition block">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Gaming" className="text-gray-400 hover:text-white transition block">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-white transition block">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-400 hover:text-white transition block">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-lg font-bold mb-6">Categories</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/products?category=Gaming" className="text-gray-400 hover:text-white transition block">
                    Gaming PCs
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Laptops" className="text-gray-400 hover:text-white transition block">
                    Laptops
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Components" className="text-gray-400 hover:text-white transition block">
                    Components
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Monitors" className="text-gray-400 hover:text-white transition block">
                    Monitors
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Accessories" className="text-gray-400 hover:text-white transition block">
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-bold mb-6">Newsletter</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to get special offers, free giveaways, and exclusive deals.
              </p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-gray-700 text-white px-4 py-3 rounded-l-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-6 rounded-r-lg font-semibold transition">
                  Subscribe
                </button>
              </div>
              <div className="mt-6 text-sm text-gray-400">
                <h4 className="font-bold mb-2">Contact Info</h4>
                <p>📧 support@techstore.com</p>
                <p>📞 1-800-TECH-123</p>
                <p>🏢 123 Tech Street, Silicon Valley, CA</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                <p>&copy; {new Date().getFullYear()} TechStore. All rights reserved.</p>
              </div>
              
              <div className="flex flex-wrap gap-6">
                <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition">
                  Terms of Service
                </Link>
                <Link to="/shipping" className="text-gray-400 hover:text-white text-sm transition">
                  Shipping Policy
                </Link>
                <Link to="/returns" className="text-gray-400 hover:text-white text-sm transition">
                  Returns & Refunds
                </Link>
                <Link to="/faq" className="text-gray-400 hover:text-white text-sm transition">
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;