import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("scrollbar space", () => {
  it("is reserved for the page and every vertical scroll area", () => {
    const css = readFileSync(
      join(process.cwd(), "src/shared/styles/globals.css"),
      "utf8",
    );
    expect(css).toMatch(
      /html,\s*\[class\*="overflow-y-auto"\],\s*\[class\*="overflow-auto"\],\s*\[class\*="overflow-y-scroll"\]\s*\{\s*scrollbar-gutter: stable;/,
    );
  });
});
