import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CardDetails } from "../CardDetails.component";
import type { ProductListItem } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";

// The cashback badge fetches live offers; this test is about the price row.
vi.mock("@/features/cashback", () => ({ CashbackOfferBadge: () => null }));

const product: ProductListItem = {
  id: "product-1",
  slug: "product-1",
  name: "Test product",
  basePrice: 100,
  displayPrice: 118,
  compareAtPrice: 150,
  discountPercent: 33,
  showMrp: false,
  avgRating: 0,
  reviewCount: 0,
  imageUrl: "",
  stock: 1,
  vendor: {
    id: "vendor-1",
    businessName: "Seller",
    slug: "seller",
    logoUrl: null,
  },
};

describe("CardDetails", () => {
  it("uses one product link for the name, price, and review text", () => {
    render(<CardDetails product={product} price={118} showMrp={false} />);

    const link = screen.getByRole("link", { name: product.name });
    expect(link).toHaveAttribute("href", "/products/product-1");
    expect(link).toContainElement(
      screen.getByRole("heading", { name: product.name }),
    );
    expect(link).toContainElement(screen.getByText("₹118.00"));
    for (const reviewText of screen.getAllByText(LABELS.noReviewsYet)) {
      expect(link).toContainElement(reviewText);
    }
  });

  it("shows MRP only when the backend showMrp key is true", () => {
    const { rerender } = render(
      <CardDetails product={product} price={118} showMrp={false} />,
    );
    expect(screen.queryByText("₹150.00")).not.toBeInTheDocument();

    rerender(<CardDetails product={product} price={118} showMrp />);
    expect(screen.getByText("₹150.00")).toBeInTheDocument();
  });

  it("shows the GST-inclusive price, not the price before GST", () => {
    render(<CardDetails product={product} price={118} showMrp={false} />);
    expect(screen.getByText("₹118.00")).toBeInTheDocument();
    expect(screen.queryByText("₹100.00")).not.toBeInTheDocument();
  });
});
