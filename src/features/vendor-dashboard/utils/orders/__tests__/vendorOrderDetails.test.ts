import { expect, it } from "vitest";
import { getVendorOrderDetails } from "../vendorOrderDetails";

it("shows a settled seller refund even when the parent payment is paid", async () => {
  const details = await getVendorOrderDetails({
    order: { paymentStatus: "PAID" },
    paymentStatus: "REFUNDED",
    cancelRefundAmount: 199.7,
    cancelRefundStatus: "COMPLETED",
  });
  expect(details).toMatchObject({
    paymentStatus: "REFUNDED",
    razorpayRefundAmount: 199.7,
    refundStatus: "COMPLETED",
  });
});

it("retains the parent payment status for older seller records", async () => {
  const details = await getVendorOrderDetails({
    order: { paymentStatus: "PAID" },
  });
  expect(details.paymentStatus).toBe("PAID");
});
