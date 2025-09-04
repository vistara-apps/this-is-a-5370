import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchFilters from './components/SearchFilters';
import RestaurantGrid from './components/RestaurantGrid';
import OnboardingModal from './components/OnboardingModal';
import { RestaurantProvider } from './contexts/RestaurantContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <UserProvider>
      <RestaurantProvider>
        <div className="min-h-screen bg-bg">
          <Header onStartOnboarding={() => setShowOnboarding(true)} />
          
          <main>
            <Hero onGetStarted={() => setShowOnboarding(true)} />
            
            <section className="py-xl">
              <div className="container">
                <SearchFilters />
                <RestaurantGrid />
              </div>
            </section>
          </main>

          {showOnboarding && (
            <OnboardingModal onClose={() => setShowOnboarding(false)} />
          )}
        </div>
      </RestaurantProvider>
    </UserProvider>
  );
}

export default App;