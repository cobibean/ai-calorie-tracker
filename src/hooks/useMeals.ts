"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Meal } from "@/types";
import * as storage from "@/lib/storage";
import { calculateTotalCalories } from "@/lib/calorieUtils";
import { getTodayDateString } from "@/lib/dateUtils";
import { generateMealId } from "@/lib/generateId";

interface MealStats {
  totalMeals: number;
  daysTracked: number;
  averageDailyCalories: number;
}

interface UseMealsReturn {
  meals: Meal[];
  todayMeals: Meal[];
  todayTotal: number;
  mealsByDate: Map<string, Meal[]>;
  stats: MealStats;
  addMeal: (meal: Omit<Meal, "id" | "timestamp">) => void;
  deleteMeal: (id: string) => void;
  updateMeal: (id: string, updates: Partial<Meal>) => void;
  clearAll: () => void;
  isLoading: boolean;
}

export function useMeals(): UseMealsReturn {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load meals from localStorage on mount
  useEffect(() => {
    const loadedMeals = storage.getMeals();
    setMeals(loadedMeals);
    setIsLoading(false);
  }, []);

  // Derived: today's meals
  const todayMeals = useMemo(() => {
    const today = getTodayDateString();
    return meals
      .filter((meal) => meal.date === today)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [meals]);

  // Derived: today's total
  const todayTotal = useMemo(() => {
    return calculateTotalCalories(todayMeals);
  }, [todayMeals]);

  // Derived: meals grouped by date
  const mealsByDate = useMemo(() => {
    const grouped = new Map<string, Meal[]>();
    const sortedMeals = [...meals].sort((a, b) => b.timestamp - a.timestamp);
    const dates = [...new Set(sortedMeals.map((meal) => meal.date))];
    dates.sort((a, b) => b.localeCompare(a));

    for (const date of dates) {
      const dateMeals = sortedMeals.filter((meal) => meal.date === date);
      grouped.set(date, dateMeals);
    }

    return grouped;
  }, [meals]);

  // Derived: stats
  const stats = useMemo((): MealStats => {
    const totalMeals = meals.length;
    const uniqueDates = new Set(meals.map((meal) => meal.date));
    const daysTracked = uniqueDates.size;
    const totalCalories = calculateTotalCalories(meals);
    const averageDailyCalories = daysTracked > 0 ? Math.round(totalCalories / daysTracked) : 0;

    return {
      totalMeals,
      daysTracked,
      averageDailyCalories,
    };
  }, [meals]);

  // Add a new meal
  const addMeal = useCallback((mealData: Omit<Meal, "id" | "timestamp">) => {
    const newMeal: Meal = {
      ...mealData,
      id: generateMealId(),
      timestamp: Date.now(),
    };
    const updatedMeals = storage.addMeal(newMeal);
    setMeals(updatedMeals);
  }, []);

  // Delete a meal
  const deleteMeal = useCallback((id: string) => {
    const updatedMeals = storage.deleteMeal(id);
    setMeals(updatedMeals);
  }, []);

  // Update a meal
  const updateMeal = useCallback((id: string, updates: Partial<Meal>) => {
    const updatedMeals = storage.updateMeal(id, updates);
    setMeals(updatedMeals);
  }, []);

  // Clear all meals
  const clearAll = useCallback(() => {
    storage.clearAllMeals();
    setMeals([]);
  }, []);

  return {
    meals,
    todayMeals,
    todayTotal,
    mealsByDate,
    stats,
    addMeal,
    deleteMeal,
    updateMeal,
    clearAll,
    isLoading,
  };
}
