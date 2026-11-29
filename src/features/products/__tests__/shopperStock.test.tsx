import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { ProductCompareCard } from "../components/compare/ProductCompareSection/ProductCompareCard.component";
import { PriceAvailabilityBlock } from "../components/detail/ProductDetailContent/PriceAvailabilityBlock.component";
import { VariantPriceStockSection } from "../components/variants/VariantSelector/VariantPriceStockSection.component";
import { addProductDetailRows } from "../utils/specs/productDetailRows";
import type { SpecRow } from "../types/specs/specifications.types";

const block = (displayStock: number) => (
  <PriceAvailabilityBlock
    displayPrice={100}
    compareAtPrice={null}
    showMrp={false}
    discountPercent={null}
    gstPercentage={0}
    taxInclusiveEstimate={null}
    hsnCode={null}
    sku={undefined}
    needsOptionSelection={false}
    variantUnavailable={false}
    displayStock={displayStock}
  />
);

describe("what a shopper is told about stock", () => {
  it.each([
    [384, "In stock"],
    [11, "In stock"],
    [10, "Only 10 left"],
    [1, "Only 1 left"],
    [0, "Out of stock"],
  ])("%i units reads as %s on the product page", (stock, text) => {
    render(block(stock));
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it("says the same in the option picker", () => {
    render(<VariantPriceStockSection currentPrice={1} currentStock={8} />);
    expect(screen.getByText("Only 8 left")).toBeInTheDocument();
  });

  it("never prints a large count when comparing", () => {
    render(
      <ProductCompareCard
        product={
          { name: "Mug", stock: 99, avgRating: 4, reviewCount: 1 } as never
        }
      />,
    );
    expect(screen.getByText(LABELS.inStock)).toBeInTheDocument();
    expect(screen.queryByText(/99/)).toBeNull();
  });

  it("never prints a large count among the product details", () => {
    const rows: SpecRow[] = [];
    addProductDetailRows(rows, new Set(), {
      specs: {},
      displayStock: 99,
    } as never);
    const stock = rows.find((row) => row.label === LABELS.stock);
    expect(stock?.value).toBe(LABELS.inStock);
  });
});
