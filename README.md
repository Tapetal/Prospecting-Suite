# Prospecting Suite

A multi-platform, multi-niche lead finder and DM writer for cold outreach — built with React + TypeScript.

## Project Structure

```
src/
├── types/
│   └── index.ts          # All TypeScript interfaces and types
├── lib/
│   ├── data.ts           # Platform, niche, and qualifier data constants
│   └── claude.ts         # Anthropic API helper function
├── components/
│   ├── styles.ts         # Shared style objects
│   ├── SetupTab.tsx      # Platform / niche / location picker
│   ├── StrategyTab.tsx   # AI-generated strategy display
│   ├── DmTab.tsx         # AI-powered message writer
│   └── QualifyTab.tsx    # Weighted lead scoring checklist
├── App.tsx               # Root component and shared state
└── index.tsx             # React entry point
```

## Running locally

**Requirements:** Node.js 16+

```bash
# Install dependencies
npm install

# Start dev server (opens at http://localhost:3000)
npm start

# Build for production
npm run build
```

## Running on StackBlitz (no install)

1. Go to https://stackblitz.com/fork/react-ts
2. Delete the generated files
3. Copy the contents of each file from this project into the matching paths
4. It runs instantly in the browser

## Features

- **8 platforms** — Instagram, Facebook, LinkedIn, TikTok, Twitter/X, Google Maps, YouTube, WhatsApp
- **30+ niches** — restaurants, salons, clinics, law firms, and more. Plus a custom niche field
- **Unlimited locations** — local, national, or international markets
- **AI strategy generator** — tailored search tactics, niche pain points, and a weekly action plan
- **AI DM writer** — adapts tone and length per platform automatically
- **Lead qualifier** — weighted scoring checklist with platform-specific criteria

## Note on the Anthropic API

The `callClaude` function in `src/lib/claude.ts` calls `https://api.anthropic.com/v1/messages`.
This works inside Claude.ai artifacts natively. If running locally or on StackBlitz, you'll need
to add your API key to the request headers:

```ts
headers: {
  "Content-Type": "application/json",
  "x-api-key": "YOUR_API_KEY",
  "anthropic-version": "2023-06-01",
},
```

Never commit your API key to version control.
