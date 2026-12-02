import { expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { shippingApi } from "../shipping.api";

vi.mock("@/shared/api/client/client", () => ({
  apiClient: { post: vi.fn() },
}));

it("uses the updated shipment timestamp after rescheduling delivery", async () => {
  const updatedAt = "2026-12-02T10:00:00Z";
  vi.mocked(apiClient.post).mockResolvedValue({
    status: "IN_TRANSIT",
    trackingNumber: "TRK1",
    updatedAt,
  });

  const result = await shippingApi.reschedule("TRK1", {
    date: "2026-12-03",
    window: "MORNING",
  });

  expect(result).toMatchObject({
    trackingNumber: "TRK1",
    status: "IN_TRANSIT",
    lastUpdate: updatedAt,
  });
});
