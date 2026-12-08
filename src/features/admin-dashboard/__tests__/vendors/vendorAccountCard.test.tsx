import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { VendorDetail } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";

const mutateAsync = vi.fn();
vi.mock("@/features/vendors", () => ({
  useUpdateVendor: () => ({ mutateAsync, isPending: false }),
}));
vi.mock("../../components/vendors/VendorAnonymizeAction.component", () => ({
  VendorAnonymizeAction: () => null,
}));

import { VendorAccountCard } from "../../components/vendors/VendorAccountCard.component";

const vendor = {
  id: "v1",
  businessName: "Nova Store",
  description: "",
  commissionRate: 12,
  returnShippingFee: null,
  codEnabled: true,
} as unknown as VendorDetail;

const edit = adminControlsLabels.account.edit;

// jsdom has no ResizeObserver, which the checkbox measures itself with.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

async function openAndRename(name: string) {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: edit }));
  const field = screen.getByDisplayValue("Nova Store");
  await user.clear(field);
  await user.type(field, name);
  return user;
}

const submit = (user: ReturnType<typeof userEvent.setup>) =>
  user.click(screen.getByRole("button", { name: LABELS.save }));

describe("editing a store from its Account card", () => {
  beforeEach(() => {
    mutateAsync.mockReset();
  });

  it("saves the change and closes", async () => {
    mutateAsync.mockResolvedValue({});
    const onChanged = vi.fn();
    render(<VendorAccountCard vendor={vendor} onChanged={onChanged} />);
    await submit(await openAndRename("Nova Two"));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(mutateAsync).toHaveBeenCalledWith(
      expect.objectContaining({
        businessName: "Nova Two",
        commissionRate: 12,
        returnShippingFee: null,
      }),
    );
    expect(onChanged).toHaveBeenCalled();
  });

  it("stays open when the save fails", async () => {
    mutateAsync.mockImplementation(async () => {
      throw new Error("nope");
    });
    const onChanged = vi.fn();
    render(<VendorAccountCard vendor={vendor} onChanged={onChanged} />);
    await submit(await openAndRename("Nova Two"));
    await waitFor(() => expect(mutateAsync).toHaveBeenCalled());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onChanged).not.toHaveBeenCalled();
  });

  it("forgets what was typed when closed without saving", async () => {
    render(<VendorAccountCard vendor={vendor} onChanged={vi.fn()} />);
    const user = await openAndRename("Half typed");
    await user.keyboard("{Escape}");
    await user.click(screen.getByRole("button", { name: edit }));
    expect(screen.getByDisplayValue("Nova Store")).toBeInTheDocument();
    expect(mutateAsync).not.toHaveBeenCalled();
  });
});
