"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useMeals } from "@/hooks/useMeals";
import { useToastContext } from "@/contexts/ToastContext";
import DateSection from "@/components/DateSection";
import { getTodayDateString } from "@/lib/dateUtils";

export default function HistoryPage() {
  const { mealsByDate, deleteMeal, isLoading } = useMeals();
  const { addToast } = useToastContext();
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set());

  // Expand today's date by default
  useEffect(() => {
    const today = getTodayDateString();
    if (mealsByDate.has(today)) {
      setExpandedDates(new Set([today]));
    }
  }, [mealsByDate]);

  const toggleDate = (dateString: string) => {
    setExpandedDates((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(dateString)) {
        newSet.delete(dateString);
      } else {
        newSet.add(dateString);
      }
      return newSet;
    });
  };

  const handleDeleteMeal = (id: string) => {
    deleteMeal(id);
    addToast("Meal deleted", "info");
  };

  const dates = Array.from(mealsByDate.keys());

  return (
    <div className="max-w-lg mx-auto px-4 py-6 md:py-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">History</h1>
        <p className="text-muted mt-1">All your logged meals</p>
      </header>

      {/* Content */}
      {isLoading ? (
        <div className="text-center py-12 text-muted">
          Loading...
        </div>
      ) : dates.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted-light flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-muted">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
          </div>
          <p className="text-lg text-muted mb-4">No meals logged yet.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 text-primary font-medium
                       hover:bg-primary/10 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Log your first meal
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {dates.map((date) => {
            const meals = mealsByDate.get(date) || [];
            return (
              <DateSection
                key={date}
                dateString={date}
                meals={meals}
                isExpanded={expandedDates.has(date)}
                onToggle={() => toggleDate(date)}
                onDeleteMeal={handleDeleteMeal}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
