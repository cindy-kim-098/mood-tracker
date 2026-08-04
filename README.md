# MoodTracker 

## Features

- **Daily Mood Entry** - Log your mood, sleep hours, and stress levels quickly
- **Visual Dashboard** - See your emotional trends with interactive charts
- **AI Assistant** - Get personalized reflections and tips based on your data
- **Authentication** - Secure user accounts with Supabase Auth 


## Project Structure

```
mood-tracker/
├── app/
│   ├── auth/login/       # Login page
│   ├── chat/             # AI chat assistant
│   ├── dashboard/        # Main dashboard with charts
│   ├── mood-entry/       # Daily mood entry form
│   └── page.tsx          # Landing page
├── components/
│   ├── features/         # Feature-specific components
│   └── ui/               # Reusable UI components
├── lib/
│   ├── supabase/         # Supabase client configuration
│   └── types/            # TypeScript type definitions
└── public/               # Static assets
```

## Tech Stack

- **Next.js 15**
- **TypeScript** 
- **Tailwind CSS**
- **Supabase** 
- **OpenAI API** 
- **Radix UI** 

## Features Overview

### Mood Entry Form
The mood entry page (`/mood-entry`) allows users to:
- Select mood on a 1-10 scale with visual character
- Log sleep hours
- Track stress levels
- Optionally journal their day

### Dashboard
The dashboard (`/dashboard`) displays:
- Weekly mood trends with line charts
- Average stress levels with bar charts
- Interactive date navigation
- Exercise recommendations
- Timeframe selector (Day/Week/Month)

### AI Chat Assistant
The chat page (`/chat`) provides:
- Personalized mood analysis
- Interactive tests to understand triggers
- Real-time chat with AI assistant
- Mood trend visualization
- Recommendations based on patterns

## Database Schema

Create these tables in Supabase:

```sql
-- Mood entries table
CREATE TABLE mood_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  mood INTEGER CHECK (mood >= 1 AND mood <= 10),
  sleep_hours DECIMAL CHECK (sleep_hours >= 0 AND sleep_hours <= 24),
  stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
  journal TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE mood_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own entries"
  ON mood_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own entries"
  ON mood_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own entries"
  ON mood_entries FOR UPDATE
  USING (auth.uid() = user_id);
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Key Commands

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## UI Design

The app features a soft, friendly design with:
- **Pastel color gradients** for backgrounds
- **Rounded corners** on all interactive elements
- **Emoji characters** for mood visualization
- **Smooth animations** and transitions
- **Glass-morphism effects** on cards
- **Modern, clean typography**

## Authentication

Authentication is optional and can be implemented with:
- **Supabase Auth** (recommended)
- **Clerk** (alternative)

Users can continue as guests for demo purposes.

## API Integration

### OpenAI Integration

To enable the AI chatbot:
1. Get an OpenAI API key
2. Add it to `.env.local`
3. Implement API calls in chat component
4. Use GPT models for personalized responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is created for Catahacks.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for better mental health awareness
