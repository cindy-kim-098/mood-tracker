# CATAHACKS

#Project overview
Use this guide to build a web app where users can check their mental health status by tracking their sleep, mood, schedule, and wellbeing.
Use this guide to build a web app that helps users understand and reflect on their emotional and mental well-being. Users can log their mood, sleep quality, and stress levels. The app visualizes their emotional trends and provides reflections or encouragements to promote self-awareness.

# Feature requirements 
- We will use Next.js, Tailwind CSS, Supabase, and OpenAI API.
- Create a daily mood entry form for users to log mood, sleep hours, and stress level.
- Users can rate their mood, track hours of their sleep, and also journal their day.
- Store all user entries in a Supabase database and display data in an interactive chart.
- Implement a chatbot assistant that analyzes mood logs and offers personalized reflections or tips.
- Build a dashboard page showing weekly mood trends, average sleep, and stress correlation.
- Add authentication using Clerk or Supabase Auth to allow multiple users.
- Use clean UI animations for logging and graph transitions.


# Relevant docs


#Current File Structure
catahacks-mood-tracker/
│
└── mood-tracker/
    ├── app/
    │   ├── auth/
    │   │   └── login/
    │   ├── chat/
    │   ├── dashboard/
    │   ├── mood-entry/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    │
    ├── components/
    │   ├── features/
    │   └── ui/
    │       ├── button.tsx
    │       ├── calendar.tsx
    │       ├── card.tsx
    │       ├── checkbox.tsx
    │       ├── dialog.tsx
    │       ├── dropdown-menu.tsx
    │       ├── input.tsx
    │       ├── label.tsx
    │       ├── select.tsx
    │       └── textarea.tsx
    │
    ├── lib/
    │   ├── hooks/
    │   ├── supabase/
    │   ├── types/
    │   └── utils.ts
    │
    ├── public/
    │   ├── file.svg
    │   ├── globe.svg
    │   ├── next.svg
    │   ├── vercel.svg
    │   └── window.svg
    │
    ├── requirements/
    │   └── frontend_instructions.md
    │
    ├── node_modules/
    ├── .gitignore
    ├── components.json
    ├── eslint.config.mjs
    ├── next-env.d.ts
    ├── next.config.ts
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    ├── README.md
    └── tsconfig.json

    
#Rules
- All new components should go into /components and should be named like example-component.tsx unless otherwise specified
- All new pages go in / app