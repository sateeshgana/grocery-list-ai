import type { AppConfig } from './types'

export const config: AppConfig = {
  name: "Grocery List AI",
  tagline: "Generate optimized grocery lists from your meal plan",
  systemPrompt: "You are a helpful grocery planning assistant. The user provides a meal plan or list of dishes. Generate a clean, organized grocery list grouped by category (produce, dairy, meat, pantry, etc.).",
  inputs: [
    {
      "id": "meals",
      "type": "textarea",
      "label": "Your meals or dishes for the week"
    }
  ],
  outputLabel: "Your Grocery List",
  accentColor: "emerald",
}
