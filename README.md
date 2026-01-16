# AI Meal Calorie Tracker

Type what you ate. AI estimates the calories. You move on with your day.

## Features

- 🍽️ **Natural language input** — Describe meals in plain English
- 🤖 **AI-powered estimation** — Get instant calorie estimates using Claude AI
- 📊 **Editable estimates** — Adjust calories before logging
- 📱 **Local-only storage** — All data stays in your browser
- 📅 **History tracking** — View past meals grouped by date
- 📤 **Data export** — Download your data as JSON

## Getting Started

### Prerequisites

- Node.js 18+ 
- An Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd 9-16-w3m-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

1. **Log a meal**: Type what you ate (e.g., "2 scrambled eggs and toast with butter")
2. **Review estimate**: See the AI's calorie estimate with a breakdown
3. **Adjust if needed**: Tap the calorie number to edit it
4. **Log it**: Click "Log Meal" to save
5. **Track your day**: Watch your daily total update

### Tips for Better Estimates

- Include quantities: "2 slices of pizza" vs "pizza"
- Mention cooking methods: "grilled chicken" vs "fried chicken"
- Include drinks: "coffee with cream and sugar"
- Be specific about portions: "large bowl of pasta" vs "pasta"

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514)
- **Storage:** Browser localStorage

## Privacy

All meal data is stored locally in your browser using localStorage. No data is sent to any server except:
- The meal description text (sent to Anthropic for estimation)

Your meal history, totals, and personal data never leave your device.

## Project Structure

```
src/
├── app/
│   ├── api/estimate/      # AI estimation API route
│   ├── history/           # History page
│   ├── settings/          # Settings page
│   └── page.tsx           # Today (home) page
├── components/            # Reusable UI components
├── contexts/              # React contexts (Toast)
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and helpers
└── types/                 # TypeScript type definitions
```

## Disclaimer

Calorie estimates are approximate and may be inaccurate. This app is not intended as medical or nutritional advice. Consult a healthcare professional for dietary guidance.

## License

MIT
