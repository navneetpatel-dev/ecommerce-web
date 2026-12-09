import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { EligibleOfferItem } from "../EligibleOfferItem.component";

describe("EligibleOfferItem", () => {
  it("renders offer code, benefit name, and detail with copy support", async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText: writeTextMock },
    });

    render(
      <EligibleOfferItem
        offer={{
          code: "FESTIVE25",
          name: "25% off",
          type: "PERCENTAGE",
          discount: 250,
          minOrderValue: 1000,
          cashbackAmount: 0,
          priority: 0,
        }}
      />,
    );

    expect(screen.getByText("FESTIVE25")).toBeDefined();
    expect(screen.getByText("25% off")).toBeDefined();
    expect(screen.getByText(/Save ₹250/)).toBeDefined();
    expect(screen.getByText(/Min order ₹1,000/)).toBeDefined();

    const copyBtn = screen.getByLabelText("Copy coupon code FESTIVE25");
    fireEvent.click(copyBtn);

    expect(writeTextMock).toHaveBeenCalledWith("FESTIVE25");
    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        LABELS.offerCodeCopied,
      );
      expect(copyBtn).toHaveTextContent("FESTIVE25");
    });
  });

  it("lets a long saving wrap, and never cuts the offer's name short", () => {
    render(
      <EligibleOfferItem
        offer={{
          code: "WEEKEND97",
          name: "Buy one, get one",
          type: "PERCENTAGE",
          discount: 250,
          minOrderValue: 499,
          cashbackAmount: 0,
          priority: 0,
        }}
      />,
    );

    const detail = screen.getByText(/Save ₹250/);
    const copyButton = screen.getByRole("button", {
      name: /copy coupon code/i,
    });
    expect(detail.compareDocumentPosition(copyButton)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(copyButton).toHaveClass("min-h-11");
    expect(screen.getByText("Buy one, get one")).not.toHaveClass("truncate");
  });
});
