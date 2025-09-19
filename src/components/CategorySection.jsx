import React from 'react';
import FantasyCategory from '../assets/images/bn-3.jpeg';
import HorrorCategory from '../assets/images/bn-1.jpeg'
import CartoonCategory from '../assets/images/bn-5.jpeg';

const categories = [
  {
    title: 'BOOK FESTIVAL',
    imageUrl: FantasyCategory,
    descriptions: [
      { text: 'Get Lost in Book, Not in Price!', className: 'text-blue-900 bg-yellow-100 font-bold italic shadow-sm' },
    ],
  },
  {
    title: 'Scroll More ',
    imageUrl: HorrorCategory,
    descriptions: [
      { text: 'All Yours', className: 'text-xl text-pink-700 bg-white font-bold shadow' },
    ],
  },
  {
    title: 'Get free Shipping',
    imageUrl: CartoonCategory,
    descriptions: [
      { text: 'on Your First Order', className: 'text-xl text-orange-900 font-medium tracking-wide' },
    ],
  },
];

const CategorySection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 py-8">
      {categories.map((category, index) => (
       
        <div
          key={index}
          className="relative h-64 transform transition-transform duration-300 hover:scale-105 cursor-pointer group"
        >
          <img
            src={category.imageUrl}
            alt={category.title}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
      ))}
    </div>
  );
};

export default CategorySection;
