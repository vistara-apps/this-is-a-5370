import React, { createContext, useContext, useState } from 'react';
import { generateAIRecommendations } from '../services/aiService';

const RestaurantContext = createContext();

// Mock restaurant data for demo
const mockRestaurants = [
  {
    id: 1,
    name: "Nonna's Kitchen",
    cuisine: "Italian",
    rating: 4.6,
    reviewCount: 328,
    priceRange: "$$",
    address: "123 Little Italy St, Downtown",
    isOpen: true,
    closingTime: "10:00 PM",
    ambianceTags: ["Romantic", "Family-friendly", "Casual"],
    bestTime: "Weekday evenings",
    signatureDish: "Handmade pasta with truffle sauce",
    waitTime: "15-20 minutes"
  },
  {
    id: 2,
    name: "Sakura Sushi Bar",
    cuisine: "Japanese",
    rating: 4.8,
    reviewCount: 156,
    priceRange: "$$$",
    address: "456 Sushi Lane, Midtown",
    isOpen: true,
    closingTime: "11:00 PM",
    ambianceTags: ["Upscale", "Date night", "Quiet"],
    bestTime: "Weekend dinners",
    signatureDish: "Omakase tasting menu",
    waitTime: "25-30 minutes"
  },
  {
    id: 3,
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.4,
    reviewCount: 201,
    priceRange: "$$",
    address: "789 Curry St, Cultural District",
    isOpen: false,
    closingTime: "9:30 PM",
    ambianceTags: ["Lively", "Family-friendly", "Casual"],
    bestTime: "Lunch hours",
    signatureDish: "Butter chicken with naan",
    waitTime: "10-15 minutes"
  },
  {
    id: 4,
    name: "The Green Garden",
    cuisine: "Vegetarian",
    rating: 4.7,
    reviewCount: 89,
    priceRange: "$",
    address: "321 Plant St, Green District",
    isOpen: true,
    closingTime: "8:00 PM",
    ambianceTags: ["Casual", "Pet-friendly", "Outdoor seating"],
    bestTime: "Brunch weekends",
    signatureDish: "Quinoa Buddha bowl",
    waitTime: "5-10 minutes"
  }
];

export function RestaurantProvider({ children }) {
  const [restaurants, setRestaurants] = useState(mockRestaurants);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    query: '',
    location: '',
    cuisine: '',
    ambiance: [],
    priceRange: '',
    rating: ''
  });

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const searchRestaurants = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let filtered = [...mockRestaurants];

      // Apply filters
      if (filters.query) {
        filtered = filtered.filter(r => 
          r.name.toLowerCase().includes(filters.query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(filters.query.toLowerCase())
        );
      }

      if (filters.cuisine) {
        filtered = filtered.filter(r => 
          r.cuisine.toLowerCase() === filters.cuisine.toLowerCase()
        );
      }

      if (filters.ambiance.length > 0) {
        filtered = filtered.filter(r => 
          filters.ambiance.some(tag => r.ambianceTags.includes(tag))
        );
      }

      if (filters.priceRange) {
        filtered = filtered.filter(r => r.priceRange === filters.priceRange);
      }

      if (filters.rating) {
        filtered = filtered.filter(r => r.rating >= parseFloat(filters.rating));
      }

      setRestaurants(filtered);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getAIRecommendations = async (userPreferences) => {
    setLoading(true);
    setError(null);
    
    try {
      const recommendations = await generateAIRecommendations(userPreferences, mockRestaurants);
      setRestaurants(recommendations);
    } catch (err) {
      setError(err.message);
      // Fallback to mock data
      setRestaurants(mockRestaurants);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RestaurantContext.Provider value={{
      restaurants,
      loading,
      error,
      filters,
      updateFilters,
      searchRestaurants,
      getAIRecommendations
    }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurants() {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurants must be used within RestaurantProvider');
  }
  return context;
}