"use client";

import { useState } from "react";
import CalorieTotal from "@/components/CalorieTotal";
import MealInput from "@/components/MealInput";
import MealCard from "@/components/MealCard";
import EstimateResult from "@/components/EstimateResult";
import ErrorMessage from "@/components/ErrorMessage";
import { useMeals } from "@/hooks/useMeals";
import { useEstimate } from "@/hooks/useEstimate";
import { useToastContext } from "@/contexts/ToastContext";
import { formatDayHeader, getTodayDateString } from "@/lib/dateUtils";

export default function TodayPage() {
  const { todayMeals, todayTotal, addMeal, deleteMeal, isLoading: mealsLoading } = useMeals();
  const { state: estimateState, estimate, updateCalories, reset } = useEstimate();
  const { addToast } = useToastContext();
  const [currentInput, setCurrentInput] = useState("");

  const handleEstimate = async (mealDescription: string) => {
    setCurrentInput(mealDescription);
    await estimate(mealDescription);
  };

  const handleAcceptMeal = (calories: number) => {
    if (estimateState.result) {
      addMeal({
        date: getTodayDateString(),
        inputText: currentInput,
        calories,
        breakdown: estimateState.result.breakdown,
        confidenceLabel: estimateState.result.confidenceLabel,
      });
      addToast("Meal logged!", "success");
      reset();
      setCurrentInput("");
    }
  };

  const handleDeleteMeal = (id: string) => {
    deleteMeal(id);
    addToast("Meal deleted", "info");
  };

  const handleRetry = () => {
    reset();
  };

  const showEstimateResult = estimateState.result && !estimateState.error;
  const showError = estimateState.error && !estimateState.isLoading;
  const showInput = !showEstimateResult;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 md:py-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Today</h1>
        <p className="text-muted mt-1">{formatDayHeader(getTodayDateString())}</p>
      </header>

      {/* Calorie Total */}
      <CalorieTotal total={todayTotal} />

      {/* Input / Result Section */}
      <section className="mt-8" aria-label="Meal entry">
        {showInput && (
          <MealInput
            onSubmit={handleEstimate}
            isLoading={estimateState.isLoading}
            disabled={mealsLoading}
          />
        )}

        {showError && (
          <ErrorMessage
            message={estimateState.error!}
            onRetry={handleRetry}
          />
        )}

        {showEstimateResult && estimateState.result && (
          <EstimateResult
            result={estimateState.result}
            mealDescription={currentInput}
            onAccept={handleAcceptMeal}
            onRetry={handleRetry}
            onCaloriesChange={updateCalories}
          />
        )}
      </section>

      {/* Meal List */}
      <section className="mt-10" aria-label="Today's meals">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Meals
        </h2>
        
        {mealsLoading ? (
          <div className="text-center py-8 text-muted">
            Loading...
          </div>
        ) : todayMeals.length === 0 ? (
          <div className="text-center py-12 text-muted">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted-light flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-muted">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-lg">No meals logged today.</p>
            <p className="text-sm mt-1">Type what you ate above to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayMeals.map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                onDelete={handleDeleteMeal}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
