import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { Cart } from "@/shared/api/types";
import { useProductDetailActions } from "../index";

const cart = vi.hoisted(() => ({
  add: vi.fn(),
  remove: vi.fn(),
  update: vi.fn(),
}));

vi.mock("@/features/cart", () => ({
  useAddToCart: () => ({ mutateAsync: cart.add, isPending: false }),
  useRemoveCartItem: () => ({ mutateAsync: cart.remove, isPending: false }),
  useUpdateCartItem: () => ({ mutateAsync: cart.update, isPending: false }),
}));

it("uses only the selected variant, respects its cart cap, and serializes quantity changes", async () => {
  cart.add.mockResolvedValue(undefined);
  cart.update.mockResolvedValue(undefined);
  cart.remove.mockResolvedValue(undefined);

  const existingCart = {
    items: [{ id: "line-red", variantId: "red", quantity: 2, maxQuantity: 3 }],
  } as Cart;
  const { result, rerender } = renderHook(
    (variantId) =>
      useProductDetailActions({
        cart: existingCart,
        canAddToCart: true,
        resolvedVariantId: variantId,
        needsOptionSelection: false,
        variantUnavailable: false,
        maxQuantity: 5,
      }),
    { initialProps: "blue" },
  );

  expect(result.current.cartControl).toBeUndefined();
  await act(async () => {
    result.current.handleAddToCart();
    result.current.handleAddToCart();
  });
  expect(cart.add).toHaveBeenCalledExactlyOnceWith({
    variantId: "blue",
    quantity: 1,
    openDrawer: false,
  });

  rerender("red");
  expect(result.current.cartControl).toMatchObject({ quantity: 2, max: 3 });

  await act(async () => {
    result.current.cartControl?.onChange(4);
    result.current.cartControl?.onChange(3);
    result.current.cartControl?.onChange(3);
  });
  expect(cart.update).toHaveBeenCalledExactlyOnceWith({
    itemId: "line-red",
    quantity: 3,
  });

  await act(async () => {
    result.current.cartControl?.onChange(0);
  });
  expect(cart.remove).toHaveBeenCalledExactlyOnceWith("line-red");
});
