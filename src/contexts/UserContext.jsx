import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    preferences: {
      cuisines: [],
      ambiance: [],
      dietaryRestrictions: [],
      priceRange: '',
      diningFrequency: ''
    },
    savedRestaurants: [],
    diningHistory: []
  });

  const updatePreferences = (newPreferences) => {
    setUser(prev => ({
      ...prev,
      preferences: { ...prev.preferences, ...newPreferences }
    }));
  };

  const saveRestaurant = (restaurant) => {
    setUser(prev => ({
      ...prev,
      savedRestaurants: [...prev.savedRestaurants, restaurant]
    }));
  };

  const addToDiningHistory = (restaurant) => {
    setUser(prev => ({
      ...prev,
      diningHistory: [restaurant, ...prev.diningHistory]
    }));
  };

  return (
    <UserContext.Provider value={{
      user,
      updatePreferences,
      saveRestaurant,
      addToDiningHistory
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}