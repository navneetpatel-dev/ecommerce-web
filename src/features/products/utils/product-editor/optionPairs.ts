/** One option of a variant while it is being typed; either part may still be empty. */
export interface OptionPair {
  name: string;
  value: string;
}

/**
 * The options text ("Name: value; Name: value") as pairs, keeping half-typed ones exactly, so a
 * field never rewrites what is being typed.
 */
export function toOptionPairs(text: string): OptionPair[] {
  if (text === "") return [];
  return text.split(";").map((part, index) => {
    const entry = index === 0 ? part : part.replace(/^ /, "");
    const colon = entry.indexOf(":");
    if (colon < 0) return { name: entry, value: "" };
    return {
      name: entry.slice(0, colon),
      value: entry.slice(colon + 1).replace(/^ /, ""),
    };
  });
}

export function fromOptionPairs(pairs: OptionPair[]): string {
  return pairs.map(({ name, value }) => `${name}: ${value}`).join("; ");
}

/** The two characters that separate options cannot be part of one. */
export const asOptionName = (text: string) => text.replace(/[;:]/g, "");
export const asOptionValue = (text: string) => text.replace(/;/g, "");

/** Option names match the category's filters whatever their capitals. */
export const sameOptionName = (a: string, b: string) =>
  a.trim().toLowerCase() === b.trim().toLowerCase();
