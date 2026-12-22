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

describe("return action eligibility", () => {
  it.each(["FAILED", "PENDING", "INITIATED"])(
    "blocks closure and offers retry only on failure for a %s refund",
    (refundStatus) => {
      const value = {
        ...row("RECEIVED", "REFUND"),
        disputeStatus: "REJECTED",
        refundStatus,
        razorpayRefundAmount: 619.5,
      };
      show(value);
      expect(action(LABELS.returnClose)).toBeNull();
      expect(action(LABELS.returnReleaseRefund)).toBeNull();
      expect(Boolean(action(LABELS.retryRefund))).toBe(
        refundStatus === "FAILED",
      );
    },
  );

  it("allows pickup after an early refund", () => {
    show(row("REFUNDED", "REFUND"));
    expect(action(LABELS.returnSchedulePickup)).toBeEnabled();
  });

  it("prevents another pickup or dispute after restocking", () => {
    const value = {
      ...row("REFUNDED", "REFUND"),
      receivedAt: "2026-12-20T10:00:00Z",
      restockedAt: "2026-12-20T11:00:00Z",
    };
    show(value);
    expect(action(LABELS.returnSchedulePickup)).toBeNull();
    expect(action("Dispute returned item")).toBeNull();
    expect(action(LABELS.returnClose)).toBeEnabled();
  });

  it.each([0, 1940.18])("protects a recorded refund of %s", (refundAmount) => {
    const value = { ...row("REJECTED", "REFUND"), refundAmount };
    show(value);
    expect(action(LABELS.delete)).toBeNull();
    const pickup = {
      ...value,
      status: "PICKUP_SCHEDULED",
      refundStatus: "NONE",
    };
    show(pickup);
    expect(action(LABELS.returnRetryPickup)).toBeNull();
    expect(action(LABELS.returnCloseFailedPickup)).toBeNull();
  });

  it("offers retry and closure for an outstanding pickup", () => {
    const value = { ...row("PICKUP_SCHEDULED"), refundStatus: "NONE" };
    show(value);
    expect(action(LABELS.returnRetryPickup)).toBeEnabled();
    expect(action(LABELS.returnCloseFailedPickup)).toBeEnabled();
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
