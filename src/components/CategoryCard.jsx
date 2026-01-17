import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const CategoryCard = ({ category }) => {
  return (
    <div className={`${category.color} rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold heading-font">{category.name}</h3>
          <p className="text-white/80 mt-2">{category.count} Products</p>
        </div>
        <div className="bg-white/20 p-3 rounded-lg">
          <FaArrowRight className="text-xl" />
        </div>
      </div>
      
      <div className="mt-8">
        <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold">{category.count}</span>
        </div>
      </div>
      
      <button className="w-full mt-6 bg-white text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-100 transition">
        Browse Category
      </button>
    </div>
  );
};

export default CategoryCard;