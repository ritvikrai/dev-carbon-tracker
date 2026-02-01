# Developer Carbon Tracker

Track and reduce the carbon footprint of your development activities.

## Features

- 🌍 Track cloud compute emissions
- 💻 Monitor local development impact
- 📊 Weekly/monthly carbon reports
- 🌱 Sustainability tips
- 🎯 Carbon reduction goals

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: OpenAI GPT-4o-mini
- **Styling**: Tailwind CSS
- **Storage**: File-based JSON

## Getting Started

```bash
npm install
cp .env.example .env  # Add your OPENAI_API_KEY
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/track` | Log development activity |
| GET | `/api/summary` | Get carbon summary |
| GET | `/api/factors` | Get emission factors |

## Demo Mode

Works without API key with predefined emission factors.

## License

MIT
