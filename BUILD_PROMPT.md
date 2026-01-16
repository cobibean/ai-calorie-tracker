# Agent Build Prompt — AI Meal Calorie Tracker

## Your Mission

Build a complete AI-powered calorie tracking web application from scratch. The app allows users to type what they ate in plain English, get an AI calorie estimate, and log meals with a running daily total. All data is stored locally in the browser (no database).

**Read `IMPLEMENTATION_PLAN.md` in this directory for the complete 5-phase implementation guide.** Execute all 5 phases in sequence, completing each phase's acceptance criteria before moving to the next.

---

## Quick Context

**What you're building:**
A minimal, calm calorie tracker where users type meals like "Chicken burrito with rice and cheese" and get an instant AI estimate. One number, no fuss, no accounts.

**Tech Stack:**
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Anthropic Claude API (`claude-sonnet-4-20250514`)
- Browser localStorage (no database)

**Core Flow:**
1. User types meal description
2. Clicks "Estimate Calories"
3. AI returns estimate + breakdown
4. User can adjust calories
5. User clicks "Log Meal"
6. Meal appears in today's list with running total

---

## Build Instructions

### Step 1: Initialize Project

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
npm install @anthropic-ai/sdk uuid
npm install -D @types/uuid
```

Create `.env.local`:
```
ANTHROPIC_API_KEY=your_api_key_here
```

### Step 2: Execute All 5 Phases

Follow `IMPLEMENTATION_PLAN.md` exactly. The phases are:

1. **Phase 1:** Project setup, Tailwind theming, UI skeleton for Today view, all component scaffolds
2. **Phase 2:** TypeScript types, localStorage utilities, `useMeals` hook, data persistence
3. **Phase 3:** Anthropic API route, `useEstimate` hook, full estimation→logging flow
4. **Phase 4:** History page, Settings page, navigation with active states, data export
5. **Phase 5:** Responsive polish, accessibility, error edge cases, toast notifications, final QA

**Complete each phase's acceptance criteria before proceeding.**

---

## Critical Implementation Details

### Design Requirements

Create a distinctive, non-generic aesthetic. **Avoid** the typical "AI slop" look (Inter font, purple gradients, white backgrounds).

**Suggested aesthetic direction:**
- **Font:** Use something distinctive like "Outfit", "Space Grotesk", "DM Sans", or "Sora" from Google Fonts
- **Colors:** Warm, calm palette. Example:
  - Background: warm off-white `#FEFCF9` (light) or charcoal `#1A1A1A` (dark)
  - Primary accent: terracotta `#C4673D` or sage `#7D9B76`
  - Text: charcoal `#2D2D2D` or cream `#F5F2ED`
- **Vibe:** Calm, minimal, opinionated. Not clinical, not playful. Think "premium notes app."

### API Route Implementation

The API route at `/api/estimate/route.ts` must use this exact system prompt:

```
You are a calorie estimation assistant. Your job is to estimate calories for meals described in plain English.

Rules:
1. Always return valid JSON matching this exact schema:
{
  "calories": number or null,
  "confidence": "low" | "medium" | "high",
  "confidenceLabel": "Estimate" | "Low Confidence" | "Good Estimate",
  "breakdown": string[],
  "notes": string
}

2. If the description is too vague (e.g., "lunch", "some food", "a snack"), return:
{
  "calories": null,
  "confidence": "low",
  "confidenceLabel": "Low Confidence",
  "breakdown": ["Not enough detail to estimate"],
  "notes": "Please add what foods and rough amounts (e.g., '2 slices of pepperoni pizza')"
}

3. For valid descriptions:
- Estimate total calories as a single number
- Include 2-4 breakdown items explaining assumptions
- Assume typical restaurant/home portions unless specified
- When quantities are ambiguous, use reasonable defaults (e.g., "pizza" = 2 slices)
- Include drinks if mentioned

4. Keep responses factual and brief. No health advice, no judgment, no coaching.

5. Confidence levels:
- "high" / "Good Estimate": specific foods with quantities
- "medium" / "Estimate": common foods, typical portions assumed
- "low" / "Low Confidence": vague or unusual items
```

### localStorage Keys

Use `meals:v1` as the storage key. Meal objects must match this shape:

```typescript
interface Meal {
  id: string;
  date: string; // "YYYY-MM-DD"
  timestamp: number;
  inputText: string;
  calories: number;
  breakdown: string[];
  confidenceLabel: "Estimate" | "Low Confidence" | "Good Estimate";
}
```

### Key UI Elements

**Today View:**
- Large calorie total at top
- Input with placeholder "Type what you ate…"
- Helper text: "Try: '2 scrambled eggs and toast'"
- Estimate result card with editable calories
- Meal list with delete functionality
- Empty state: "No meals logged today."

**History View:**
- Dates grouped newest-first
- Each date shows total + expandable meal list
- "Today" badge on current date

**Settings View:**
- "Clear All Data" with confirmation dialog
- "Export as JSON" button
- AI disclaimer text

**Navigation:**
- Three items: Today, History, Settings
- Active state highlighting
- Bottom bar on mobile, adapt for desktop

---

## File Structure (Final)

```
src/
├── app/
│   ├── api/estimate/route.ts
│   ├── history/page.tsx
│   ├── settings/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── MealInput.tsx
│   ├── MealCard.tsx
│   ├── EstimateResult.tsx
│   ├── CalorieTotal.tsx
│   ├── ErrorMessage.tsx
│   ├── LoadingSpinner.tsx
│   ├── DateSection.tsx
│   ├── ConfirmDialog.tsx
│   └── Toast.tsx
├── hooks/
│   ├── useMeals.ts
│   ├── useEstimate.ts
│   └── useToast.ts
├── lib/
│   ├── api.ts
│   ├── constants.ts
│   ├── dateUtils.ts
│   ├── storage.ts
│   ├── calorieUtils.ts
│   └── generateId.ts
└── types/
    └── index.ts
```

---

## Verification Checklist

Before considering the build complete, verify:

- [ ] `npm run dev` starts without errors
- [ ] Can type a meal and get AI estimate
- [ ] Can adjust calories before logging
- [ ] Logged meals appear in list with correct total
- [ ] Data persists after page refresh
- [ ] Delete meal works and updates total
- [ ] History page shows past days grouped correctly
- [ ] Settings: Clear Data works with confirmation
- [ ] Settings: Export JSON downloads valid file
- [ ] Mobile responsive (test at 375px width)
- [ ] All three nav items work with active states
- [ ] Error states display for API failures
- [ ] Vague inputs (e.g., "lunch") get appropriate response
- [ ] No console errors during normal usage

---

## Notes

- Reference `IMPLEMENTATION_PLAN.md` for detailed implementation specs for each component, hook, and utility
- Reference `PRD.md` for product context if needed
- Use modern React patterns (hooks, functional components)
- Prefer simple solutions over over-engineering
- The app should feel calm and opinionated, not bloated

**Start building. Good luck.**
