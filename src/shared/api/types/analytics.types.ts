export type AnalyticsDatePreset = "7d" | "30d" | "90d" | "month" | "custom";

export type AnalyticsPortal = "platform" | "vendor";

export interface AdminAnalyticsFilters {
  preset?: AnalyticsDatePreset;
  from?: string;
  to?: string;
  vendorId?: string;
  categoryId?: string;
  orderStatus?: string;
  paymentMethod?: string;
  sortBy?: "revenue" | "units";
}

export interface AdminAnalytics {
  gmv: number;
  paidGmv: number;
  aov: number;
  totalOrders: number;
  totalCustomers: number;
  totalVendors: number;
  cancellationRate: number;
  returnRate: number;
  pendingProducts: number;
  pendingVendors: number;
  pendingReviews: number;
  pendingReturns: number;
  openTickets: number;
  pendingRto: number;
  ordersGrowthPct: number | null;
  revenueGrowthPct: number | null;
  /** `sharePercent` is the row's share of platform-wide revenue, computed server-side. */
  topVendors: {
    id: string;
    businessName: string;
    revenue: number;
    sharePercent: number;
  }[];
  topCategories: {
    id: string;
    name: string;
    revenue: number;
    sharePercent: number;
  }[];
  trendRange: { from: string; to: string };
  orderVolume: { date: string; count: number; revenue: number }[];
  monthlyOrderVolume?: AdminAnalytics["orderVolume"];
  ordersByStatus: { status: string; count: number }[];
  paymentsByStatus: { status: string; count: number }[];
  topProducts?: {
    id: string;
    name: string;
    unitsSold: number;
    revenue: number;
  }[];
  fulfillmentSLA?: {
    targetHours: number;
    deliveredCount: number;
    onTimePercent: number | null;
    latePercent: number | null;
  };
  ratingDistribution: { rating: number; count: number }[];
}
