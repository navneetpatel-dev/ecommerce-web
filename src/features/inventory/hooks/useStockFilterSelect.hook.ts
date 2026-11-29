const ANY = "__ALL__";

/** A select cannot hold an empty value, so "nothing chosen" travels as a placeholder. */
export function useStockFilterSelect(
  value: string,
  onChange: (value: string) => void,
) {
  return {
    anyValue: ANY,
    value: value || ANY,
    handleChange: (next: string) => onChange(next === ANY ? "" : next),
  };
}
