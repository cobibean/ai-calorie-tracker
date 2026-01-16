"use client";

import { useState, useCallback } from "react";
import { AIEstimateResponse, EstimateState } from "@/types";
import { estimateCalories } from "@/lib/api";

interface UseEstimateReturn {
  state: EstimateState;
  estimate: (mealDescription: string) => Promise<void>;
  updateCalories: (calories: number) => void;
  reset: () => void;
}

const initialState: EstimateState = {
  isLoading: false,
  result: null,
  error: null,
};

export function useEstimate(): UseEstimateReturn {
  const [state, setState] = useState<EstimateState>(initialState);

  const estimate = useCallback(async (mealDescription: string) => {
    setState({
      isLoading: true,
      result: null,
      error: null,
    });

    try {
      const result = await estimateCalories(mealDescription);
      setState({
        isLoading: false,
        result,
        error: null,
      });
    } catch (error) {
      setState({
        isLoading: false,
        result: null,
        error: error instanceof Error ? error.message : "An unexpected error occurred.",
      });
    }
  }, []);

  const updateCalories = useCallback((calories: number) => {
    setState((prev) => {
      if (!prev.result) return prev;
      return {
        ...prev,
        result: {
          ...prev.result,
          calories,
        },
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    estimate,
    updateCalories,
    reset,
  };
}
