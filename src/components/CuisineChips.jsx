import React from 'react';

const cuisines = [
  'Italian', 'Mexican', 'Japanese', 'Chinese', 'Indian', 'Thai',
  'French', 'Mediterranean', 'American', 'Korean', 'Vietnamese',
  'Middle Eastern', 'Greek', 'Spanish', 'Ethiopian', 'Peruvian'
];

function CuisineChips({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {cuisines.map((cuisine) => (
        <button
          key={cuisine}
          type="button"
          onClick={() => onSelect(selected === cuisine ? '' : cuisine)}
          className={`px-3 py-1 rounded-full text-sm transition-colors ${
            selected === cuisine
              ? 'bg-accent text-white'
              : 'bg-surface text-text border border-border hover:border-accent'
          }`}
        >
          {cuisine}
        </button>
      ))}
    </div>
  );
}

export default CuisineChips;