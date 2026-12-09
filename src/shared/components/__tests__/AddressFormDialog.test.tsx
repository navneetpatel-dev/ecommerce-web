import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { Address } from "@/shared/api/types";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as serviceability from "@/shared/api/serviceability.api";
import { LABELS } from "@/shared/constants/labels";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AddressFormBody } from "../AddressFormDialog/AddressFormBody.component";
import { AddressFormDialog } from "../AddressFormDialog.component";

describe("AddressFormDialog", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("opens without repeatedly resetting manual form errors", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <AddressFormDialog
          open
          onOpenChange={vi.fn()}
          onSubmit={vi.fn()}
          hasAddresses={false}
        />
      </QueryClientProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "New address" }),
    ).toBeInTheDocument();
  });

  const existingAddress: Address = {
    id: "address",
    userId: "user",
    line1: "1 MG Road",
    line2: null,
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    recipientName: "Meera Rao",
    recipientPhone: "9876543210",
    pincode: "560001",
    isDefault: true,
  };

  it.each([
    { mode: "creating", address: undefined },
    { mode: "editing", address: existingAddress },
  ])(
    "checks the sixth digit while $mode and keeps Save disabled until confirmed",
    async ({ address }) => {
      const onClose = vi.fn();
      const onSubmit = vi.fn().mockResolvedValue(undefined);
      let confirm: (result: { valid: boolean }) => void = () => {};
      const confirmation = new Promise<{ valid: boolean }>((resolve) => {
        confirm = resolve;
      });
      const checkPincode = vi
        .spyOn(serviceability, "validateDeliveryPincode")
        .mockImplementation((pincode) =>
          pincode === "899999"
            ? Promise.resolve({ valid: false })
            : confirmation,
        );

      render(
        <QueryClientProvider client={new QueryClient()}>
          <AddressFormBody
            address={address}
            hasAddresses={Boolean(address)}
            isPending={false}
            submitLabel={LABELS.saveAddress}
            onClose={onClose}
            onSubmit={onSubmit}
          />
        </QueryClientProvider>,
      );

      if (!address) {
        const fields = [
          [LABELS.addressRecipientName, "Meera Rao"],
          [LABELS.addressRecipientPhone, "9876543210"],
          [LABELS.addressLine1, "1 MG Road"],
          [LABELS.addressCity, "Bengaluru"],
          [LABELS.addressState, "Karnataka"],
        ] as const;
        for (const [label, value] of fields) {
          fireEvent.change(screen.getByLabelText(label, { exact: false }), {
            target: { value },
          });
        }
      }

      const pincode = screen.getByLabelText(LABELS.addressPincode, {
        exact: false,
      });
      const initialCalls = checkPincode.mock.calls.length;
      fireEvent.change(pincode, { target: { value: "89999" } });
      expect(checkPincode).toHaveBeenCalledTimes(initialCalls);
      expect(
        screen.getByRole("button", { name: LABELS.saveAddress }),
      ).toBeDisabled();

      fireEvent.change(pincode, { target: { value: "899999" } });
      expect(await screen.findByText("Invalid pincode")).toBeVisible();
      expect(checkPincode).toHaveBeenLastCalledWith(
        "899999",
        expect.any(AbortSignal),
      );
      expect(pincode).toHaveAttribute("aria-invalid", "true");
      const save = screen.getByRole("button", { name: LABELS.saveAddress });
      expect(save).toBeDisabled();
      fireEvent.submit(save.closest("form")!);
      expect(onSubmit).not.toHaveBeenCalled();

      fireEvent.change(pincode, { target: { value: "560001" } });
      expect(screen.queryByText("Invalid pincode")).not.toBeInTheDocument();
      expect(screen.getByText(LABELS.checkingAddressPincode)).toBeVisible();
      expect(
        screen.getByRole("button", { name: LABELS.saveAddress }),
      ).toBeDisabled();
      await act(async () => confirm({ valid: true }));

      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: LABELS.saveAddress }),
        ).toBeEnabled(),
      );
      fireEvent.submit(
        screen
          .getByRole("button", { name: LABELS.saveAddress })
          .closest("form")!,
      );
      expect(onSubmit).toHaveBeenLastCalledWith(
        expect.objectContaining({ pincode: "560001" }),
      );
      await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    },
  );

  it("keeps Save disabled when validation fails temporarily and lets the customer retry", async () => {
    const lookup = vi
      .spyOn(serviceability, "validateDeliveryPincode")
      .mockRejectedValueOnce(new Error("Directory check failed"))
      .mockResolvedValueOnce({ valid: true });
    render(
      <QueryClientProvider client={new QueryClient()}>
        <AddressFormBody
          address={existingAddress}
          hasAddresses
          isPending={false}
          submitLabel={LABELS.saveAddress}
          onClose={vi.fn()}
          onSubmit={vi.fn()}
        />
      </QueryClientProvider>,
    );

    expect(
      await screen.findByText(LABELS.addressPincodeCheckFailed),
    ).toBeVisible();
    expect(screen.queryByText("Invalid pincode")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: LABELS.saveAddress }),
    ).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: LABELS.retry }));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: LABELS.saveAddress }),
      ).toBeEnabled(),
    );
    expect(lookup.mock.calls.map(([pincode]) => pincode)).toEqual([
      "560001",
      "560001",
    ]);
  });
});
