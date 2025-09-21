# Petamorph 🐾

Design, Nurture, and Compete with AI-Powered Virtual Pets on Telegram.

## Overview

Petamorph is a Telegram bot that allows users to generate unique AI pets, care for them daily, and participate in community challenges. Built as a Base Mini App with Next.js, it combines AI-powered pet generation with gamified pet care mechanics.

## Features

### Core Features
- **AI Pet Generation**: Instantly generate unique virtual pets using AI image generation and personality creation
- **Daily Pet Care**: Simplified daily routine with feeding, playing, and cleaning mechanics
- **Community Challenges**: Participate in bot-managed challenges with leaderboards and rewards
- **Social Features**: View pet profiles, showcase pets, and engage in social interactions

### Technical Features
- **Base Mini App**: Web app that can be embedded in Telegram
- **AI Integration**: Stable Diffusion for images, OpenAI GPT for personalities
- **Real-time Updates**: Telegram webhook integration
- **Responsive Design**: Mobile-first UI with dark theme

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **UI Components**: Radix UI, Lucide Icons
- **AI Services**: Stable Diffusion API, OpenAI GPT-4
- **Blockchain**: Base Chain (for future on-chain features)
- **Deployment**: Telegram Mini App

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Telegram Bot Token (from BotFather)
- API Keys for AI services

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd petamorph
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:
```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
STABILITY_API_KEY=your_stability_api_key
OPENAI_API_KEY=your_openai_api_key
BASE_RPC_URL=https://mainnet.base.org
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) to view the app.

### Telegram Bot Setup

1. Create a bot with [BotFather](https://t.me/botfather)
2. Set up webhook (replace with your domain):
```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
  -d "url=https://yourdomain.com/api/webhook"
```

## API Documentation

### Telegram Webhook

**Endpoint**: `POST /api/webhook`

Handles incoming Telegram updates including messages and callback queries.

**Commands**:
- `/start` - Welcome message and instructions
- `/createpet` - Generate a new AI pet
- `/care` - Show pet care menu
- `/challenges` - View active challenges
- `/mypets` - List user's pets

### AI Services Integration

#### Stable Diffusion API
- **Purpose**: Generate unique pet images
- **Endpoint**: `https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image`
- **Parameters**: Custom prompts for pet generation

#### OpenAI GPT-4
- **Purpose**: Generate pet personalities, backstories, and traits
- **Model**: `gpt-4`
- **Function Calling**: Structured pet data generation

### Data Models

#### User
```typescript
{
  userId: string;        // Telegram ID
  petIds: string[];      // Array of pet IDs
  creationDate: Date;
}
```

#### Pet
```typescript
{
  petId: string;
  ownerUserId: string;
  name: string;
  description: string;
  imageUrl: string;
  traits: string[];
  personality: string;
  creationDate: Date;
  lastFed: Date;
  happinessLevel: number; // 0-100
}
```

#### Challenge
```typescript
{
  challengeId: string;
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
  goalType: 'feeding' | 'playing' | 'happiness';
  goalValue: number;
  participants: string[]; // Pet IDs
  leaderboard: Array<{
    petId: string;
    score: number;
    rank: number;
  }>;
}
```

## User Flows

### 1. User Onboarding & Pet Creation
1. User initiates conversation with bot via Telegram
2. Bot provides welcome message and instructions
3. User sends `/createpet` command
4. Bot generates AI pet (image + personality)
5. User can name their new pet

### 2. Daily Pet Care
1. User sends `/care` command
2. Bot shows available actions (Feed, Play, Clean)
3. User selects action via inline keyboard
4. Bot updates pet stats and provides feedback

### 3. Challenge Participation
1. Bot announces active challenges
2. User clicks "Join Challenge" button
3. Bot links user's pet to challenge
4. Daily care actions contribute to challenge progress
5. Leaderboards update in real-time

## Business Model

### Freemium with Micro-transactions
- **Core Experience**: Free pet creation and basic care
- **Premium Features**:
  - Advanced pet designs ($0.99-$2.99)
  - Cosmetic items (accessories, backgrounds)
  - Exclusive challenges and events
  - Increased pet slots (up to 10 pets)

### Revenue Streams
- One-time purchases for premium content
- Subscription for advanced features ($4.99/month)
- Community challenge entry fees
- Sponsored events and partnerships

## Deployment

### Environment Variables
```env
TELEGRAM_BOT_TOKEN=your_bot_token
STABILITY_API_KEY=your_stability_key
OPENAI_API_KEY=your_openai_key
BASE_RPC_URL=https://mainnet.base.org
```

### Build & Deploy
```bash
npm run build
npm start
```

### Telegram Mini App Setup
1. Configure bot with Mini App support
2. Set webhook URL to your deployed app
3. Add Mini App to bot menu

## Development

### Project Structure
```
├── app/                    # Next.js app directory
│   ├── api/webhook/       # Telegram webhook handler
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── app-shell.tsx     # Main app layout
│   ├── pet-profile.tsx   # Pet display component
│   └── challenge-card.tsx # Challenge display component
├── lib/                   # Utility functions
│   ├── api.ts            # External API clients
│   ├── store.ts          # Data storage (in-memory)
│   └── utils.ts          # Helper functions
└── types/                 # TypeScript type definitions
    └── index.ts          # Main type definitions
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact the development team or create an issue in the repository.

