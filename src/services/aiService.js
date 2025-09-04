import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateAIRecommendations(userPreferences, availableRestaurants) {
  try {
    const prompt = `Given the following user preferences and available restaurants, provide personalized recommendations:

User Preferences:
- Cuisines: ${userPreferences.cuisines?.join(', ') || 'No specific preference'}
- Ambiance: ${userPreferences.ambiance?.join(', ') || 'No specific preference'}
- Dietary Restrictions: ${userPreferences.dietaryRestrictions?.join(', ') || 'None'}
- Price Range: ${userPreferences.priceRange || 'Any'}
- Dining Frequency: ${userPreferences.diningFrequency || 'Not specified'}

Available Restaurants:
${availableRestaurants.map(r => 
  `- ${r.name} (${r.cuisine}, ${r.priceRange}, Rating: ${r.rating}, Ambiance: ${r.ambianceTags?.join(', ')})`
).join('\n')}

Please rank these restaurants from most to least suitable for this user and explain why each would be a good fit. Consider matching cuisine preferences, ambiance, dietary needs, and price range.

Respond with just the restaurant names in order of recommendation, separated by commas.`;

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    const recommendedOrder = response.choices[0].message.content
      .split(',')
      .map(name => name.trim())
      .filter(name => name);

    // Reorder restaurants based on AI recommendations
    const orderedRestaurants = [];
    
    recommendedOrder.forEach(name => {
      const restaurant = availableRestaurants.find(r => 
        r.name.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(r.name.toLowerCase())
      );
      if (restaurant && !orderedRestaurants.find(r => r.id === restaurant.id)) {
        orderedRestaurants.push(restaurant);
      }
    });

    // Add any remaining restaurants
    availableRestaurants.forEach(restaurant => {
      if (!orderedRestaurants.find(r => r.id === restaurant.id)) {
        orderedRestaurants.push(restaurant);
      }
    });

    return orderedRestaurants;
  } catch (error) {
    console.error('AI recommendation error:', error);
    // Return restaurants sorted by rating as fallback
    return [...availableRestaurants].sort((a, b) => b.rating - a.rating);
  }
}