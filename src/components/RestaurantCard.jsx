import React, { useState } from 'react';
import { Star, MapPin, Clock, DollarSign, Heart, ExternalLink } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function RestaurantCard({ restaurant, variant = 'default' }) {
  const [saved, setSaved] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [paidForDetails, setPaidForDetails] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSave = () => {
    setSaved(!saved);
  };

  const handleUnlockDetails = async () => {
    try {
      await createSession();
      setPaidForDetails(true);
      setShowDetails(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const isCompact = variant === 'compact';

  return (
    <div className={`card overflow-hidden hover:shadow-lg transition-shadow ${
      isCompact ? 'p-4' : 'p-0'
    }`}>
      {/* Restaurant image */}
      {!isCompact && (
        <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 relative">
          <button
            onClick={handleSave}
            className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
              saved ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-600 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>
      )}

      <div className={isCompact ? '' : 'p-6'}>
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-text truncate ${
              isCompact ? 'text-base' : 'text-lg'
            }`}>
              {restaurant.name}
            </h3>
            <p className="text-sm text-muted truncate">{restaurant.cuisine}</p>
          </div>
          
          {isCompact && (
            <button
              onClick={handleSave}
              className={`ml-2 p-1 rounded-full transition-colors ${
                saved ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        {/* Rating and price */}
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{restaurant.rating}</span>
            <span className="text-sm text-muted">({restaurant.reviewCount})</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-muted" />
            <span className="text-sm font-medium">{restaurant.priceRange}</span>
          </div>
        </div>

        {/* Location and status */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-muted" />
            <span className="text-sm text-muted truncate">{restaurant.address}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-muted" />
            <span className={`text-sm ${
              restaurant.isOpen ? 'text-green-600' : 'text-red-600'
            }`}>
              {restaurant.isOpen ? 'Open now' : 'Closed'}
            </span>
            {restaurant.isOpen && (
              <span className="text-sm text-muted">• Closes {restaurant.closingTime}</span>
            )}
          </div>
        </div>

        {/* Ambiance tags */}
        {restaurant.ambianceTags && restaurant.ambianceTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {restaurant.ambianceTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {restaurant.ambianceTags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{restaurant.ambianceTags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Premium details */}
        {showDetails && paidForDetails && (
          <div className="bg-gradient-to-r from-accent/5 to-primary/5 rounded-lg p-4 mb-4 animate-fade-in">
            <h4 className="font-medium text-text mb-2">Premium Insights</h4>
            <div className="space-y-2 text-sm">
              <p><strong>Best time to visit:</strong> {restaurant.bestTime || 'Weekday evenings'}</p>
              <p><strong>Signature dish:</strong> {restaurant.signatureDish || 'Chef\'s special'}</p>
              <p><strong>Average wait time:</strong> {restaurant.waitTime || '15-20 minutes'}</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2">
          <button className="btn-primary flex-1 text-sm py-2">
            <ExternalLink className="w-4 h-4 mr-1" />
            Reserve Table
          </button>
          
          {!paidForDetails && (
            <button
              onClick={handleUnlockDetails}
              className="btn-secondary text-sm py-2 px-3 whitespace-nowrap"
            >
              Unlock Details ($0.001)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;