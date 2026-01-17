import React from 'react';
import { FaAward, FaUsers, FaShippingFast, FaHandshake, FaLightbulb, FaRocket } from 'react-icons/fa';
import TestimonialCard from '../components/TestimonialCard';
import Newsletter from '../components/Newsletter';

const About = () => {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Professional Gamer",
      comment: "The gaming PC I bought from TechStore transformed my gaming experience. The performance is unbelievable!",
      rating: 5,
      avatar: "https://i.pinimg.com/1200x/9f/e7/b6/9fe7b680a7600534937c1c401b016b26.jpg"
    },
    {
      name: "Sarah Miller",
      role: "Graphic Designer",
      comment: "As a designer, I need reliable and powerful machines. TechStore delivered exactly what I needed.",
      rating: 5,
      avatar: "https://i.pinimg.com/736x/0d/5f/54/0d5f54d3e02f541eec0c4677adbe1283.jpg"
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      comment: "Great customer service and top-notch products. My workstation is running flawlessly.",
      rating: 4,
      avatar: "https://i.pinimg.com/736x/7e/2a/e9/7e2ae9cc4cf087a581d8fe0afa4a70a6.jpg"
    }
  ];

  const stats = [
    { icon: <FaAward />, value: "10+", label: "Years Experience" },
    { icon: <FaUsers />, value: "50K+", label: "Happy Customers" },
    { icon: <FaShippingFast />, value: "100K+", label: "Products Delivered" },
    { icon: <FaHandshake />, value: "24/7", label: "Customer Support" }
  ];

  const values = [
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "We constantly explore new technologies to bring you cutting-edge solutions."
    },
    {
      icon: <FaUsers />,
      title: "Customer First",
      description: "Your satisfaction is our top priority. We listen and adapt to your needs."
    },
    {
      icon: <FaAward />,
      title: "Quality",
      description: "Every product is thoroughly tested to ensure maximum performance and reliability."
    },
    {
      icon: <FaRocket />,
      title: "Performance",
      description: "We specialize in high-performance systems that exceed expectations."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 heading-font">About TechStore</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We are passionate about technology and committed to providing the best computing solutions for gamers, creators, and professionals.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 heading-font">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Founded in 2014, TechStore started as a small computer repair shop with a big dream: to make high-performance computing accessible to everyone.
            </p>
            <p className="text-gray-700 mb-4">
              Today, we've grown into one of the leading computer e-commerce platforms, serving customers across the country with cutting-edge technology and unparalleled customer service.
            </p>
            <p className="text-gray-700">
              Our team of tech enthusiasts and experts carefully selects every product in our inventory, ensuring that we offer only the best components and systems.
            </p>
          </div>
          <div>
            <img 
              src="https://i.pinimg.com/736x/67/4e/06/674e0647f556be2325271d59382032c4.jpg" 
              alt="Our Team" 
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl text-blue-600 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 heading-font">Our Mission</h3>
            <p className="text-gray-700">
              To empower individuals and businesses with the best computing technology, providing reliable products and exceptional service that enhances productivity and enables innovation.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 heading-font">Our Vision</h3>
            <p className="text-gray-700">
              To be the most trusted and customer-centric computer technology provider, recognized for our expertise, quality products, and commitment to technological advancement.
            </p>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 heading-font">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-4xl text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 heading-font">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 heading-font">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "John Smith", role: "CEO & Founder", img: "https://i.pinimg.com/736x/c8/ef/1a/c8ef1a3629a776f8364223a24893cb66.jpg" },
              { name: "Emma Wilson", role: "Head of Technology", img: "https://i.pinimg.com/736x/0e/75/7d/0e757d8b6224d8b806278aba1e64edc9.jpg" },
              { name: "David Brown", role: "Customer Support Manager", img: "https://i.pinimg.com/1200x/c4/ce/29/c4ce297e603f50dbd3c2bd6826feccbc.jpg" }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden text-center hover:shadow-2xl transition duration-300">
                <img src={member.img} alt={member.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-xl">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                  <div className="flex justify-center space-x-4 mt-4">
                    <button className="text-blue-600 hover:text-blue-800">LinkedIn</button>
                    <button className="text-blue-600 hover:text-blue-800">Twitter</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container mx-auto px-4 py-16">
        <Newsletter />
      </div>
    </div>
  );
};

export default About;