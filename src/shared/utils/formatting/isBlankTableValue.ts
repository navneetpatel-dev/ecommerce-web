/** Nullish values and blank strings have no visible table value. */
export function isBlankTableValue(value: unknown): boolean {
  return value == null || (typeof value === "string" && value.trim() === "");
}
