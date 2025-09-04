import React, { useState } from 'react';
import { Search, Filter, MapPin, Star, DollarSign } from 'lucide-react';
import { useRestaurants } from '../contexts/RestaurantContext';
import CuisineChips from './CuisineChips';
import AmbianceTags from './AmbianceTags';

function SearchFilters() {
  const { filters, updateFilters, searchRestaurants } = useRestaurants();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    searchRestaurants();
  };

  const priceRanges = [
    { value: '$', label: '$', max: 15 },
    { value: '$$', label: '$$', max: 30 },
    { value: '$$$', label: '$$$', max: 50 },
    { value: '$$$$', label: '$$$$', max: 100 }
  ];

  return (
    <div className="card p-6 mb-8">
      <form onSubmit={handleSearch} className="space-y-6">
        {/* Main search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
            <input
              type="text"
              placeholder="Search cuisines, dishes, or restaurant names..."
              className="input pl-10"
              value={filters.query}
              onChange={(e) => updateFilters({ query: e.target.value })}
            />
          </div>
          
          <div className="relative sm:w-64">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
            <input
              type="text"
              placeholder="Location"
              className="input pl-10"
              value={filters.location}
              onChange={(e) => updateFilters({ location: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-primary px-6">
            Search
          </button>
        </div>

        {/* Advanced filters toggle */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="btn-ghost flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </button>

          {Object.values(filters).some(v => v && v !== '') && (
            <button
              type="button"
              onClick={() => updateFilters({
                query: '',
                location: '',
                cuisine: '',
                ambiance: [],
                priceRange: '',
                rating: ''
              })}
              className="text-sm text-muted hover:text-text"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Advanced filters */}
        {showAdvanced && (
          <div className="animate-slide-up space-y-6 border-t border-border pt-6">
            {/* Cuisine selection */}
            <div>
              <label className="block text-sm font-medium text-text mb-3">
                Cuisine Type
              </label>
              <CuisineChips
                selected={filters.cuisine}
                onSelect={(cuisine) => updateFilters({ cuisine })}
              />
            </div>

            {/* Ambiance tags */}
            <div>
              <label className="block text-sm font-medium text-text mb-3">
                Ambiance & Vibe
              </label>
              <AmbianceTags
                selected={filters.ambiance}
                onSelect={(ambiance) => updateFilters({ ambiance })}
              />
            </div>

            {/* Price and rating */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text mb-3">
                  Price Range
                </label>
                <div className="flex space-x-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.value}
                      type="button"
                      onClick={() => updateFilters({ priceRange: range.value })}
                      className={`px-4 py-2 rounded-md border transition-colors ${
                        filters.priceRange === range.value
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface text-text border-border hover:border-primary'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-3">
                  Minimum Rating
                </label>
                <div className="flex space-x-2">
                  {[3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => updateFilters({ rating: rating.toString() })}
                      className={`px-3 py-2 rounded-md border transition-colors flex items-center space-x-1 ${
                        filters.rating === rating.toString()
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface text-text border-border hover:border-primary'
                      }`}
                    >
                      <Star className="w-4 h-4 fill-current" />
                      <span>{rating}+</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

export default SearchFilters;