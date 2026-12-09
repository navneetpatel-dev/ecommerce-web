import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { checkoutApi } from "@/features/checkout";
import { ERROR_CODES } from "@/shared/constants/http/errors";
import { ApiError } from "@/shared/types/apiError.types";
import { LABELS } from "@/shared/constants/labels";
import { useDeliveryLocationStore } from "@/shared/stores/delivery-location/deliveryLocation.store";
import { ProductDeliveryCheck } from "../ProductDeliveryCheck.component";

afterEach(() => {
  useDeliveryLocationStore.getState().clearDeliveryLocation();
  vi.restoreAllMocks();
});

it("distinguishes invalid pincodes, confirmed no delivery, and retryable errors", async () => {
  const getRates = vi
    .spyOn(checkoutApi, "getShippingRates")
    .mockRejectedValueOnce(new Error("Shipping unavailable"))
    .mockResolvedValueOnce([])
    .mockRejectedValueOnce(new Error("Shipping unavailable again"))
    .mockResolvedValueOnce([
      {
        method: "EXPRESS",
        cost: 129,
        estimatedDays: 2,
        shippingDisplayKey: "PAID",
      },
    ])
    .mockRejectedValueOnce(
      new ApiError(ERROR_CODES.PINCODE_INVALID, "Invalid pincode"),
    );
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const onBlockedChange = vi.fn();
  const user = userEvent.setup();

  render(
    <QueryClientProvider client={queryClient}>
      <ProductDeliveryCheck
        productId="product"
        variantId="variant"
        onBlockedChange={onBlockedChange}
      />
    </QueryClientProvider>,
  );

  const field = screen.getByRole("textbox", {
    name: LABELS.enterDeliveryPincode,
  });
  const check = screen.getByRole("button", { name: LABELS.checkPincode });
  await user.type(field, "560001");
  await user.click(check);
  expect(await screen.findByText(LABELS.deliveryCheckFailed)).toBeVisible();
  expect(
    screen.queryByText(LABELS.deliveryNotServiceable),
  ).not.toBeInTheDocument();
  expect(onBlockedChange).toHaveBeenLastCalledWith(false);

  await user.click(check);
  expect(await screen.findByText(LABELS.deliveryNotServiceable)).toBeVisible();
  await waitFor(() => expect(onBlockedChange).toHaveBeenLastCalledWith(true));

  await user.click(check);
  expect(await screen.findByText(LABELS.deliveryCheckFailed)).toBeVisible();
  expect(
    screen.queryByText(LABELS.deliveryNotServiceable),
  ).not.toBeInTheDocument();
  await waitFor(() => expect(onBlockedChange).toHaveBeenLastCalledWith(false));

  await user.type(field, "{Enter}");
  expect(await screen.findByText(/Arrives in 2 days/)).toBeVisible();
  expect(
    screen.queryByText(LABELS.deliveryCheckFailed),
  ).not.toBeInTheDocument();
  expect(onBlockedChange).toHaveBeenLastCalledWith(false);
  await user.clear(field);
  await user.type(field, "899999");
  await user.click(check);
  expect(await screen.findByText(LABELS.deliveryPincodeNotFound)).toBeVisible();
  expect(
    screen.queryByText(LABELS.deliveryNotServiceable),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByText(LABELS.deliveryCheckFailed),
  ).not.toBeInTheDocument();
  expect(onBlockedChange).toHaveBeenLastCalledWith(false);

  await user.clear(field);
  expect(
    screen.queryByText(LABELS.deliveryPincodeNotFound),
  ).not.toBeInTheDocument();
  expect(getRates.mock.calls.map(([pincode]) => pincode)).toEqual([
    "560001",
    "560001",
    "560001",
    "560001",
    "899999",
  ]);
});
