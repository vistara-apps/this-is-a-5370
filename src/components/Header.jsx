import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { MapPin, User } from 'lucide-react';

function Header({ onStartOnboarding }) {
  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold text-text">FlavorFindr</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-text hover:text-accent transition-colors">
              Discover
            </a>
            <a href="#" className="text-text hover:text-accent transition-colors">
              Saved
            </a>
            <a href="#" className="text-text hover:text-accent transition-colors">
              Reservations
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onStartOnboarding}
              className="btn-ghost hidden sm:flex items-center space-x-1"
            >
              <User className="w-4 h-4" />
              <span className="text-sm">Preferences</span>
            </button>
            
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;