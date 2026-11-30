import { describe, expect, it } from "vitest";
import { cn } from "../cn";

describe("cn keeps a text size and a colour together", () => {
  it.each(["h1", "h2", "h3", "body", "body-sm", "caption"])(
    "for text-%s",
    (size) => {
      expect(cn(`text-${size}`, "text-ink-muted")).toBe(
        `text-${size} text-ink-muted`,
      );
      expect(cn("text-ink-muted", `text-${size}`)).toBe(
        `text-ink-muted text-${size}`,
      );
    },
  );

  it("lets a later size replace an earlier one", () => {
    expect(cn("text-body-sm text-ink", "text-caption")).toBe(
      "text-ink text-caption",
    );
  });
});
