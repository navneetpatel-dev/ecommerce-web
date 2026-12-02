import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { useTrackingResult } from "../useTrackingResult.hook";

const session = vi.hoisted(() => ({ id: undefined as string | undefined }));

vi.mock("@/shared/stores/auth/auth.store", () => ({
  useAuthStore: (select: (state: { currentUser: { id?: string } }) => string) =>
    select({ currentUser: { id: session.id } }),
}));

const failedShipment = {
  status: SHIPMENT_STATUS.FAILED,
  lastUpdate: "2026-12-02T10:00:00Z",
  subOrder: { order: { userId: "shopper" } },
  codAmount: 125,
  codCollected: false,
};

describe("tracking a shipment", () => {
  it.each(["shopper", "vendor", undefined])(
    "offers failed delivery rescheduling only to the owning shopper (%s)",
    (userId) => {
      session.id = userId;
      const { result } = renderHook(() => useTrackingResult(failedShipment));
      expect(result.current.canReschedule).toBe(userId === "shopper");
    },
  );

  it.each([SHIPMENT_STATUS.RTO_INITIATED, SHIPMENT_STATUS.RTO_DELIVERED])(
    "shows that cash was not collected and hides redelivery for %s",
    (status) => {
      session.id = "shopper";
      const { result } = renderHook(() =>
        useTrackingResult({ ...failedShipment, status }),
      );
      expect(result.current.canReschedule).toBe(false);
      expect(result.current.codLabel).toContain("(not collected)");
    },
  );

  it("still shows cash as collected after a successful COD delivery", () => {
    const { result } = renderHook(() =>
      useTrackingResult({
        ...failedShipment,
        status: SHIPMENT_STATUS.DELIVERED,
        codCollected: true,
      }),
    );
    expect(result.current.codLabel).toContain("(collected)");
  });
});
