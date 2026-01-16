"use client";

import { useState, FormEvent } from "react";
import LoadingSpinner from "./LoadingSpinner";

interface MealInputProps {
  onSubmit: (mealDescription: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export default function MealInput({ onSubmit, isLoading, disabled }: MealInputProps) {
  const [inputText, setInputText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && !isLoading && !disabled) {
      onSubmit(inputText.trim());
    }
  };

  const isDisabled = !inputText.trim() || isLoading || disabled;

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type what you ate…"
          disabled={isLoading || disabled}
          maxLength={500}
          className="w-full px-4 py-4 text-lg bg-card border border-border rounded-2xl
                     placeholder:text-muted focus:border-primary focus:ring-0
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors duration-200"
          aria-label="Meal description"
        />
        {inputText.length > 400 && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted">
            {inputText.length}/500
          </span>
        )}
      </div>
      
      <p className="text-sm text-muted mt-2 ml-1">
        Try: &quot;2 scrambled eggs and toast&quot;
      </p>
      
      <button
        type="submit"
        disabled={isDisabled}
        className="w-full mt-4 px-6 py-4 bg-primary text-white font-semibold rounded-2xl
                   hover:bg-primary-hover active:scale-[0.98]
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                   transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <LoadingSpinner size="sm" />
            <span>Estimating…</span>
          </>
        ) : (
          "Estimate Calories"
        )}
      </button>
    </form>
  );
}
