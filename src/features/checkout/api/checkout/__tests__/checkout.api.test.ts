import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { ApiError } from "@/shared/types/apiError.types";
import { checkoutApi } from "../checkout.api";
import { buildPlaceOrderPayload } from "../../../utils/checkout/placeOrderPayload.utils";

afterEach(() => vi.restoreAllMocks());

const key = "7bb29082-b534-4c58-8b16-9a16b86b8453";
const { payload } = buildPlaceOrderPayload({
  method: "cod",
  addressId: "address",
  couponCodes: [],
  shippingMethodByVendor: { seller: "STANDARD" },
  walletAmountToUse: 0,
  giftWrap: false,
  giftMessage: "",
  expectedGrandTotal: 700,
  quoteRevision: "reviewed-quote",
});

describe("checkout placement", () => {
  it("sends the reviewed quote and reuses the key when the first response is lost", async () => {
    const post = vi
      .spyOn(apiClient, "post")
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce({ orderId: "placed-order" });
    await expect(checkoutApi.placeOrder(payload, key)).resolves.toEqual({
      orderId: "placed-order",
    });
    expect(post.mock.calls[0]).toEqual(post.mock.calls[1]);
    expect(post).toHaveBeenCalledWith(
      "/api/checkout",
      expect.objectContaining({ quoteRevision: "reviewed-quote" }),
      { headers: { "Idempotency-Key": key } },
    );
  });

  it("leaves a changed quote for the customer to review instead of retrying it", async () => {
    const post = vi
      .spyOn(apiClient, "post")
      .mockRejectedValueOnce(
        new ApiError("CHECKOUT_QUOTE_CHANGED", "Review the updated order"),
      );
    await expect(checkoutApi.placeOrder(payload, key)).rejects.toMatchObject({
      code: "CHECKOUT_QUOTE_CHANGED",
    });
    expect(post).toHaveBeenCalledTimes(1);
  });
});
