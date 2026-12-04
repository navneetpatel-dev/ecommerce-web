import { renderHook } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { useVendorAnalytics } from "../vendor.queries";

const state = vi.hoisted(() => ({
  currentUser: null as { vendorId: string } | null,
  useQuery: vi.fn(),
  analytics: vi.fn(),
}));

vi.mock("@tanstack/react-query", () => ({ useQuery: state.useQuery }));
vi.mock("@/shared/stores/auth/auth.store", () => ({
  useAuthStore: (select: (data: typeof state) => unknown) => select(state),
}));
vi.mock("../vendor.api", () => ({ vendorApi: { analytics: state.analytics } }));

function lastQuery() {
  return state.useQuery.mock.lastCall?.[0];
}

beforeEach(() => {
  state.currentUser = null;
  vi.clearAllMocks();
});

it("disables vendor analytics until auth provides a vendor and uses a separate cache per vendor", () => {
  const { rerender } = renderHook(() => useVendorAnalytics());
  expect(lastQuery().enabled).toBe(false);

  state.currentUser = { vendorId: "alpha" };
  rerender();
  const alphaKey = lastQuery().queryKey;
  expect(lastQuery().enabled).toBe(true);

  state.currentUser = { vendorId: "beta" };
  rerender();
  expect(lastQuery().queryKey).not.toEqual(alphaKey);
  lastQuery().queryFn();
  expect(state.analytics).toHaveBeenCalledWith(undefined);
});

it("keeps the superadmin vendor view separate from the signed-in vendor cache", () => {
  state.currentUser = { vendorId: "alpha" };
  renderHook(() => useVendorAnalytics());
  const selfKey = lastQuery().queryKey;

  state.currentUser = null;
  renderHook(() => useVendorAnalytics("alpha"));
  expect(lastQuery().enabled).toBe(true);
  expect(lastQuery().queryKey).not.toEqual(selfKey);
  lastQuery().queryFn();
  expect(state.analytics).toHaveBeenCalledWith("alpha");
});
