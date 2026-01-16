"use client";

import { useState, useEffect } from "react";
import { AIEstimateResponse } from "@/types";

interface EstimateResultProps {
  result: AIEstimateResponse;
  mealDescription: string;
  onAccept: (calories: number) => void;
  onRetry: () => void;
  onCaloriesChange: (calories: number) => void;
}

export default function EstimateResult({
  result,
  mealDescription,
  onAccept,
  onRetry,
  onCaloriesChange,
}: EstimateResultProps) {
  const [editedCalories, setEditedCalories] = useState(result.calories ?? 0);
  const hasValidCalories = result.calories !== null;

  useEffect(() => {
    setEditedCalories(result.calories ?? 0);
  }, [result.calories]);

  const handleCaloriesChange = (value: string) => {
    const numValue = parseInt(value, 10) || 0;
    setEditedCalories(numValue);
    onCaloriesChange(numValue);
  };

  const handleAccept = () => {
    if (hasValidCalories && editedCalories > 0) {
      onAccept(editedCalories);
    }
  };

  const confidenceColor = {
    "Good Estimate": "bg-success-light text-success border-success/20",
    "Estimate": "bg-warning-light text-warning border-warning/20",
    "Low Confidence": "bg-danger-light text-danger border-danger/20",
  }[result.confidenceLabel] || "bg-muted-light text-muted";

  return (
    <div className="w-full p-6 bg-card border border-border rounded-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Meal description */}
      <p className="text-muted text-sm">
        {mealDescription}
      </p>

      {/* Calorie display */}
      <div className="text-center">
        {hasValidCalories ? (
          <>
            <div className="flex items-center justify-center gap-2">
              <input
                type="number"
                value={editedCalories}
                onChange={(e) => handleCaloriesChange(e.target.value)}
                className="text-5xl md:text-6xl font-bold text-foreground bg-transparent 
                           text-center w-40 md:w-48 border-b-2 border-dashed border-muted
                           hover:border-primary focus:border-primary focus:outline-none
                           transition-colors duration-200"
                min={0}
                max={10000}
                aria-label="Calorie estimate (editable)"
              />
            </div>
            <p className="text-sm text-muted mt-2">
              Tap to adjust
            </p>
          </>
        ) : (
          <div className="py-4">
            <p className="text-xl font-medium text-danger">
              Couldn&apos;t estimate this meal
            </p>
          </div>
        )}
      </div>

      {/* Confidence badge */}
      <div className="flex justify-center">
        <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${confidenceColor}`}>
          {result.confidenceLabel}
        </span>
      </div>

      {/* Breakdown */}
      {result.breakdown.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted uppercase tracking-wide">
            Breakdown
          </h4>
          <ul className="space-y-1.5">
            {result.breakdown.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Notes */}
      {result.notes && (
        <p className="text-sm text-muted italic">
          {result.notes}
        </p>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onRetry}
          className="flex-1 px-4 py-3 border border-border text-foreground font-medium rounded-xl
                     hover:bg-muted-light active:scale-[0.98]
                     transition-all duration-200"
        >
          Try Again
        </button>
        <button
          onClick={handleAccept}
          disabled={!hasValidCalories || editedCalories <= 0}
          className="flex-1 px-4 py-3 bg-primary text-white font-semibold rounded-xl
                     hover:bg-primary-hover active:scale-[0.98]
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                     transition-all duration-200"
        >
          Log Meal
        </button>
      </div>
    </div>
  );
}
