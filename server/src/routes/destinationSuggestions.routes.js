import express from "express";

import {
  getDestinationSuggestions,
} from "../controllers/destinationSuggestions.controller.js";

import validateMiddleware from "../middleware/validate.middleware.js";

import {
  destinationSuggestionsSchema,
} from "../validators/destinationSuggestions.validator.js";

// Initialize router
const router = express.Router();

// Get destination suggestions
router.get(
  "/",
  validateMiddleware(destinationSuggestionsSchema),
  getDestinationSuggestions
);

export default router;