import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { returnsApi } from "@/features/returns";
import { LABELS } from "@/shared/constants/labels";
import { buildReturnRowActions } from "../../utils/returns/returnRowActions";

const row = (status: string, type = "EXCHANGE") => ({
  id: "r1",
  status,
  type,
});
const show = (value: ReturnType<typeof row>) =>
  render(<>{buildReturnRowActions(value, vi.fn())}</>);
const action = (name: string) => screen.queryByRole("button", { name });

describe("calling off an approved exchange", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(["APPROVED", "PICKUP_SCHEDULED"])(
    "is offered while %s, with a reason, and releases the held stock",
    async (status) => {
      const transition = vi
        .spyOn(returnsApi, "transition")
        .mockResolvedValue({} as never);
      show(row(status));
      const user = userEvent.setup();
      await user.click(action(LABELS.callOffExchange)!);
      expect(screen.getByRole("dialog")).toHaveTextContent("goes back on sale");
      await user.type(screen.getByRole("textbox"), "Customer kept it");
      await user.click(
        screen.getAllByRole("button", { name: LABELS.callOffExchange }).at(-1)!,
      );
      expect(transition).toHaveBeenCalledWith(
        "r1",
        "REJECTED",
        "Customer kept it",
      );
    },
  );

  it("is not offered for a refund, or once picked up", () => {
    show(row("APPROVED", "REFUND"));
    expect(action(LABELS.callOffExchange)).toBeNull();
    show(row("RECEIVED"));
    expect(action(LABELS.callOffExchange)).toBeNull();
  });

  it("tells the approver that stock is held", async () => {
    show(row("REQUESTED"));
    await userEvent.setup().click(action(LABELS.approve)!);
    expect(screen.getByRole("dialog")).toHaveTextContent("held out of stock");
  });
});

describe("recording receipt", () => {
  it("tells an exchange approver to dispatch the replacement", async () => {
    show(row("PICKUP_SCHEDULED"));
    await userEvent.setup().click(action(LABELS.returnMarkReceived)!);
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "You can then dispatch the replacement.",
    );
    expect(screen.getByRole("dialog")).not.toHaveTextContent("refund");
  });

  it("explains the refund when recording receipt for a refund return", async () => {
    show(row("PICKUP_SCHEDULED", "REFUND"));
    await userEvent.setup().click(action(LABELS.returnMarkReceived)!);
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "This issues the customer's refund.",
    );
  });
});
