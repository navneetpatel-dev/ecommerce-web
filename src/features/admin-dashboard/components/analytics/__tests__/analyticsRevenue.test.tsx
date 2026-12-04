import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AdminAnalytics } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { AdminAnalyticsPage } from "../../../pages/analytics/AdminAnalyticsPage.page";
import { AdminAnalyticsLayout } from "../AdminAnalyticsLayout.component";
import { useAdminAnalyticsLayout } from "../../../hooks/analytics/useAdminAnalyticsLayout.hook";
import {
  fillAnalyticsTrendDays,
  formatRevenueTick,
  isTrendEmpty,
} from "../../../utils/analytics/analyticsFormat";

// The charts and the export bar need providers; only their presence matters here.
vi.mock("@/shared/hooks/auth/usePermissions.hook", () => ({
  usePermissions: () => ({ hasAnyPermission: () => true }),
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/admin/analytics",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("../AdminAnalyticsExportBar.component", () => ({
  AdminAnalyticsExportBar: () => <div>EXPORT_BAR</div>,
}));

const request = vi.hoisted(() => ({ useAnalytics: vi.fn() }));
vi.mock("../../../api/analytics/admin.queries", () => ({
  useAdminAnalytics: request.useAnalytics,
}));
afterEach(() => vi.useRealTimers());

const withRevenue: AdminAnalytics = {
  gmv: 125000,
  paidGmv: 98000,
  aov: 1250,
  totalOrders: 100,
  totalCustomers: 40,
  totalVendors: 8,
  cancellationRate: 4,
  returnRate: 2,
  pendingProducts: 3,
  pendingVendors: 1,
  pendingReviews: 2,
  pendingReturns: 7,
  openTickets: 11,
  pendingRto: 13,
  ordersGrowthPct: 5,
  revenueGrowthPct: 12,
  topVendors: [
    {
      id: "v1",
      businessName: "Acme Traders",
      revenue: 50000,
      sharePercent: 40,
    },
  ],
  topCategories: [
    { id: "c1", name: "Shirts", revenue: 30000, sharePercent: 24 },
  ],
  trendRange: { from: "2026-11-05", to: "2026-12-04" },
  orderVolume: [{ date: "2026-11-25", count: 3, revenue: 4000 }],
  ordersByStatus: [{ status: "DELIVERED", count: 10 }],
  paymentsByStatus: [{ status: "PAID", count: 10 }],
  ratingDistribution: [{ rating: 5, count: 4 }],
};

describe("useAdminAnalyticsLayout revenue", () => {
  it("exposes the revenue figures", () => {
    const { result } = renderHook(() => useAdminAnalyticsLayout(withRevenue));
    expect(result.current.revenue).toEqual({
      gmv: 125000,
      paidGmv: 98000,
      aov: 1250,
      growthPct: 12,
    });
  });
});

describe("AdminAnalyticsLayout", () => {
  it("shows GMV, paid GMV, AOV, the rankings and the export bar", () => {
    render(<AdminAnalyticsLayout data={withRevenue} />);
    expect(screen.getByText(LABELS.analyticsGmv)).toBeInTheDocument();
    expect(screen.getByText(LABELS.analyticsPaidGmv)).toBeInTheDocument();
    expect(screen.getByText(LABELS.analyticsAov)).toBeInTheDocument();
    expect(screen.getByText(LABELS.analyticsTopVendors)).toBeInTheDocument();
    expect(screen.getByText(LABELS.analyticsTopCategories)).toBeInTheDocument();
    expect(screen.getByText("EXPORT_BAR")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Pending returns 7" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Open support tickets 11" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "RTO shipments 13" }),
    ).toBeInTheDocument();
  });
});

describe("trend helpers", () => {
  it("is empty only when there are neither orders nor revenue", () => {
    expect(isTrendEmpty([{ count: 2, revenue: 0 }])).toBe(false);
    expect(isTrendEmpty([{ count: 0, revenue: 5 }])).toBe(false);
    expect(isTrendEmpty([{ count: 0, revenue: 0 }])).toBe(true);
  });

  it("formats compact revenue ticks", () => {
    expect(formatRevenueTick(500)).toBe("500");
    expect(formatRevenueTick(1500)).toBe("2k");
    expect(formatRevenueTick(250000)).toBe("3L");
  });
});

it("exports the dashboard range even with no sales on either boundary", () => {
  const { result } = renderHook(() => useAdminAnalyticsLayout(withRevenue));
  expect(result.current.exportRange).toEqual(withRevenue.trendRange);
  const empty = renderHook(() =>
    useAdminAnalyticsLayout({ ...withRevenue, orderVolume: [] }),
  );
  expect(empty.result.current.exportRange).toEqual(withRevenue.trendRange);
});

it("includes the current India day when the browser clock reads the previous UTC day", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-03T21:00:00Z"));
  const trend = fillAnalyticsTrendDays(
    [{ date: "2026-12-04", count: 1, revenue: 700 }],
    withRevenue.trendRange,
  );
  expect(trend).toHaveLength(30);
  expect(trend[0]).toMatchObject({ date: "2026-11-05", count: 0 });
  expect(trend.at(-1)).toMatchObject({ date: "2026-12-04", count: 1 });
});

it("shows a missing baseline for orders and GMV", () => {
  render(
    <AdminAnalyticsLayout
      data={{ ...withRevenue, ordersGrowthPct: null, revenueGrowthPct: null }}
    />,
  );
  expect(screen.getAllByText(LABELS.analyticsNoPriorPeriod)).toHaveLength(2);
  expect(screen.queryByText("+100%")).not.toBeInTheDocument();
});

it("shows a retry action after an analytics fetch failure", () => {
  const refetch = vi.fn();
  request.useAnalytics.mockReturnValue({
    isLoading: false,
    isError: true,
    refetch,
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AdminAnalyticsPage />
    </QueryClientProvider>,
  );
  expect(screen.getByText(LABELS.analyticsLoadFailed)).toBeInTheDocument();
  expect(screen.queryByText(LABELS.analyticsNoData)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: LABELS.retry }));
  expect(refetch).toHaveBeenCalledOnce();
});
