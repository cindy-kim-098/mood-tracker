# MoodTracker 
## Quick demo project for Catalyst Hackathon 2026

## Features

- **Daily Mood Entry** - Log your mood, sleep hours, and stress levels quickly
- **Visual Dashboard** - See your emotional trends with interactive charts
- **AI Assistant** - Get personalized reflections and tips based on your data
- **Authentication** - Secure user accounts with Supabase Auth 


## Tech Stack

- **Next.js 15**
- **TypeScript** 
- **Tailwind CSS**
- **Supabase** 
- **OpenAI API** 
- **Radix UI** 

## Features Overview

### Mood Entry Form
- Select mood on a 1-10 scale with visual character
- Log sleep hours
- Track stress levels
- Optionally journal their day

### Dashboard
- Weekly mood trends with line charts
- Average stress levels with bar charts
- Interactive date navigation
- Exercise recommendations
- Timeframe selector (Day/Week/Month)

### AI Chat Assistant
- Personalized mood analysis
- Interactive tests to understand triggers
- Real-time chat with AI assistant
- Mood trend visualization
- Recommendations based on patterns

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## UI Design

The app features a soft, friendly design

## Authentication

Authentication is optional and can be implemented with:
- **Supabase Auth** (recommended)
- **Clerk** (alternative)

Users can continue as guests for demo purposes.

### OpenAI Integration

To enable the AI chatbot:
1. Get an OpenAI API key
2. Add it to `.env.local`
3. Implement API calls in chat component
4. Use GPT models for personalized responses

