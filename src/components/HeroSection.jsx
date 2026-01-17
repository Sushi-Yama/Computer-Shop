import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowLeft, FaLongArrowAltRight, FaShieldAlt, FaShippingFast, FaHeadphones, FaTag } from 'react-icons/fa';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      id: 1,
      title: "Ultimate Gaming & Workstation PCs",
      subtitle: "New Collection 2024",
      description: "High-performance computers with cutting-edge technology. Built for gamers, creators, and professionals.",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80",
      buttonText: "Shop Gaming PCs",
      buttonLink: "/products?category=Gaming",
      stats: [
        { value: "10K+", label: "Happy Customers" },
        { value: "24/7", label: "Tech Support" },
        { value: "2K+", label: "Premium Products" }
      ],
      gradient: "from-blue-900 via-blue-800 to-purple-900",
      badge: "30% OFF",
      badgeColor: "bg-red-500"
    },
    {
      id: 2,
      title: "Premium Laptops & Workstations",
      subtitle: "Professional Grade",
      description: "Powerful laptops for work and play. Perfect for developers, designers, and business professionals.",
      image: "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
      buttonText: "Explore Laptops",
      buttonLink: "/products?category=Laptops",
      stats: [
        { value: "5K+", label: "Laptops Sold" },
        { value: "30+", label: "Top Brands" },
        { value: "2-Year", label: "Warranty" }
      ],
      gradient: "from-purple-900 via-indigo-800 to-blue-900",
      badge: "FREE Shipping",
      badgeColor: "bg-green-500"
    },
    {
      id: 3,
      title: "Gaming & Professional Monitors",
      subtitle: "Crystal Clear Display",
      description: "High-refresh rate monitors for gaming and color-accurate displays for creative professionals.",
      image: "https://cdn.mos.cms.futurecdn.net/FUYAofwatKBmPuUzXDNM83.jpg",
      buttonText: "View Monitors",
      buttonLink: "/products?category=Monitors",
      stats: [
        { value: "4K", label: "Resolution" },
        { value: "144Hz", label: "Refresh Rate" },
        { value: "1ms", label: "Response Time" }
      ],
      gradient: "from-indigo-900 via-purple-800 to-pink-900",
      badge: "LIMITED STOCK",
      badgeColor: "bg-yellow-500"
    }
  ];

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, nextSlide]); // Added nextSlide to dependency array

  return (
    <div className="relative overflow-hidden">
      {/* Slideshow Container */}
      <div className="relative h-[600px] md:h-[700px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 translate-x-0 z-10' 
                : index < currentSlide 
                  ? 'opacity-0 -translate-x-full' 
                  : 'opacity-0 translate-x-full'
            }`}
          >
            {/* Background Image with Gradient Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} opacity-90`}></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left Column - Content */}
                  <div className="text-white">
                    <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
                      🎯 {slide.subtitle}
                    </span>
                    
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
                      {slide.title}
                    </h1>
                    
                    <p className="text-xl text-gray-200 mb-8 max-w-2xl">
                      {slide.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                      <Link 
                        to={slide.buttonLink} 
                        className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg flex items-center justify-center transition transform hover:scale-105"
                      >
                        {slide.buttonText}
                        <FaArrowRight className="ml-3" />
                      </Link>
                      <Link 
                        to="/products" 
                        className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-8 rounded-lg transition"
                      >
                        View All Products
                      </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6">
                      {slide.stats.map((stat, idx) => (
                        <div key={idx}>
                          <div className="text-3xl font-bold mb-1">{stat.value}</div>
                          <div className="text-gray-300 text-sm">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Image & Badge */}
                  <div className="relative">
                    <div className="relative z-10">
                      <img 
                        src={slide.image}
                        alt={slide.title}
                        className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                      />
                      {/* Floating Badge */}
                      <div className={`absolute -top-4 -right-4 ${slide.badgeColor} text-white px-6 py-3 rounded-lg shadow-lg animate-pulse`}>
                        <div className="text-2xl font-bold">{slide.badge}</div>
                      </div>
                    </div>
                    
                    {/* Background Decoration */}
                    <div className="absolute top-10 -left-10 w-64 h-64 bg-white/10 rounded-full opacity-20 blur-3xl"></div>
                    <div className="absolute bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full opacity-20 blur-3xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-4 rounded-full hover:bg-white/30 transition z-20"
          aria-label="Previous slide"
          disabled={isAnimating}
        >
          <FaArrowLeft className="text-xl" />
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-4 rounded-full hover:bg-white/30 transition z-20"
          aria-label="Next slide"
          disabled={isAnimating}
        >
          <FaLongArrowAltRight className="text-xl" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
          <div 
            className="h-full bg-white transition-all duration-5000 ease-linear"
            style={{ 
              width: isAnimating ? '100%' : '0%',
              animation: isAnimating ? 'none' : `progress 5s linear`
            }}
          />
          <style jsx>{`
            @keyframes progress {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white shadow-lg relative z-10 -mt-1">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex items-center p-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <FaShippingFast className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Free Shipping</h3>
                <p className="text-sm text-gray-600">On orders over $500</p>
              </div>
            </div>
            
            <div className="flex items-center p-6">
              <div className="bg-green-100 p-3 rounded-full mr-4">
                <FaShieldAlt className="text-green-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">2-Year Warranty</h3>
                <p className="text-sm text-gray-600">On all products</p>
              </div>
            </div>
            
            <div className="flex items-center p-6">
              <div className="bg-purple-100 p-3 rounded-full mr-4">
                <FaHeadphones className="text-purple-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">24/7 Support</h3>
                <p className="text-sm text-gray-600">Dedicated tech support</p>
              </div>
            </div>
            
            <div className="flex items-center p-6">
              <div className="bg-red-100 p-3 rounded-full mr-4">
                <FaTag className="text-red-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Best Price</h3>
                <p className="text-sm text-gray-600">Price match guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Highlights */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">Featured Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our most popular tech categories with the latest products
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              name: 'Gaming Laptops', 
              image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              count: '42 Products',
              color: 'from-purple-600 to-pink-600'
            },
            { 
              name: 'Gaming Desktops', 
              image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              count: '28 Products',
              color: 'from-blue-600 to-cyan-600'
            },
            { 
              name: 'Mechanical Keyboards', 
              image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              count: '56 Products',
              color: 'from-green-600 to-emerald-600'
            },
            { 
              name: 'Gaming Monitors', 
              image: 'https://sm.pcmag.com/pcmag_me/guide/t/the-best-c/the-best-cheap-gaming-monitors-for-2024_gcyb.jpg',
              count: '34 Products',
              color: 'from-red-600 to-orange-600'
            }
          ].map((category, index) => (
            <Link 
              key={index} 
              to={`/products?category=${category.name}`}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60`}></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-white/80">{category.count}</p>
                <div className="mt-4 flex items-center text-sm font-semibold">
                  Shop Now
                  <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;