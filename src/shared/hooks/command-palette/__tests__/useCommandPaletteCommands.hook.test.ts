import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { ROLES } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useCommandPaletteCommands } from "../useCommandPaletteCommands.hook";

let mockRole: string | undefined;

vi.mock("@/shared/hooks/theme/useThemePalette.hook", () => ({
  useThemePalette: () => ({ mode: "dark", toggleMode: vi.fn() }),
}));

vi.mock("@/shared/stores/auth/auth.store", () => ({
  useAuthStore: (
    selector: (s: { currentUser: { role?: string } | null }) => unknown,
  ) => selector({ currentUser: mockRole ? { role: mockRole } : null }),
}));

describe("useCommandPaletteCommands", () => {
  beforeEach(() => {
    mockRole = undefined;
  });

  it("never exposes broken /bug-reports or /vendor/products/new paths", () => {
    const { result } = renderHook(() => useCommandPaletteCommands());
    const paths = result.current.map((c) => c.path).filter(Boolean);
    expect(paths).not.toContain("/bug-reports");
    expect(paths).not.toContain("/vendor/products/new");
    expect(paths).toContain(PATHS.bugReports);
    expect(paths).toContain(PATHS.supportTickets);
    expect(paths).toContain(PATHS.vendor.productCreateQuery);
  });

  it("routes support tickets and bug reports to admin workspace for SUPER_ADMIN", () => {
    mockRole = ROLES.SUPER_ADMIN;
    const { result } = renderHook(() => useCommandPaletteCommands());
    const byId = Object.fromEntries(result.current.map((c) => [c.id, c.path]));
    expect(byId["nav-tickets"]).toBe(PATHS.admin.supportTickets);
    expect(byId["nav-bugs"]).toBe(PATHS.admin.bugReports);
  });

  it("routes support tickets and bug reports to vendor workspace for VENDOR_OWNER", () => {
    mockRole = ROLES.VENDOR_OWNER;
    const { result } = renderHook(() => useCommandPaletteCommands());
    const byId = Object.fromEntries(result.current.map((c) => [c.id, c.path]));
    expect(byId["nav-tickets"]).toBe(PATHS.vendor.supportTickets);
    expect(byId["nav-bugs"]).toBe(PATHS.vendor.bugReports);
    expect(byId["action-new-ticket"]).toBe(PATHS.vendor.supportTicketNew);
  });
});
