import React from 'react';
import FantasyCategory from '../assets/images/Mermaid-cuate.png';
import HorrorCategory from '../assets/images/Horror movie-amico.png';
import CartoonCategory from '../assets/images/Hidden person-pana.png';

const categories = [
  {
    title: 'Fantasy',
    imageUrl: FantasyCategory,
    description: 'Enter magical worlds',
  },
  {
    title: 'Scroll on ',
    imageUrl: HorrorCategory,
    description: 'Get ready to scream',
  },
  {
    title: 'Cartoon',
    imageUrl: CartoonCategory,
    description: 'Fun for all ages',
  },
];

const CategorySection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
      {categories.map((category, index) => (
        <div
          key={index}
          className="relative h-64 transform transition-transform duration-300 hover:scale-105 cursor-pointer"
        >
          <img
            src={category.imageUrl}
            alt={category.title}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
          <div className="absolute top-20 left-12 text-white">
            <p
              className={`text-2xl font-bold ${
                category.title === 'Fantasy'
                  ? 'text-pink-400 italic underline'
                  : category.title === 'Scroll on '
                  ? 'text-red-500 uppercase tracking-wider'
                  : 'text-yellow-300 font-extrabold'
              }`}
            >
              {category.title}
            </p>
            <p className="text-sm">{category.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategorySection;
