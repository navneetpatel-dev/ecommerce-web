import { render, renderHook, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { useAdminOrderRowActions } from "../useAdminOrderRowActions";

const allowed = vi.hoisted(() => vi.fn());
vi.mock("@/shared/hooks/auth/usePermissions.hook", () => ({
  usePermissions: () => ({ hasPermission: allowed }),
}));
vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: vi.fn() }),
}));
vi.mock("../../../components/orders/AdminOrderShipmentAction", () => ({
  AdminOrderShipmentAction: () => null,
}));
vi.mock("../../../components/shared/AdminConfirmAction.component", () => ({
  AdminConfirmAction: ({ label }: { label: string }) => (
    <button>{label}</button>
  ),
}));

describe("whole-order refund retry", () => {
  it.each([
    [true, "FAILED", 619.5, true],
    [false, "FAILED", 619.5, false],
    [true, "FAILED", null, false],
    [true, "INITIATED", 619.5, false],
    [true, "COMPLETED", 619.5, false],
  ] as const)(
    "permission %s, refund %s, amount %s shows action %s",
    (permitted, cancelRefundStatus, cancelRefundAmount, visible) => {
      allowed.mockImplementation(
        (key) => permitted && key === PERMISSIONS.ORDER_REFUND,
      );
      const { result } = renderHook(useAdminOrderRowActions);
      const row = {
        id: "order",
        status: "CANCELLED",
        cancelRefundStatus,
        cancelRefundAmount,
      };
      render(<>{result.current(row, vi.fn())}</>);
      expect(
        Boolean(screen.queryByRole("button", { name: LABELS.retryRefund })),
      ).toBe(visible);
    },
  );
});
