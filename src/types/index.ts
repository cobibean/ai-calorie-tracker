export interface Meal {
  id: string;
  date: string; // Format: "YYYY-MM-DD"
  timestamp: number; // Unix timestamp in milliseconds
  inputText: string; // Original user input
  calories: number;
  breakdown: string[]; // AI-generated breakdown items
  confidenceLabel: "Estimate" | "Low Confidence" | "Good Estimate";
}

export interface AIEstimateResponse {
  calories: number | null;
  confidence: "low" | "medium" | "high";
  confidenceLabel: "Estimate" | "Low Confidence" | "Good Estimate";
  breakdown: string[];
  notes: string;
}

export interface EstimateState {
  isLoading: boolean;
  result: AIEstimateResponse | null;
  error: string | null;
}

export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}
