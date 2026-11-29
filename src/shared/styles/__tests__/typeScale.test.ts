import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Size classes the theme does not define. Tailwind emits nothing for them, so
 * the text silently falls back to the 16px it inherits. The counts are the
 * uses that were already there: lower them as those are fixed, never raise them.
 */
const UNDEFINED_SIZES = {
  "text-body-xs": 38,
  "text-caption": 71,
  "text-heading-sm": 2,
  "text-body-base": 2,
} as const;

const source = readdirSync(join(process.cwd(), "src"), {
  recursive: true,
  encoding: "utf8",
})
  .filter((file) => /\.tsx?$/.test(file) && !file.includes("__tests__"))
  .map((file) => readFileSync(join(process.cwd(), "src", file), "utf8"))
  .join("\n");

describe("the type scale", () => {
  it.each(Object.entries(UNDEFINED_SIZES))(
    "gains no new use of %s",
    (name, allowed) => {
      const uses = source.match(new RegExp(`\\b${name}(?![\\w-])`, "g"));
      expect(uses?.length ?? 0).toBeLessThanOrEqual(allowed);
    },
  );
});
