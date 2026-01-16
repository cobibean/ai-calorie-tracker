import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a calorie estimation assistant. Your job is to estimate calories for meals described in plain English.

Rules:
1. Always return valid JSON matching this exact schema:
{
  "calories": number or null,
  "confidence": "low" | "medium" | "high",
  "confidenceLabel": "Estimate" | "Low Confidence" | "Good Estimate",
  "breakdown": string[],
  "notes": string
}

2. If the description is too vague (e.g., "lunch", "some food", "a snack"), return:
{
  "calories": null,
  "confidence": "low",
  "confidenceLabel": "Low Confidence",
  "breakdown": ["Not enough detail to estimate"],
  "notes": "Please add what foods and rough amounts (e.g., '2 slices of pepperoni pizza')"
}

3. For valid descriptions:
- Estimate total calories as a single number
- Include 2-4 breakdown items explaining assumptions
- Assume typical restaurant/home portions unless specified
- When quantities are ambiguous, use reasonable defaults (e.g., "pizza" = 2 slices)
- Include drinks if mentioned

4. Keep responses factual and brief. No health advice, no judgment, no coaching.

5. Confidence levels:
- "high" / "Good Estimate": specific foods with quantities
- "medium" / "Estimate": common foods, typical portions assumed
- "low" / "Low Confidence": vague or unusual items`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mealDescription } = body;

    if (!mealDescription || typeof mealDescription !== "string" || !mealDescription.trim()) {
      return NextResponse.json(
        { message: "Please provide a meal description." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey || apiKey === "your_api_key_here") {
      return NextResponse.json(
        { message: "API key not configured. Please add your Anthropic API key to .env.local" },
        { status: 500 }
      );
    }

    const anthropic = new Anthropic({
      apiKey,
    });

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Estimate the calories for this meal: "${mealDescription.trim()}"`,
        },
      ],
    });

    // Extract text content from the response
    const textContent = message.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      return NextResponse.json(
        { message: "Couldn't understand the response. Try again." },
        { status: 500 }
      );
    }

    // Parse the JSON response
    try {
      const result = JSON.parse(textContent.text);
      
      // Validate the response structure
      if (
        typeof result !== "object" ||
        (result.calories !== null && typeof result.calories !== "number") ||
        !["low", "medium", "high"].includes(result.confidence) ||
        !["Estimate", "Low Confidence", "Good Estimate"].includes(result.confidenceLabel) ||
        !Array.isArray(result.breakdown) ||
        typeof result.notes !== "string"
      ) {
        throw new Error("Invalid response structure");
      }

      return NextResponse.json(result);
    } catch {
      console.error("Failed to parse AI response:", textContent.text);
      return NextResponse.json(
        { message: "Couldn't understand the response. Try again." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Estimate API error:", error);
    
    if (error instanceof Anthropic.APIError) {
      if (error.status === 429) {
        return NextResponse.json(
          { message: "Too many requests. Please wait a moment and try again." },
          { status: 429 }
        );
      }
      if (error.status === 401) {
        return NextResponse.json(
          { message: "Invalid API key. Please check your configuration." },
          { status: 401 }
        );
      }
    }

    return NextResponse.json(
      { message: "Failed to estimate calories. Please try again." },
      { status: 500 }
    );
  }
}
