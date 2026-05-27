import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

export const SearchBar = ({ onSearch, initialValue = '' }) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl flex items-center gap-2">
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-text/80 w-4 h-4" />
        <input
          type="text"
          placeholder="Search news headlines (e.g. Google, SpaceX)..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-dark-card border border-dark-border text-dark-lightText text-sm pl-11 pr-10 py-3 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder-dark-text/50 transition-all duration-200 font-medium"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-text hover:text-dark-lightText p-0.5 rounded-full hover:bg-dark-border transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer shadow-md hover:shadow-indigo-500/10 hover:translate-y-[-1px] active:translate-y-[0px]"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
