import React from 'react';

const ambianceTags = [
  'Romantic', 'Family-friendly', 'Quiet', 'Lively', 'Casual',
  'Upscale', 'Outdoor seating', 'Live music', 'Sports bar',
  'Date night', 'Business dining', 'Pet-friendly', 'Late night',
  'Brunch spot', 'Happy hour', 'Rooftop'
];

function AmbianceTags({ selected = [], onSelect }) {
  const toggleTag = (tag) => {
    const newSelected = selected.includes(tag)
      ? selected.filter(t => t !== tag)
      : [...selected, tag];
    onSelect(newSelected);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {ambianceTags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => toggleTag(tag)}
          className={`px-3 py-1 rounded-full text-sm transition-colors ${
            selected.includes(tag)
              ? 'bg-primary text-white'
              : 'bg-surface text-text border border-border hover:border-primary'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

export default AmbianceTags;