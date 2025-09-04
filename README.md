# FlavorFindr

Discover your next favorite meal, tailored to your taste.

## Features

- **AI-Powered Recommendations**: Personalized restaurant suggestions based on your preferences
- **Niche Cuisine Filtering**: Find specific cuisines and unique dining experiences
- **Ambiance Matching**: Filter restaurants by desired atmosphere and vibe
- **Quick Reservations**: Streamlined booking and waitlist management
- **Premium Insights**: Unlock detailed restaurant information with micro-payments

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **Payments**: RainbowKit + Wagmi for Web3 integration
- **AI**: OpenAI API for personalized recommendations
- **State Management**: React Context API

## Getting Started

1. **Install dependencies**:
```bash
npm install --legacy-peer-deps
```

2. **Set up environment variables**:
```bash
cp .env.example .env
```
Add your OpenAI API key to enable AI recommendations.

3. **Start development server**:
```bash
npm run dev
```

4. **Build for production**:
```bash
npm run build
```

## Usage

1. **Onboarding**: Set your cuisine preferences, dietary restrictions, and ambiance preferences
2. **Search & Filter**: Use the advanced filters to find restaurants matching your criteria
3. **AI Recommendations**: Get personalized suggestions based on your profile
4. **Premium Features**: Connect your wallet to unlock detailed restaurant insights
5. **Save & Book**: Save favorite restaurants and make reservations

## Environment Variables

- `VITE_OPENAI_API_KEY`: OpenAI API key for AI recommendations
- `VITE_SUPABASE_URL`: Supabase URL (for future backend integration)
- `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key

## Business Model

- **Free Tier**: Basic search and recommendations
- **Premium Features**: Advanced filters, hidden gem alerts, and detailed insights via micro-transactions ($0.001)
- **Reservations**: Integration with restaurant booking platforms

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details