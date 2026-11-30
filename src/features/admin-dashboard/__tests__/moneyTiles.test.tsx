import { readFileSync } from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { Banknote } from "lucide-react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { StatCard } from "@/shared/components/display/StatCard.component";
import { AnalyticsMetricCard } from "../components/analytics/AnalyticsMetricCard.component";
import { MetricCard } from "../components/shared/MetricCard.component";
import { CashbackWriteOffMetrics } from "../components/wallet/AdminCashbackWriteOffPanel/CashbackWriteOffMetrics.component";

const FIGURE = "₹12,06,76,836.00";

const tiles: [string, ReactElement][] = [
  [
    "analytics",
    <AnalyticsMetricCard key="a" title="GMV" value={FIGURE} icon={Banknote} />,
  ],
  ["finance", <MetricCard key="m" label="GMV" value={FIGURE} />],
  ["shared stat", <StatCard key="s" title="GMV" value={FIGURE} />],
  [
    "cashback",
    <CashbackWriteOffMetrics
      key="c"
      recoveredTotal={FIGURE}
      writtenOffTotal="₹0.00"
    />,
  ],
];

describe("money tiles", () => {
  /** The size follows the tile's width and the figure's length (see `fit-figure`). */
  it.each(tiles)("size a long figure to fit: the %s tile", (_, tile) => {
    render(tile);
    const figure = screen.getByText(FIGURE);
    expect(figure).toHaveClass("fit-figure");
    expect(figure.style.getPropertyValue("--figure-chars")).toBe(
      String(FIGURE.length),
    );
    expect(figure.closest(".\\@container")).not.toBeNull();
  });

  it("have that sizing rule in the stylesheet", () => {
    const css = readFileSync(
      path.resolve(__dirname, "../../../shared/styles/globals.css"),
      "utf8",
    );
    expect(css).toContain("@utility fit-figure {");
  });
});
