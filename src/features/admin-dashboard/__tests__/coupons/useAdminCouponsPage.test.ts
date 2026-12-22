import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useAdminCoupons } from "../../api/analytics/admin.queries";
import { useAdminCouponsPage } from "../../hooks/coupons/useAdminCouponsPage.hook";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));
vi.mock("../../api/analytics/admin.queries", () => ({
  useAdminCoupons: vi.fn(() => ({})),
}));
vi.mock("../../hooks/coupons/useCreateCoupon.hook", () => ({
  useCreateCoupon: () => ({ createCoupon: { isPending: false } }),
}));

it("limits a selected coupon batch to the platform tab", () => {
  const { result, rerender } = renderHook(useAdminCouponsPage);
  const filters = () => vi.mocked(useAdminCoupons).mock.calls.at(-1)?.[3];
  act(() => result.current.showBatch({ id: "pair", name: "Test pair" }));
  expect(filters()?.batchId).toBe("pair");

  act(() => result.current.setTab("vendor"));
  rerender();
  expect(result.current.tab).toBe("vendor");
  expect(filters()?.batchId).toBeUndefined();
  expect(filters()?.excludeBatches).toBe(false);

  act(() => result.current.setTab("platform"));
  rerender();
  expect(filters()?.batchId).toBe("pair");
});
