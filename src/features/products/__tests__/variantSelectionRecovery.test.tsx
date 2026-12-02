import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import type { ProductVariant } from "@/shared/api/types";
import { useVariantSelection } from "../hooks/variants/useVariantSelection.hook";

const variants = [
  { id: "a", sku: "A", attributes: {}, price: 100, stock: 2 },
  { id: "b", sku: "B", attributes: {}, price: 200, stock: 3 },
] as ProductVariant[];

describe("legacy variant selection and shared URLs", () => {
  it("offers distinct SKU choices for legacy variants without options", () => {
    const { result } = renderHook(() => useVariantSelection(variants, 100, 5));
    expect(result.current.attributeGroups).toEqual({ SKU: ["A", "B"] });
    expect(result.current.variantId).toBe("a");
    act(() => result.current.selectValue("SKU", "B"));
    expect(result.current.variantId).toBe("b");
    expect(result.current.currentPrice).toBe(200);
  });
  it("updates selection when only the URL variant changes", () => {
    const { result, rerender } = renderHook(
      ({ initialVariantId }) =>
        useVariantSelection(variants, 100, 5, { initialVariantId }),
      { initialProps: { initialVariantId: "a" } },
    );
    rerender({ initialVariantId: "b" });
    expect(result.current.variantId).toBe("b");
  });
});
