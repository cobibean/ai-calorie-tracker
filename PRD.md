# PRD — AI Meal Calorie Tracker (Web App Demo)

## 1) Product Summary

**AI Meal Calorie Tracker** is a minimal calorie tracker for people who don’t want to manually look up foods or use bloated fitness apps.

Users simply type what they ate in plain English (ex: “Chicken burrito with rice and cheese”). The app uses AI (Anthropic API) to estimate calories and returns:

* **One calorie number**
* **A short breakdown** (what it assumed + rough portions)
* Light confidence messaging (“estimate, not medical advice”)

Meals are logged into a clean list. The user can manually adjust calories or delete meals.

This product is intentionally calm and opinionated:

* One day at a time (but supports history)
* One number answers one question:
  **“How many calories have I eaten today?”**
* AI is convenience, not authority
* Accuracy is “good enough for awareness”

**One-line positioning:**
**“Type what you ate. AI estimates the calories. You move on with your day.”**

---

## 2) Goals

### User Goals

* Log meals in seconds without researching calories
* See calories consumed today at a glance
* Maintain awareness without feeling obsessive

### Product Goals

* Extreme simplicity and low friction
* Fast “type → estimate → log” loop
* Zero onboarding, zero accounts, zero setup

### Demo Goals (this build)

* Works end-to-end with **no database**
* Stores history locally
* Showcases AI utility with minimal UI

---

## 3) Non-Goals (Explicitly Out of Scope)

* Accounts / login
* Food database / barcode scanning
* Macros (protein/carbs/fat)
* Meal photos / image upload
* Coaching / recommendations / diet plans
* Notifications, streaks, gamification
* Medical-grade accuracy

---

## 4) Target Users

* Busy people
* Normal eaters (not bodybuilders)
* Anyone who wants awareness without obsession
* People who hate tracking apps

---

## 5) Core User Stories

### Must-Have

1. As a user, I can type a meal description in plain English.
2. As a user, I can get an AI calorie estimate with a breakdown.
3. As a user, I can accept the estimate and log the meal.
4. As a user, I can manually adjust the calorie number before saving.
5. As a user, I can see today’s total calories instantly.
6. As a user, I can delete a meal entry.
7. As a user, I can view past days (history) since tracking continues over time.
8. As a user, my meals persist between sessions (local storage).

### Nice-to-Have (Still demo-friendly)

* Edit an existing meal (name + calories)
* Duplicate/copy a previous meal
* Quick add custom calories without AI (manual entry mode)

---

## 6) Key Screens + UX

### A) Home / Today View (Primary)

**Purpose:** Fast logging and today’s total.

**Elements**

* Header: “Today”
* Big number: **Total calories today**
* Meal input box:

  * Placeholder: “Type what you ate…”
  * Example helper text (small): “Try: ‘2 scrambled eggs and toast’”
* Button: **Estimate Calories**
* Results panel (after estimate):

  * **Estimated calories: 640**
  * Confidence label: “Estimate”
  * Breakdown list (short):

    * “Chicken burrito (large)”
    * “Rice + cheese”
    * “Assumed typical restaurant portions”
  * Inline calorie adjustment input (editable number)
  * Buttons:

    * **Log Meal**
    * **Try Again** (re-run the estimate)
* Meal list (today):

  * Meal label (user text)
  * Calories
  * Delete icon/button

**Empty state**

* “No meals logged today.”

---

### B) History View

**Purpose:** Track over time.

**Layout**

* List by day:

  * Date (ex: “Jan 16, 2026”)
  * Total calories that day
  * Expand/collapse to show meals

**Behavior**

* History is generated automatically from stored meals grouped by date.
* Today is always available, but no “reset” mechanic needed.

---

### C) Settings / Info

**Purpose:** Transparency + simple control.

**Settings**

* “Clear all data” (danger button)
* “Export JSON” (optional nice-to-have)
* AI disclaimer text:

  * “Calories are estimated and may be inaccurate.”
  * “Not medical advice.”

---

## 7) Core Flow (Happy Path)

1. User opens app
2. Sees today total = 0 and empty meal list
3. Types: “Chicken burrito with rice and cheese”
4. Clicks **Estimate Calories**
5. App shows:

   * “Estimated: 780 calories (estimate)”
   * Breakdown assumptions
6. User clicks **Log Meal**
7. Meal appears in today list
8. Total updates instantly

---

## 8) Data Model (Local-Only)

**Storage:** `localStorage` (no DB)

### Meal Entry Object

```json
{
  "id": "uuid",
  "date": "2026-01-16",
  "timestamp": 1760000000000,
  "inputText": "Chicken burrito with rice and cheese",
  "calories": 780,
  "breakdown": [
    "Chicken burrito (1 large)",
    "Rice + cheese",
    "Assumed standard restaurant portion"
  ],
  "confidenceLabel": "Estimate"
}
```

### Local Keys

* `meals:v1` → array of meal objects

---

## 9) AI Requirements (Anthropic API)

### Input Prompt Rules

The AI must:

* Interpret the meal description
* Estimate calories with assumptions
* Return **one calorie number**
* Include short breakdown + confidence label
* Keep it calm, not preachy
* No macros, no dieting advice

### Example AI Response Schema (JSON)

```json
{
  "calories": 780,
  "confidence": "medium",
  "confidenceLabel": "Estimate",
  "breakdown": [
    "Chicken burrito (1 large tortilla)",
    "Rice + cheese",
    "Typical portion assumption"
  ],
  "notes": "Calories are an estimate and may vary."
}
```

### Prompt Template (suggested)

System/Developer style:

* “You are a calorie estimation assistant. Return estimates only.”
* “Return strict JSON matching schema.”
* “No medical claims, no coaching.”

User message:

* Meal text input

### Guardrails

* If input is too vague (“lunch”), respond with:

  * `calories: null`
  * `breakdown: ["Not enough detail"]`
  * `notes: "Add what foods and rough amounts"]`

---

## 10) Functional Requirements

### Must Have

* Meal text input
* AI estimate call → result card
* Breakdown display
* Editable calorie field before saving
* Save meal → localStorage
* Today total calculation
* Delete meal
* History grouping by date
* Data persists between refreshes

### Error Handling

* If API fails:

  * Show “Couldn’t estimate calories. Try again.”
* If AI returns invalid output:

  * Show “Bad estimate response. Try again.”
  * (Optional) fallback parse attempt

### Performance

* Estimated calories should return within ~1–3 seconds typical
* UI must remain responsive during request

---

## 11) Non-Functional Requirements

* Mobile-first responsive UI
* Minimal design, calm typography
* Dark mode optional (nice-to-have)
* Accessibility basics:

  * readable contrast
  * keyboard-friendly input + buttons

---

## 12) Privacy + Compliance

* No accounts
* No database
* Data stays in browser via localStorage
* Display disclaimer:

  * “Estimates only. Not medical advice.”

---

## 13) Success Metrics (Demo-Friendly)

* Time-to-log-first-meal: under 30 seconds
* 90%+ of inputs produce a usable estimate
* User can understand result without explanation
* Low friction: no required setup screens

---

## 14) MVP Checklist (Build Order)

1. UI skeleton (Today view)
2. LocalStorage meal save/load
3. Total calories calculation
4. Meal list + delete
5. History view grouping
6. AI estimate call + result card
7. Editable calories + accept/log flow
8. Settings: clear data
9. Basic error states

---

## 15) Edge Cases

* “A bunch of snacks” → ask for more detail
* Multiple meals in one line:

  * “Eggs, toast, coffee” → sum all
* Drinks:

  * “Latte with oat milk” → include calories
* Quantity ambiguity:

  * “pizza” → assume 2 slices unless specified
* Unrecognized foods:

  * best guess with lower confidence

---

## 16) Future Upgrades (Not in MVP)

* “Quick add” common meals (recents)
* Manual mode toggle (skip AI)
* Weekly average chart
* Export CSV
* Offline-first enhancements
* Multi-language support

---