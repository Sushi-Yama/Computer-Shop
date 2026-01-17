import React, { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed with email:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-2xl">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h2 className="text-3xl font-bold mb-3 heading-font">
              Stay Updated with Tech News
            </h2>
            <p className="text-blue-100">
              Get exclusive deals, product launches, and tech tips delivered to your inbox.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="w-full md:w-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                required
              />
              <button 
                type="submit"
                className="bg-white text-purple-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl flex items-center justify-center transition"
              >
                <FaPaperPlane className="mr-2" />
                Subscribe
              </button>
            </div>
            <p className="text-sm text-blue-200 mt-3">
              By subscribing, you agree to our Privacy Policy
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;