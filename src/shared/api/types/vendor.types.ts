export interface VendorInfo {
  id: string;
  businessName: string;
  slug: string;
  logoUrl: string | null;
  entityType?: string | null;
  categoryIds?: string[];
  kycComplete?: boolean;
  status?: string;
  rejectionReason?: string | null;
  suspensionReason?: string | null;
  /** Admin views only. */
  suspendedUntil?: string | null;
  restrictedAt?: string | null;
  restrictedReason?: string | null;
  anonymizedAt?: string | null;
  performanceScore?: number | null;
  returnShippingFee?: number | null;
  codEnabled?: boolean;
  /** Per-vendor commission override (%). Used when the vendor's category has no rate of its own. */
  commissionRate?: number | null;
  gstNumber?: string | null;
  state?: string | null;
  /** Vendor's preferred payout cadence — reference only; payout batches are still admin-triggered manually. */
  payoutFrequency?: "WEEKLY" | "BIWEEKLY" | "MONTHLY" | null;
}

export interface VendorDetail extends VendorInfo {
  description?: string | null;
  bannerUrl?: string | null;
  addressLine1?: string | null;
  city?: string | null;
  pincode?: string | null;
  createdBy?: string | null;
  createdByUser?: { id: string; name: string; email: string } | null;
  owner?: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    mustChangePassword?: boolean;
    inviteRevokedAt?: string | null;
    hasPassword: boolean;
    hasGoogleAccount?: boolean;
    status: string;
    lastInvite?: {
      type: string;
      status: string;
      errorCategory?: string | null;
      sentAt: string | null;
      createdAt: string;
    } | null;
  } | null;
}

export interface VendorSummary {
  todayOrders: number;
  pendingShipments: number;
  monthRevenue: number;
  pendingPayouts: number;
  performanceScore?: number | null;
}

export type VendorAnalyticsSortBy = "revenue" | "units";

export interface VendorAnalyticsFilters {
  preset?: import("./analytics.types").AnalyticsDatePreset;
  from?: string;
  to?: string;
  windowDays?: number;
  categoryId?: string;
  paymentMethod?: string;
  sortBy?: VendorAnalyticsSortBy;
}

export interface VendorAnalytics {
  revenue: { date: string; amount: number }[];
  monthlyRevenue?: { date: string; amount: number }[];
  topProducts: {
    id: string;
    name: string;
    unitsSold: number;
    revenue: number;
  }[];
  fulfillmentSLA: {
    targetHours: number;
    deliveredCount: number;
    onTimePercent: number | null;
    latePercent: number | null;
  };
}
