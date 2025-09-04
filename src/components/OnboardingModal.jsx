import React, { useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import CuisineChips from './CuisineChips';
import AmbianceTags from './AmbianceTags';

function OnboardingModal({ onClose }) {
  const [step, setStep] = useState(1);
  const { updatePreferences } = useUser();
  const [preferences, setPreferences] = useState({
    cuisines: [],
    ambiance: [],
    dietaryRestrictions: [],
    priceRange: '',
    diningFrequency: ''
  });

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 
    'Keto', 'Paleo', 'Halal', 'Kosher', 'No restrictions'
  ];

  const diningFrequencies = [
    'Daily', 'Few times a week', 'Weekly', 'Few times a month', 'Monthly', 'Rarely'
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      updatePreferences(preferences);
      onClose();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updatePreference = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-dialog w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-text">
              Personalize Your Experience
            </h2>
            <p className="text-sm text-muted mt-1">
              Step {step} of 4 - Help us find your perfect restaurants
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="px-6 py-4">
          <div className="bg-border rounded-full h-2">
            <div
              className="bg-primary rounded-full h-2 transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text mb-2">
                  What cuisines do you love?
                </h3>
                <p className="text-muted mb-4">
                  Select all your favorite types of cuisine
                </p>
                <CuisineChips
                  selected={preferences.cuisines}
                  onSelect={(cuisine) => {
                    const newCuisines = preferences.cuisines.includes(cuisine)
                      ? preferences.cuisines.filter(c => c !== cuisine)
                      : [...preferences.cuisines, cuisine];
                    updatePreference('cuisines', newCuisines);
                  }}
                  multiSelect={true}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text mb-2">
                  What's your ideal dining ambiance?
                </h3>
                <p className="text-muted mb-4">
                  Choose the atmospheres you enjoy most
                </p>
                <AmbianceTags
                  selected={preferences.ambiance}
                  onSelect={(ambiance) => updatePreference('ambiance', ambiance)}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text mb-2">
                  Any dietary preferences?
                </h3>
                <p className="text-muted mb-4">
                  Help us filter restaurants that accommodate your needs
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {dietaryOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        const newRestrictions = preferences.dietaryRestrictions.includes(option)
                          ? preferences.dietaryRestrictions.filter(r => r !== option)
                          : [...preferences.dietaryRestrictions, option];
                        updatePreference('dietaryRestrictions', newRestrictions);
                      }}
                      className={`p-3 rounded-lg border text-sm transition-colors ${
                        preferences.dietaryRestrictions.includes(option)
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface text-text border-border hover:border-primary'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text mb-2">
                  Final details
                </h3>
                <p className="text-muted mb-6">
                  Tell us about your dining habits and budget
                </p>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text mb-3">
                      How often do you dine out?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {diningFrequencies.map((freq) => (
                        <button
                          key={freq}
                          onClick={() => updatePreference('diningFrequency', freq)}
                          className={`p-2 rounded-lg border text-sm transition-colors ${
                            preferences.diningFrequency === freq
                              ? 'bg-primary text-white border-primary'
                              : 'bg-surface text-text border-border hover:border-primary'
                          }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-3">
                      Typical budget per person
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                      {['$', '$$', '$$$', '$$$$'].map((price) => (
                        <button
                          key={price}
                          onClick={() => updatePreference('priceRange', price)}
                          className={`p-3 rounded-lg border transition-colors ${
                            preferences.priceRange === price
                              ? 'bg-primary text-white border-primary'
                              : 'bg-surface text-text border-border hover:border-primary'
                          }`}
                        >
                          {price}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-border">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`btn-ghost flex items-center space-x-1 ${
              step === 1 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            className="btn-primary flex items-center space-x-1"
          >
            <span>{step === 4 ? 'Complete Setup' : 'Next'}</span>
            {step < 4 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingModal;