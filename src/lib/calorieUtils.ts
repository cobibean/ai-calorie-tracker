import { Meal } from "@/types";
import { getTodayDateString } from "./dateUtils";

/**
 * Calculate total calories from an array of meals
 */
export function calculateTotalCalories(meals: Meal[]): number {
  return meals.reduce((sum, meal) => sum + meal.calories, 0);
}

/**
 * Calculate total calories for today only
 */
export function calculateTodayTotal(meals: Meal[]): number {
  const today = getTodayDateString();
  const todayMeals = meals.filter((meal) => meal.date === today);
  return calculateTotalCalories(todayMeals);
}
