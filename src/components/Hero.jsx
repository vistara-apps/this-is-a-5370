import React from 'react';
import { Search, Sparkles, MapPin } from 'lucide-react';

function Hero({ onGetStarted }) {
  return (
    <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-xl">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Recommendations</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-text mb-6 leading-tight">
            Discover your next
            <span className="text-accent block">favorite meal</span>
          </h1>

          <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed">
            Find restaurants tailored to your taste with AI-powered recommendations, 
            niche cuisine filters, and perfect ambiance matching.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-xl">
            <button
              onClick={onGetStarted}
              className="btn-primary text-lg px-8 py-3 rounded-lg flex items-center justify-center space-x-2"
            >
              <Search className="w-5 h-5" />
              <span>Get Personalized Recommendations</span>
            </button>
            
            <button className="btn-secondary text-lg px-8 py-3 rounded-lg flex items-center justify-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Browse Near Me</span>
            </button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-xl">
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-text mb-2">AI Recommendations</h3>
              <p className="text-muted text-sm">
                Personalized suggestions that learn your preferences over time
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-text mb-2">Niche Cuisine Finder</h3>
              <p className="text-muted text-sm">
                Find specific dishes and unique culinary experiences
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-text mb-2">Ambiance Matching</h3>
              <p className="text-muted text-sm">
                Filter by vibe, atmosphere, and dining experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;