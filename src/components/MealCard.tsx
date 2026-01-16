"use client";

import { Meal } from "@/types";

interface MealCardProps {
  meal: Meal;
  onDelete: (id: string) => void;
}

export default function MealCard({ meal, onDelete }: MealCardProps) {
  const handleDelete = () => {
    onDelete(meal.id);
  };

  return (
    <div className="group flex items-start justify-between gap-4 p-4 bg-card border border-border rounded-xl
                    hover:border-muted transition-colors duration-200">
      <div className="flex-1 min-w-0">
        <p className="text-foreground font-medium truncate">
          {meal.inputText}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium
            ${meal.confidenceLabel === "Good Estimate" 
              ? "bg-success-light text-success" 
              : meal.confidenceLabel === "Estimate"
              ? "bg-warning-light text-warning"
              : "bg-danger-light text-danger"
            }`}>
            {meal.confidenceLabel}
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xl font-bold text-foreground">
          {meal.calories.toLocaleString()}
        </span>
        
        <button
          onClick={handleDelete}
          className="p-2 text-muted hover:text-danger hover:bg-danger-light rounded-lg
                     opacity-0 group-hover:opacity-100 focus:opacity-100
                     transition-all duration-200"
          aria-label={`Delete ${meal.inputText}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}
