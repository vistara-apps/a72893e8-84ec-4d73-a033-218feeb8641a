# Petamorph - AI-Powered Virtual Pets

Design, Nurture, and Compete with AI-Powered Virtual Pets on Telegram.

## Features

- **AI Pet Generation**: Instantly generate unique virtual pets with AI-powered images and personalities
- **Daily Pet Care**: Feed, play, and care for your pets to keep them happy
- **Community Challenges**: Participate in community-wide challenges and compete on leaderboards
- **Social Features**: View pet profiles, showcase pets, and interact with other users
- **Telegram Integration**: Full bot integration for seamless user experience

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **AI Services**: OpenAI GPT, Stability AI (Stable Diffusion)
- **Bot**: Telegram Bot API
- **Database**: PostgreSQL (production) / In-memory (development)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Telegram Bot Token (from BotFather)
- OpenAI API Key
- Stability AI API Key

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

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Fill in your API keys in `.env.local`:
```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
OPENAI_API_KEY=your_openai_api_key_here
STABILITY_API_KEY=your_stability_api_key_here
DATABASE_URL=your_database_url_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Setting up Telegram Bot

1. Go to Telegram and search for @BotFather
2. Send `/newbot` and follow the instructions
3. Copy the bot token and add it to your `.env.local`
4. Set up webhook (optional for development):
```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook?url=https://yourdomain.com/api/telegram/webhook"
```

## API Documentation

### Pet Generation
```
POST /api/pets/generate
Body: { "userId": "string" }
Response: Pet object with AI-generated image and personality
```

### Pet Care
```
POST /api/pets/{petId}/care
Body: { "action": "feed|play|clean", "userId": "string" }
Response: Updated pet data with happiness changes
```

### User Pets
```
GET /api/users/{userId}/pets
Response: Array of user's pets
```

### Active Challenges
```
GET /api/challenges/active
Response: Array of active community challenges
```

### Telegram Webhook
```
POST /api/telegram/webhook
Body: Telegram update object
Handles bot commands: /start, /createpet, /care, /challenges
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── pets/             # Pets management page
│   ├── challenges/       # Challenges page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── PetProfile.tsx   # Pet display component
│   ├── ChallengeCard.tsx # Challenge display component
│   └── AppShell.tsx     # App layout component
├── lib/                 # Utility functions
│   ├── types/          # TypeScript type definitions
│   ├── ai/             # AI service integrations
│   └── telegram.ts     # Telegram bot utilities
└── public/             # Static assets
```

## Business Model

**Freemium with Micro-transactions:**
- Core experience is free
- Optional purchases for premium pet designs, cosmetic items, and boosted participation
- Subscription option for advanced features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

