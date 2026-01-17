import React from 'react';
import { FaStar } from 'react-icons/fa';

const TestimonialCard = ({ testimonial }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={i < rating ? "text-yellow-400" : "text-gray-300"} 
      />
    ));
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
      <div className="flex items-center mb-6">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-blue-500"
        />
        <div className="ml-4">
          <h4 className="font-bold text-lg">{testimonial.name}</h4>
          <p className="text-gray-600 text-sm">{testimonial.role}</p>
        </div>
      </div>
      
      <div className="text-blue-200 text-3xl mb-4">
        <span className="text-4xl">"</span>
      </div>
      
      <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
      
      <div className="flex">
        {renderStars(testimonial.rating)}
      </div>
    </div>
  );
};

export default TestimonialCard;