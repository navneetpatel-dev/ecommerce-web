import type { CSSProperties } from "react";

/** Tells the `fit-figure` class how long the figure is, so it can size it to its tile. */
export function fitFigureStyle(figure: unknown): CSSProperties | undefined {
  if (typeof figure !== "string" && typeof figure !== "number") return;
  return { "--figure-chars": String(figure).length } as CSSProperties;
}
