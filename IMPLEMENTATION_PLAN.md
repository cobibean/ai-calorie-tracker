# AI Meal Calorie Tracker — Implementation Plan

## Overview

This document outlines a 5-phase implementation plan for the AI Meal Calorie Tracker web app. Each phase is self-contained with explicit requirements, file structures, and acceptance criteria.

**Tech Stack:**
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **AI:** Anthropic Claude API
- **Storage:** Browser localStorage
- **Language:** TypeScript

---

## Phase 1: Project Initialization & UI Skeleton

### Objective
Set up the Next.js project with all dependencies and create the static UI skeleton for the Today view.

### Tasks

#### 1.1 Initialize Project
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

#### 1.2 Install Dependencies
```bash
npm install @anthropic-ai/sdk uuid
npm install -D @types/uuid
```

#### 1.3 Create Environment File
Create `.env.local` with:
```
ANTHROPIC_API_KEY=your_api_key_here
```

Add `.env.local` to `.gitignore` if not already present.

#### 1.4 Define Color Scheme & Typography
Update `tailwind.config.ts` with custom theme:
```typescript
// Custom colors:
// - Background: warm off-white (#FEFCF9) or dark (#1A1A1A)
// - Primary accent: warm terracotta (#C4673D)
// - Text: charcoal (#2D2D2D) or cream (#F5F2ED)
// - Success: sage green (#7D9B76)
// - Muted: warm gray (#8A8680)

// Font: Use a distinctive font like "Outfit" or "DM Sans" from Google Fonts
```

#### 1.5 Create Global Styles
Update `src/app/globals.css`:
- Import Google Font (e.g., Outfit)
- Set base body styles
- Add smooth scrolling
- Define CSS custom properties for colors

#### 1.6 Create Layout Component
Update `src/app/layout.tsx`:
- Apply font family
- Set up metadata (title: "Calorie Tracker", description)
- Add viewport meta for mobile

#### 1.7 Create Today View Page
Create `src/app/page.tsx` with static UI:

**Header Section:**
- Display "Today" as page title
- Display current date (e.g., "Friday, Jan 16")

**Total Calories Display:**
- Large prominent number showing "0" (placeholder)
- Label: "calories today"

**Meal Input Section:**
- Text input with placeholder: "Type what you ate…"
- Helper text below: "Try: '2 scrambled eggs and toast'"
- Button: "Estimate Calories" (disabled state when input empty)

**Results Panel (hidden by default, show with placeholder data for testing):**
- Estimated calories number (large, editable input)
- Confidence label badge: "Estimate"
- Breakdown list (bullet points)
- Two buttons: "Log Meal" and "Try Again"

**Meal List Section:**
- Empty state: "No meals logged today."
- Placeholder meal item structure:
  - Meal description text
  - Calorie count
  - Delete button (trash icon)

#### 1.8 Create Navigation Component
Create `src/components/Navigation.tsx`:
- Bottom navigation bar (mobile) or side nav (desktop)
- Three items: Today (home icon), History (calendar icon), Settings (gear icon)
- Active state styling

#### 1.9 Create Reusable Components
Create these component files with basic structure:

`src/components/MealInput.tsx`:
- Text input with submit button
- Loading state support
- Props: onSubmit, isLoading, disabled

`src/components/MealCard.tsx`:
- Displays single meal entry
- Props: meal object, onDelete callback

`src/components/EstimateResult.tsx`:
- Shows AI estimation result
- Editable calorie input
- Props: estimate data, onAccept, onRetry, onCaloriesChange

`src/components/CalorieTotal.tsx`:
- Large calorie number display
- Props: total number

### File Structure After Phase 1
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── MealInput.tsx
│   ├── MealCard.tsx
│   ├── EstimateResult.tsx
│   └── CalorieTotal.tsx
```

### Acceptance Criteria
- [ ] Project runs with `npm run dev` without errors
- [ ] Today view displays with all UI sections visible
- [ ] Navigation shows 3 items with Today as active
- [ ] Input field is functional (accepts text)
- [ ] Responsive layout works on mobile (375px) and desktop (1024px+)
- [ ] Custom font and color scheme applied
- [ ] All components render without TypeScript errors

---

## Phase 2: Data Layer & Local Storage

### Objective
Implement the complete data layer with TypeScript types, localStorage utilities, and React hooks for state management.

### Tasks

#### 2.1 Define TypeScript Types
Create `src/types/index.ts`:

```typescript
export interface Meal {
  id: string;
  date: string; // Format: "YYYY-MM-DD"
  timestamp: number; // Unix timestamp in milliseconds
  inputText: string; // Original user input
  calories: number;
  breakdown: string[]; // AI-generated breakdown items
  confidenceLabel: "Estimate" | "Low Confidence" | "Good Estimate";
}

export interface AIEstimateResponse {
  calories: number | null;
  confidence: "low" | "medium" | "high";
  confidenceLabel: string;
  breakdown: string[];
  notes: string;
}

export interface EstimateState {
  isLoading: boolean;
  result: AIEstimateResponse | null;
  error: string | null;
}
```

#### 2.2 Create Storage Constants
Create `src/lib/constants.ts`:

```typescript
export const STORAGE_KEYS = {
  MEALS: "meals:v1",
} as const;

export const DATE_FORMAT = {
  STORAGE: "YYYY-MM-DD", // For grouping
  DISPLAY: "MMM D, YYYY", // For UI display
} as const;
```

#### 2.3 Create Date Utilities
Create `src/lib/dateUtils.ts`:

```typescript
// Function: getTodayDateString()
// Returns: string in "YYYY-MM-DD" format
// Example: "2026-01-16"

// Function: formatDateForDisplay(dateString: string)
// Input: "2026-01-16"
// Returns: "Jan 16, 2026"

// Function: formatDayHeader(dateString: string)
// Input: "2026-01-16"
// Returns: "Friday, January 16" (for Today view header)

// Function: isToday(dateString: string)
// Returns: boolean
```

#### 2.4 Create Storage Utilities
Create `src/lib/storage.ts`:

```typescript
import { Meal } from "@/types";
import { STORAGE_KEYS } from "./constants";

// Function: getMeals()
// Returns: Meal[] (all meals from localStorage, or empty array)
// Handle: JSON parse errors, return empty array on failure

// Function: saveMeals(meals: Meal[])
// Saves entire meals array to localStorage
// Handle: Storage quota errors

// Function: addMeal(meal: Meal)
// Adds single meal to existing array
// Returns: updated Meal[]

// Function: deleteMeal(id: string)
// Removes meal by ID
// Returns: updated Meal[]

// Function: updateMeal(id: string, updates: Partial<Meal>)
// Updates specific meal fields
// Returns: updated Meal[]

// Function: clearAllMeals()
// Removes all meal data from localStorage

// Function: getMealsByDate(dateString: string)
// Returns: Meal[] filtered by date

// Function: getTodayMeals()
// Returns: Meal[] for current date only

// Function: getMealsGroupedByDate()
// Returns: Map<string, Meal[]> grouped by date string
// Sorted by date descending (newest first)
```

#### 2.5 Create Calorie Calculation Utilities
Create `src/lib/calorieUtils.ts`:

```typescript
// Function: calculateTotalCalories(meals: Meal[])
// Returns: number (sum of all meal calories)

// Function: calculateTodayTotal(meals: Meal[])
// Returns: number (sum of today's meals only)
```

#### 2.6 Create Custom React Hook for Meals
Create `src/hooks/useMeals.ts`:

```typescript
import { useState, useEffect, useCallback } from "react";
import { Meal } from "@/types";
import * as storage from "@/lib/storage";
import { calculateTodayTotal } from "@/lib/calorieUtils";
import { getTodayDateString } from "@/lib/dateUtils";

// Hook: useMeals()
// Returns: {
//   meals: Meal[] - all meals
//   todayMeals: Meal[] - filtered to today only
//   todayTotal: number - sum of today's calories
//   mealsByDate: Map<string, Meal[]> - grouped for history
//   addMeal: (meal: Omit<Meal, "id" | "timestamp">) => void
//   deleteMeal: (id: string) => void
//   updateMeal: (id: string, updates: Partial<Meal>) => void
//   clearAll: () => void
//   isLoading: boolean - true during initial load
// }

// Implementation notes:
// - Load meals from localStorage on mount
// - Update state and localStorage on any change
// - Memoize derived values (todayMeals, todayTotal, mealsByDate)
// - Handle SSR by checking typeof window !== "undefined"
```

#### 2.7 Create UUID Generator Utility
Create `src/lib/generateId.ts`:

```typescript
import { v4 as uuidv4 } from "uuid";

export function generateMealId(): string {
  return uuidv4();
}
```

#### 2.8 Update Components to Use Real Data
Update `src/app/page.tsx`:
- Import and use `useMeals` hook
- Pass real data to CalorieTotal component
- Map todayMeals to MealCard components
- Implement deleteMeal functionality
- Show/hide empty state based on meal count

Update `src/components/MealCard.tsx`:
- Accept `meal: Meal` prop
- Accept `onDelete: (id: string) => void` prop
- Display meal.inputText, meal.calories
- Call onDelete with meal.id on delete button click

Update `src/components/CalorieTotal.tsx`:
- Accept `total: number` prop
- Display formatted number (with commas for thousands)

### File Structure After Phase 2
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── MealInput.tsx
│   ├── MealCard.tsx
│   ├── EstimateResult.tsx
│   └── CalorieTotal.tsx
├── hooks/
│   └── useMeals.ts
├── lib/
│   ├── constants.ts
│   ├── dateUtils.ts
│   ├── storage.ts
│   ├── calorieUtils.ts
│   └── generateId.ts
└── types/
    └── index.ts
```

### Acceptance Criteria
- [ ] All TypeScript types compile without errors
- [ ] Meals persist in localStorage across page refreshes
- [ ] Adding a meal (hardcoded for now) updates the list and total
- [ ] Deleting a meal removes it and updates the total
- [ ] Today's total calculates correctly
- [ ] Empty state shows when no meals exist
- [ ] Console shows no localStorage errors
- [ ] useMeals hook handles SSR without hydration errors

---

## Phase 3: AI Integration & Estimation Flow

### Objective
Implement the Anthropic API integration for calorie estimation with full request/response handling, error states, and the estimate-to-log flow.

### Tasks

#### 3.1 Create API Route for Calorie Estimation
Create `src/app/api/estimate/route.ts`:

```typescript
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { AIEstimateResponse } from "@/types";

// POST handler
// Request body: { mealDescription: string }
// Response: AIEstimateResponse

// Implementation:
// 1. Validate request body has mealDescription
// 2. Initialize Anthropic client with API key from env
// 3. Create message with system prompt and user message
// 4. Parse JSON response from Claude
// 5. Return structured response

// System Prompt (exact text):
const SYSTEM_PROMPT = `You are a calorie estimation assistant. Your job is to estimate calories for meals described in plain English.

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
- "low" / "Low Confidence": vague or unusual items`;

// User message template:
// `Estimate the calories for this meal: "${mealDescription}"`

// Error handling:
// - 400 if mealDescription missing or empty
// - 500 if Anthropic API fails (with user-friendly message)
// - 500 if response parsing fails

// Claude model to use: "claude-sonnet-4-20250514"
// Max tokens: 500
```

#### 3.2 Create API Client Utility
Create `src/lib/api.ts`:

```typescript
import { AIEstimateResponse } from "@/types";

// Function: estimateCalories(mealDescription: string)
// Returns: Promise<AIEstimateResponse>
// Throws: Error with user-friendly message on failure

// Implementation:
// 1. POST to /api/estimate with { mealDescription }
// 2. Handle non-OK responses
// 3. Parse and return JSON response

export async function estimateCalories(
  mealDescription: string
): Promise<AIEstimateResponse> {
  const response = await fetch("/api/estimate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mealDescription }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Failed to estimate calories. Try again.");
  }

  return response.json();
}
```

#### 3.3 Create Estimation Hook
Create `src/hooks/useEstimate.ts`:

```typescript
import { useState, useCallback } from "react";
import { AIEstimateResponse, EstimateState } from "@/types";
import { estimateCalories } from "@/lib/api";

// Hook: useEstimate()
// Returns: {
//   state: EstimateState
//   estimate: (mealDescription: string) => Promise<void>
//   updateCalories: (calories: number) => void
//   reset: () => void
// }

// State management:
// - isLoading: true during API call
// - result: AIEstimateResponse when successful
// - error: string when failed

// estimate function:
// 1. Set isLoading true, clear previous error
// 2. Call API
// 3. Set result on success, error on failure
// 4. Set isLoading false

// updateCalories function:
// - Updates result.calories without re-fetching
// - Used when user manually adjusts the number

// reset function:
// - Clears state back to initial (no result, no error, not loading)
```

#### 3.4 Update MealInput Component
Update `src/components/MealInput.tsx`:

```typescript
interface MealInputProps {
  onSubmit: (mealDescription: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

// Implementation:
// - Controlled input with local state for text
// - Submit button disabled when: empty input, isLoading, or disabled prop
// - On submit: call onSubmit prop, don't clear input (user might want to retry)
// - Show loading spinner/state on button when isLoading
// - Helper text below input: "Try: '2 scrambled eggs and toast'"
```

#### 3.5 Update EstimateResult Component
Update `src/components/EstimateResult.tsx`:

```typescript
interface EstimateResultProps {
  result: AIEstimateResponse;
  mealDescription: string;
  onAccept: (calories: number) => void;
  onRetry: () => void;
  onCaloriesChange: (calories: number) => void;
}

// Implementation:
// - Display large editable calorie number (input type="number")
// - Confidence badge with appropriate color:
//   - "Good Estimate": green
//   - "Estimate": amber/yellow
//   - "Low Confidence": red/orange
// - Breakdown as bullet list
// - Notes text (small, muted)
// - "Log Meal" button (primary) - calls onAccept with current calories
// - "Try Again" button (secondary) - calls onRetry

// Handle null calories case:
// - Show message: "Couldn't estimate this meal"
// - Disable "Log Meal" button
// - Show "Try Again" prominently
```

#### 3.6 Create Error Display Component
Create `src/components/ErrorMessage.tsx`:

```typescript
interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// Implementation:
// - Red/warning styled container
// - Error message text
// - Optional "Try Again" button
```

#### 3.7 Update Today Page with Full Estimation Flow
Update `src/app/page.tsx`:

```typescript
// State management:
// - Use useMeals hook for meal data
// - Use useEstimate hook for AI estimation
// - Track current input text in local state

// Flow implementation:

// 1. User types meal description
//    - Update local input state

// 2. User clicks "Estimate Calories"
//    - Call estimate(inputText) from useEstimate hook
//    - Show loading state

// 3. Estimation succeeds
//    - Show EstimateResult component with result
//    - Hide MealInput (or keep visible but disabled)

// 4. User adjusts calories (optional)
//    - Call updateCalories from useEstimate hook

// 5. User clicks "Log Meal"
//    - Call addMeal from useMeals hook with:
//      {
//        date: getTodayDateString(),
//        inputText: current input text,
//        calories: adjusted or original calories,
//        breakdown: result.breakdown,
//        confidenceLabel: result.confidenceLabel
//      }
//    - Call reset from useEstimate hook
//    - Clear input text

// 6. User clicks "Try Again"
//    - Call reset from useEstimate hook
//    - Keep input text for re-estimation

// 7. Estimation fails
//    - Show ErrorMessage component
//    - Allow retry

// Conditional rendering:
// - If estimating: show loading in MealInput
// - If result exists: show EstimateResult
// - If error: show ErrorMessage
// - Default: show MealInput ready for input
```

#### 3.8 Add Loading States
Create `src/components/LoadingSpinner.tsx`:

```typescript
// Simple spinning loader component
// Use Tailwind animate-spin
// Configurable size via props
```

### File Structure After Phase 3
```
src/
├── app/
│   ├── api/
│   │   └── estimate/
│   │       └── route.ts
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
│   └── LoadingSpinner.tsx
├── hooks/
│   ├── useMeals.ts
│   └── useEstimate.ts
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

### Acceptance Criteria
- [ ] API route responds correctly with valid meal descriptions
- [ ] API returns structured error for vague inputs (e.g., "lunch")
- [ ] Loading state shows during API call
- [ ] Successful estimate displays with editable calories
- [ ] User can adjust calories before logging
- [ ] "Log Meal" saves to localStorage and updates UI
- [ ] "Try Again" clears result and allows re-estimation
- [ ] Error states display user-friendly messages
- [ ] Full flow works: type → estimate → adjust → log → see in list

---

## Phase 4: History View & Settings

### Objective
Implement the History page with date-grouped meals and the Settings page with data management features.

### Tasks

#### 4.1 Create History Page
Create `src/app/history/page.tsx`:

```typescript
// Page: History View
// Purpose: Display all past meals grouped by date

// Implementation:
// 1. Use useMeals hook to get mealsByDate
// 2. Display dates in descending order (newest first)
// 3. Each date section shows:
//    - Date header (e.g., "January 16, 2026")
//    - "Today" badge if current date
//    - Total calories for that day
//    - Expandable/collapsible meal list

// Date section component structure:
// - Collapsed: Date, total calories, expand button
// - Expanded: Full meal list with MealCard components

// Empty state:
// - "No meals logged yet."
// - Link/button to go to Today view

// Use React state to track which dates are expanded
// Default: Today expanded, others collapsed
```

#### 4.2 Create DateSection Component
Create `src/components/DateSection.tsx`:

```typescript
interface DateSectionProps {
  dateString: string; // "2026-01-16"
  meals: Meal[];
  isExpanded: boolean;
  onToggle: () => void;
  onDeleteMeal: (id: string) => void;
}

// Implementation:
// - Clickable header to toggle expansion
// - Chevron icon indicating expand/collapse state
// - Display formatted date (e.g., "Friday, January 16, 2026")
// - Display "Today" badge for current date
// - Display total calories for the day
// - When expanded: map meals to MealCard components
// - Smooth expand/collapse animation (optional but nice)
```

#### 4.3 Create Settings Page
Create `src/app/settings/page.tsx`:

```typescript
// Page: Settings View
// Purpose: Data management and app info

// Sections:

// 1. Data Management
//    - "Clear All Data" button (danger style)
//    - Confirmation dialog before clearing
//    - Success message after clearing

// 2. Export Data (nice-to-have)
//    - "Export as JSON" button
//    - Downloads meals data as JSON file

// 3. About / Disclaimer
//    - App description text
//    - AI disclaimer: "Calorie estimates are approximate and may be inaccurate. This app is not intended as medical advice. Consult a healthcare professional for dietary guidance."

// 4. Stats (optional nice-to-have)
//    - Total meals logged
//    - Days tracked
//    - Average daily calories
```

#### 4.4 Create Confirmation Dialog Component
Create `src/components/ConfirmDialog.tsx`:

```typescript
interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: "danger" | "default";
}

// Implementation:
// - Modal overlay (click outside to cancel)
// - Dialog box with title, message
// - Two buttons: Cancel (secondary) and Confirm (primary or danger)
// - Keyboard accessible (Escape to cancel)
// - Focus trap within dialog
```

#### 4.5 Update Navigation for Active States
Update `src/components/Navigation.tsx`:

```typescript
// Implementation:
// - Use Next.js usePathname to determine active route
// - Active route gets highlighted styling
// - Routes:
//   - "/" → Today
//   - "/history" → History
//   - "/settings" → Settings
// - Use Next.js Link component for navigation
```

#### 4.6 Add Export Functionality
Add to `src/lib/storage.ts`:

```typescript
// Function: exportMealsAsJSON()
// Returns: void
// Behavior:
// 1. Get all meals from localStorage
// 2. Create JSON string with pretty formatting
// 3. Create Blob and download link
// 4. Trigger download with filename "calorie-tracker-export-YYYY-MM-DD.json"
// 5. Clean up download link
```

#### 4.7 Update useMeals Hook with Stats
Update `src/hooks/useMeals.ts`:

```typescript
// Add to return object:
// stats: {
//   totalMeals: number,
//   daysTracked: number,
//   averageDailyCalories: number
// }

// Calculate:
// - totalMeals: meals.length
// - daysTracked: unique dates count
// - averageDailyCalories: total calories / days tracked (or 0 if no days)
```

### File Structure After Phase 4
```
src/
├── app/
│   ├── api/
│   │   └── estimate/
│   │       └── route.ts
│   ├── history/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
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
│   └── ConfirmDialog.tsx
├── hooks/
│   ├── useMeals.ts
│   └── useEstimate.ts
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

### Acceptance Criteria
- [ ] History page displays all dates with meals
- [ ] Dates are sorted newest first
- [ ] Date sections expand/collapse correctly
- [ ] Today's section shows "Today" badge
- [ ] Per-day calorie totals are accurate
- [ ] Navigation highlights active page
- [ ] Settings page shows all sections
- [ ] "Clear All Data" works with confirmation
- [ ] Export downloads valid JSON file
- [ ] Deleting meals from history updates totals
- [ ] Empty history state displays correctly

---

## Phase 5: Polish, Accessibility & Edge Cases

### Objective
Final polish including responsive design refinements, accessibility improvements, error edge cases, and visual enhancements.

### Tasks

#### 5.1 Responsive Design Audit & Fixes
Review and fix for these breakpoints:
- **Mobile:** 375px (iPhone SE)
- **Mobile Large:** 428px (iPhone 14 Pro Max)
- **Tablet:** 768px (iPad)
- **Desktop:** 1024px+

Specific checks:
- [ ] Navigation is usable on all sizes (bottom bar mobile, side/top desktop)
- [ ] Input fields are appropriately sized (not too small on mobile)
- [ ] Touch targets are minimum 44x44px on mobile
- [ ] Text is readable without zooming
- [ ] No horizontal scroll on any page
- [ ] Modals/dialogs are properly sized

#### 5.2 Accessibility Audit & Fixes

**Keyboard Navigation:**
- [ ] All interactive elements are focusable
- [ ] Focus order is logical
- [ ] Focus states are visible
- [ ] Enter/Space activates buttons
- [ ] Escape closes modals

**Screen Reader Support:**
- [ ] All images have alt text (if any)
- [ ] Form inputs have labels
- [ ] Buttons have descriptive text
- [ ] Dynamic content updates are announced (aria-live)
- [ ] Heading hierarchy is logical (h1 → h2 → h3)

**Visual Accessibility:**
- [ ] Color contrast meets WCAG AA (4.5:1 for text)
- [ ] Information not conveyed by color alone
- [ ] Focus indicators are visible
- [ ] Text can be resized to 200% without breaking layout

Add these ARIA attributes where needed:
```typescript
// Loading states
<div aria-busy="true" aria-live="polite">...</div>

// Error messages
<div role="alert" aria-live="assertive">...</div>

// Navigation
<nav aria-label="Main navigation">...</nav>

// Calorie total
<div aria-label="Total calories today: 1,234">...</div>
```

#### 5.3 Error Handling Edge Cases

**Network Errors:**
- Handle fetch failures (no internet)
- Display "Unable to connect. Check your internet and try again."
- Add retry button

**API Rate Limiting:**
- If API returns 429, show "Too many requests. Please wait a moment."
- Implement simple client-side rate limiting (disable button for 2 seconds after request)

**Invalid API Responses:**
- Handle malformed JSON from AI
- Fallback: "Couldn't understand the response. Try again."

**Storage Errors:**
- Handle localStorage quota exceeded
- Display "Storage full. Consider clearing old data in Settings."
- Handle localStorage unavailable (private browsing)

#### 5.4 Input Validation & Edge Cases

**Empty Input:**
- Already handled: button disabled

**Very Long Input:**
- Limit to 500 characters
- Show character count when approaching limit
- Truncate in display if needed

**Special Characters:**
- Ensure meal descriptions with quotes, emojis work correctly
- Test: "Grandma's famous 🍕 pizza"

**Rapid Submissions:**
- Disable button during loading (already done)
- Prevent double-clicks from double-submitting

#### 5.5 Visual Polish

**Animations:**
- Add subtle fade-in for meal cards when added
- Smooth expand/collapse for date sections
- Button hover/active states
- Page transitions (optional)

**Empty States:**
- Make empty states visually appealing, not just text
- Consider adding a simple illustration or icon

**Loading States:**
- Skeleton loading for initial page load (optional)
- Pulsing animation on loading spinner

#### 5.6 Add Toast/Notification System
Create `src/components/Toast.tsx`:

```typescript
// Simple toast notification for:
// - "Meal logged!" (success)
// - "Meal deleted" (info)
// - "Data cleared" (info)
// - Error messages

// Auto-dismiss after 3 seconds
// Click to dismiss early
// Stack multiple toasts if needed
```

Create `src/hooks/useToast.ts`:

```typescript
// Hook: useToast()
// Returns: {
//   toasts: Toast[],
//   addToast: (message: string, type: "success" | "error" | "info") => void,
//   removeToast: (id: string) => void
// }
```

#### 5.7 Performance Optimization

**Lazy Loading:**
- History page can be lazy loaded (dynamic import)
- Settings page can be lazy loaded

**Memoization:**
- Memoize expensive calculations (mealsByDate grouping)
- Use useMemo for derived state
- Use useCallback for handlers passed to children

**Bundle Size:**
- Verify no unused imports
- Check bundle analyzer if available

#### 5.8 Final Testing Checklist

Create manual test script covering:

1. **Fresh Start:**
   - Clear localStorage
   - Open app → see empty state
   - Total shows 0

2. **Happy Path:**
   - Type "2 scrambled eggs and toast"
   - Click Estimate → see result
   - Adjust calories if wanted
   - Click Log Meal → see in list
   - Total updates

3. **Multiple Meals:**
   - Log 3-4 different meals
   - Total accumulates correctly
   - All appear in list

4. **Delete Meal:**
   - Delete one meal → disappears
   - Total decreases

5. **Persistence:**
   - Refresh page → meals still there
   - Close/reopen browser → meals still there

6. **History:**
   - (If meals from previous days exist) See grouped by date
   - Expand/collapse works
   - Delete from history works

7. **Settings:**
   - View stats (if implemented)
   - Export JSON → valid file downloads
   - Clear data → confirmation → data cleared

8. **Error Cases:**
   - Type vague input "lunch" → appropriate message
   - Disconnect internet → estimate fails gracefully
   - (Test on mobile) All features work

#### 5.9 Documentation

Update or create `README.md`:

```markdown
# AI Meal Calorie Tracker

Type what you ate. AI estimates the calories. You move on with your day.

## Features
- Natural language meal input
- AI-powered calorie estimation
- Local-only data storage (no accounts)
- History tracking
- Export your data

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env.local` with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_key_here
   ```
4. Run the development server: `npm run dev`
5. Open http://localhost:3000

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Anthropic Claude API

## Privacy
All meal data is stored locally in your browser. No data is sent to any server except for the AI estimation (which sends only the meal description, not your full history).

## Disclaimer
Calorie estimates are approximate. This app is not intended as medical advice.
```

### File Structure After Phase 5
```
src/
├── app/
│   ├── api/
│   │   └── estimate/
│   │       └── route.ts
│   ├── history/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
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
README.md
```

### Acceptance Criteria
- [ ] App works flawlessly on mobile (375px+)
- [ ] App works on desktop (1024px+)
- [ ] All interactive elements keyboard accessible
- [ ] No accessibility errors in Chrome DevTools audit
- [ ] All error cases handled gracefully with user-friendly messages
- [ ] Toast notifications appear for key actions
- [ ] No console errors during normal usage
- [ ] Page load is fast (< 2s on average connection)
- [ ] All manual test cases pass
- [ ] README is complete and accurate

---

## Summary

| Phase | Focus | Key Deliverables |
|-------|-------|------------------|
| 1 | Setup & UI Skeleton | Project structure, static Today view, components |
| 2 | Data Layer | Types, localStorage, useMeals hook |
| 3 | AI Integration | API route, estimation flow, full logging cycle |
| 4 | History & Settings | Additional pages, navigation, data management |
| 5 | Polish | Responsive, accessible, error handling, final QA |

Each phase builds upon the previous. Complete all acceptance criteria before moving to the next phase.
