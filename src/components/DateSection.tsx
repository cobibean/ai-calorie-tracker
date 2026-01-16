"use client";

import { Meal } from "@/types";
import { formatFullDate, isToday } from "@/lib/dateUtils";
import { calculateTotalCalories } from "@/lib/calorieUtils";
import MealCard from "./MealCard";

interface DateSectionProps {
  dateString: string;
  meals: Meal[];
  isExpanded: boolean;
  onToggle: () => void;
  onDeleteMeal: (id: string) => void;
}

export default function DateSection({
  dateString,
  meals,
  isExpanded,
  onToggle,
  onDeleteMeal,
}: DateSectionProps) {
  const totalCalories = calculateTotalCalories(meals);
  const isTodayDate = isToday(dateString);

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      {/* Header - clickable to expand/collapse */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-muted-light 
                   transition-colors duration-200 text-left"
        aria-expanded={isExpanded}
        aria-controls={`meals-${dateString}`}
      >
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">
                {formatFullDate(dateString)}
              </span>
              {isTodayDate && (
                <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  Today
                </span>
              )}
            </div>
            <p className="text-sm text-muted mt-0.5">
              {meals.length} {meals.length === 1 ? "meal" : "meals"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xl font-bold text-foreground">
            {totalCalories.toLocaleString()} cal
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className={`w-5 h-5 text-muted transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </button>

      {/* Expandable meal list */}
      <div
        id={`meals-${dateString}`}
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 space-y-3 border-t border-border pt-4">
          {meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} onDelete={onDeleteMeal} />
          ))}
        </div>
      </div>
    </div>
  );
}
