import { render, screen } from "@testing-library/react";
import { describe, it, vi, expect } from "vitest";
import { AdminReportsPage } from "../pages/admin/AdminReportsPage.page";
import { VendorReportsPage } from "../pages/vendor/VendorReportsPage.page";
import {
  PERMISSIONS,
  type PermissionKey,
} from "@/shared/constants/permissions/permissions";

const access = vi.hoisted(() => ({ granted: new Set<string>() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("@/shared/hooks/auth/usePermissions.hook", () => ({
  usePermissions: () => ({
    hasAnyPermission: (...keys: PermissionKey[]) =>
      keys.some((key) => access.granted.has(key)),
  }),
}));
vi.mock("@/shared/components/display/EmptyState.component", () => ({
  EmptyState: () => <p>Denied</p>,
}));
vi.mock("../components/filters/ReportsWorkspace.component", () => ({
  ReportsWorkspace: ({ preferAudience }: { preferAudience?: string }) => (
    <p>{preferAudience ?? "platform"}</p>
  ),
}));

describe("reports access and data scope", () => {
  it.each([
    PERMISSIONS.COMMISSION_VIEW,
    PERMISSIONS.AUDIT_VIEW,
    PERMISSIONS.ORDER_MANAGE,
  ])("keeps %s in the platform workspace", (permission) => {
    access.granted = new Set([permission]);
    const { rerender } = render(<AdminReportsPage />);
    expect(screen.getByText("platform")).toBeInTheDocument();
    rerender(<VendorReportsPage />);
    expect(screen.getByText("Denied")).toBeInTheDocument();
  });
  it.each([
    PERMISSIONS.PAYOUT_VIEW,
    PERMISSIONS.SUBORDER_MANAGE,
    PERMISSIONS.PRODUCT_UPDATE,
  ])("keeps %s in the vendor workspace", (permission) => {
    access.granted = new Set([permission]);
    const { rerender } = render(<VendorReportsPage />);
    expect(screen.getByText("vendor")).toBeInTheDocument();
    rerender(<AdminReportsPage />);
    expect(screen.getByText("Denied")).toBeInTheDocument();
  });
});
