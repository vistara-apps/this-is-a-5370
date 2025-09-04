import React from 'react';
import { useRestaurants } from '../contexts/RestaurantContext';
import RestaurantCard from './RestaurantCard';
import { Loader2, Search } from 'lucide-react';

function RestaurantGrid() {
  const { restaurants, loading, error } = useRestaurants();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-xl">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-2 text-muted">Finding perfect restaurants for you...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-xl">
        <div className="text-red-500 mb-4">Error loading restaurants: {error}</div>
        <button className="btn-primary">Try Again</button>
      </div>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-xl">
        <Search className="w-16 h-16 text-muted mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-text mb-2">
          No restaurants found
        </h3>
        <p className="text-muted mb-6">
          Try adjusting your search criteria or location
        </p>
        <button className="btn-primary">
          Get AI Recommendations
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-text">
          {restaurants.length} restaurants found
        </h2>
        <select className="input w-auto">
          <option>Sort by relevance</option>
          <option>Sort by rating</option>
          <option>Sort by distance</option>
          <option>Sort by price</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default RestaurantGrid;