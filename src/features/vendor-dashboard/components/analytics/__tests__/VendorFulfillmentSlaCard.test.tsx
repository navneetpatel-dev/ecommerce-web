import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VendorFulfillmentSlaCard } from "../VendorFulfillmentSlaCard.component";

describe("Delivery SLA card", () => {
  it("explains the delivery target and shows the measured sample", () => {
    render(
      <VendorFulfillmentSlaCard
        sla={{
          targetHours: 72,
          deliveredCount: 4,
          onTimePercent: 75,
          latePercent: 25,
        }}
      />,
    );
    expect(
      screen.getByText(/delivery within 72 hours of order placement/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/4 deliveries with a recorded time/i),
    ).toBeInTheDocument();
    expect(screen.getByText("75.0%")).toBeInTheDocument();
    expect(screen.getByText("25.0%")).toBeInTheDocument();
  });

  it("shows an empty sample in place of fabricated percentages", () => {
    render(
      <VendorFulfillmentSlaCard
        sla={{
          targetHours: 72,
          deliveredCount: 0,
          onTimePercent: null,
          latePercent: null,
        }}
      />,
    );
    expect(
      screen.getByText("No recorded deliveries in this period."),
    ).toBeInTheDocument();
    expect(screen.queryByText("0.0%")).not.toBeInTheDocument();
  });
});
