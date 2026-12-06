import Destination from "../models/destination.model.js";

// Get destination suggestions
export const getDestinationSuggestions = async (req, res, next) => {
  try {
    // Get validated search query
    const { q } = req.validatedData.query;

    // Search published destinations
    const suggestions = await Destination.find({
      isPublished: true,
      name: { $regex: q, $options: "i" },
    })
      .select("name slug city state country")
      .sort({ name: 1 })
      .limit(10)
      .lean();

    // Send response
    res.status(200).json({
      success: true,
      results: suggestions.length,
      data: suggestions,
    });
  } catch (error) {
    next(error);
  }
};