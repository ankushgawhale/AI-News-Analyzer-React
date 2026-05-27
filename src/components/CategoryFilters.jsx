import React from 'react';
import { Compass, Laptop, Briefcase, Trophy, HeartPulse, Microscope } from 'lucide-react';

const CATEGORIES = [
  { id: '', name: 'All Topics', icon: Compass },
  { id: 'technology', name: 'Technology', icon: Laptop },
  { id: 'business', name: 'Business', icon: Briefcase },
  { id: 'sports', name: 'Sports', icon: Trophy },
  { id: 'health', name: 'Health', icon: HeartPulse },
  { id: 'science', name: 'Science', icon: Microscope },
];

export const CategoryFilters = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-2 w-full no-scrollbar">
      <div className="flex gap-2.5">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20 translate-y-[-1px]'
                  : 'bg-dark-card border-dark-border hover:bg-dark-lighter hover:border-slate-700 text-dark-text hover:text-dark-lightText'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilters;
