import { Meal } from "@/types";
import { STORAGE_KEYS } from "./constants";
import { getTodayDateString } from "./dateUtils";

/**
 * Check if we're running in a browser environment
 */
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Get all meals from localStorage
 */
export function getMeals(): Meal[] {
  if (!isBrowser()) return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.MEALS);
    if (!stored) return [];
    return JSON.parse(stored) as Meal[];
  } catch (error) {
    console.error("Error reading meals from localStorage:", error);
    return [];
  }
}

/**
 * Save all meals to localStorage
 */
export function saveMeals(meals: Meal[]): void {
  if (!isBrowser()) return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
  } catch (error) {
    console.error("Error saving meals to localStorage:", error);
    if (error instanceof DOMException && error.name === "QuotaExceededError") {
      throw new Error("Storage full. Consider clearing old data in Settings.");
    }
  }
}

/**
 * Add a single meal to storage
 */
export function addMeal(meal: Meal): Meal[] {
  const meals = getMeals();
  const updatedMeals = [...meals, meal];
  saveMeals(updatedMeals);
  return updatedMeals;
}

/**
 * Delete a meal by ID
 */
export function deleteMeal(id: string): Meal[] {
  const meals = getMeals();
  const updatedMeals = meals.filter((meal) => meal.id !== id);
  saveMeals(updatedMeals);
  return updatedMeals;
}

/**
 * Update a meal by ID
 */
export function updateMeal(id: string, updates: Partial<Meal>): Meal[] {
  const meals = getMeals();
  const updatedMeals = meals.map((meal) =>
    meal.id === id ? { ...meal, ...updates } : meal
  );
  saveMeals(updatedMeals);
  return updatedMeals;
}

/**
 * Clear all meals from storage
 */
export function clearAllMeals(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEYS.MEALS);
}

/**
 * Get meals for a specific date
 */
export function getMealsByDate(dateString: string): Meal[] {
  const meals = getMeals();
  return meals.filter((meal) => meal.date === dateString);
}

/**
 * Get today's meals
 */
export function getTodayMeals(): Meal[] {
  return getMealsByDate(getTodayDateString());
}

/**
 * Get meals grouped by date, sorted newest first
 */
export function getMealsGroupedByDate(): Map<string, Meal[]> {
  const meals = getMeals();
  const grouped = new Map<string, Meal[]>();

  // Sort meals by timestamp descending
  const sortedMeals = [...meals].sort((a, b) => b.timestamp - a.timestamp);

  // Get unique dates in order
  const dates = [...new Set(sortedMeals.map((meal) => meal.date))];
  
  // Sort dates descending (newest first)
  dates.sort((a, b) => b.localeCompare(a));

  // Group meals by date
  for (const date of dates) {
    const dateMeals = sortedMeals.filter((meal) => meal.date === date);
    grouped.set(date, dateMeals);
  }

  return grouped;
}

/**
 * Export all meals as a JSON file download
 */
export function exportMealsAsJSON(): void {
  if (!isBrowser()) return;

  const meals = getMeals();
  const jsonString = JSON.stringify(meals, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const today = getTodayDateString();
  const filename = `calorie-tracker-export-${today}.json`;

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
