import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { Address } from "@/shared/api/types";
import * as serviceability from "@/shared/api/serviceability.api";
import { LABELS } from "@/shared/constants/labels";
import { afterEach, expect, it, vi } from "vitest";
import { AddressStep } from "../AddressStep.component";

const selectedAddress: Address = {
  id: "first",
  userId: "shopper",
  line1: "721 Church Street",
  line2: "Flat 13",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  pincode: "560001",
  recipientName: "Rohit Shah",
  recipientPhone: "9876543210",
  isDefault: true,
};
const otherAddress: Address = {
  ...selectedAddress,
  id: "second",
  line1: "146 Gandhi Nagar",
  line2: null,
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400001",
  isDefault: false,
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("edits the prefilled address in checkout without selecting it", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  const lookup = vi
    .spyOn(serviceability, "validateDeliveryPincode")
    .mockImplementation(async (pincode) => ({ valid: pincode !== "899999" }));
  const onSelect = vi.fn();
  const onCreateAddress = vi.fn();
  const onUpdateAddress = vi.fn().mockResolvedValue(undefined);
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AddressStep
        addresses={[selectedAddress, otherAddress]}
        selectedId={selectedAddress.id}
        onSelect={onSelect}
        onContinue={vi.fn()}
        onCreateAddress={onCreateAddress}
        onUpdateAddress={onUpdateAddress}
      />
    </QueryClientProvider>,
  );

  const backToCart = screen.getByRole("link", { name: LABELS.backToCart });
  expect(backToCart).toHaveAttribute("href", "/cart");
  expect(backToCart.closest("[data-sticky-purchase-bar]")).toContainElement(
    screen.getByRole("button", { name: LABELS.continueToShipping }),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Edit address at 146 Gandhi Nagar" }),
  );
  const dialog = within(
    await screen.findByRole("dialog", { name: LABELS.editAddress }),
  );
  const pincode = dialog.getByLabelText(LABELS.addressPincode, {
    exact: false,
  });
  expect(
    dialog.getByLabelText(LABELS.addressLine1, { exact: false }),
  ).toHaveValue("146 Gandhi Nagar");
  expect(pincode).toHaveValue("400001");
  expect(onSelect).not.toHaveBeenCalled();

  fireEvent.change(pincode, { target: { value: "899999" } });
  expect(await dialog.findByText("Invalid pincode")).toBeVisible();
  expect(
    dialog.getByRole("button", { name: LABELS.saveAddress }),
  ).toBeDisabled();
  expect(onUpdateAddress).not.toHaveBeenCalled();

  fireEvent.change(pincode, { target: { value: "400002" } });
  await waitFor(() =>
    expect(
      dialog.getByRole("button", { name: LABELS.saveAddress }),
    ).toBeEnabled(),
  );
  fireEvent.submit(
    dialog.getByRole("button", { name: LABELS.saveAddress }).closest("form")!,
  );
  await waitFor(() =>
    expect(onUpdateAddress).toHaveBeenCalledWith(
      otherAddress.id,
      expect.objectContaining({ line1: "146 Gandhi Nagar", pincode: "400002" }),
    ),
  );
  await waitFor(() =>
    expect(
      screen.queryByRole("dialog", { name: LABELS.editAddress }),
    ).toBeNull(),
  );
  expect(lookup).toHaveBeenLastCalledWith("400002", expect.any(AbortSignal));
  expect(onCreateAddress).not.toHaveBeenCalled();
  expect(onSelect).not.toHaveBeenCalled();
});

it.each([
  { invalidPincode: true, message: "Invalid pincode" },
  { invalidPincode: false, message: "Not deliverable" },
])(
  "shows $message and the error border on the selected address only",
  ({ invalidPincode, message }) => {
    const client = new QueryClient();
    const blockedArea = {
      pincode: selectedAddress.pincode,
      isChecking: false,
      status: {
        known: true,
        serviceable: false,
        invalidPincode,
        unserviceableVendorIds: [],
        estimatedDays: null,
        freeShippingThreshold: null,
      },
    };
    const handlers = {
      onSelect: vi.fn(),
      onContinue: vi.fn(),
      onCreateAddress: vi.fn(),
      onUpdateAddress: vi.fn(),
    };
    const step = (selectedId: string) => (
      <QueryClientProvider client={client}>
        <AddressStep
          addresses={[selectedAddress, otherAddress]}
          selectedId={selectedId}
          deliveryArea={blockedArea}
          {...handlers}
        />
      </QueryClientProvider>
    );
    const { rerender } = render(step(selectedAddress.id));
    const selectedCard = screen
      .getByRole("button", { name: "Edit address at 721 Church Street" })
      .closest("li")!;
    const otherCard = screen
      .getByRole("button", { name: "Edit address at 146 Gandhi Nagar" })
      .closest("li")!;

    const warning = within(selectedCard).getByRole("alert");
    expect(warning).toHaveTextContent(message);
    expect(
      within(selectedCard).getByRole("button", { pressed: true }),
    ).toHaveAccessibleDescription(message);
    expect(screen.getAllByText(message)).toHaveLength(1);
    expect(selectedCard).toHaveClass("border-danger");
    expect(otherCard).not.toHaveClass("border-danger");
    expect(
      screen.getByRole("button", { name: LABELS.continueToShipping }),
    ).toBeDisabled();

    rerender(step(otherAddress.id));
    expect(screen.queryByText(message)).not.toBeInTheDocument();
    expect(selectedCard).not.toHaveClass("border-danger");
    expect(otherCard).toHaveClass("border-brand");
  },
);
