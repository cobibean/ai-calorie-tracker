import { AIEstimateResponse } from "@/types";

export async function estimateCalories(
  mealDescription: string
): Promise<AIEstimateResponse> {
  const response = await fetch("/api/estimate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mealDescription }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Failed to estimate calories. Try again.");
  }

  return response.json();
}
