import { z } from "zod";

// Validate destination suggestion query parameters
export const destinationSuggestionsSchema = z.object({
  query: z.object({
    q: z.string()
      .trim()
      .min(2, "Search query must contain at least 2 characters")
      .max(100, "Search query cannot exceed 100 characters"),
  }),
});