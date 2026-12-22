export const REVIEW_RATING_OPTIONS = ["5", "4", "3", "2", "1"].map((value) => ({
  value,
  label: value === "1" ? "1 Star" : value + " Stars",
}));
