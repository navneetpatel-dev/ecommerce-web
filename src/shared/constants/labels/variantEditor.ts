/** A variant's options, weight and low-stock level in the product editor. */
export const variantEditorLabels = {
  variantOptionNotSet: "Not set",
  variantOptionName: "Other option name",
  variantOptionValue: "Value",
  variantAddOption: "Add another option",
  variantRemoveOption: "Remove option",
  variantOptionsNeedCategory:
    "Choose a category above to pick from its options.",
  variantOptionsFailed:
    "Could not load the category's options. Type them as other options.",
  variantChoiceYes: "Yes",
  variantChoiceNo: "No",
  variantWeight: "Weight (g)",
  variantWeightHint: "Used for shipping. 500 g if left empty.",
  variantWeightInvalid: "Enter a whole number of grams from 1 to 10,00,000.",
  variantLowStockAt: "Low stock at",
  variantLowStockAtHint: "Warn at this level. 5 if left empty.",
  variantLowStockAtInvalid: "Enter a whole number from 0 to 1,00,000.",
} as const;
