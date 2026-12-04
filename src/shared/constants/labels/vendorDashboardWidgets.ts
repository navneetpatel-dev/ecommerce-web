/** Copy for vendor dashboard low-stock + analytics widgets; merged via labels.ts. */
export const vendorDashboardWidgetsLabels = {
  vendorLowStockTitle: "Low stock",
  vendorLowStockEmpty: "No low-stock items right now.",
  vendorLowStockMoreItemsSuffix: "more low-stock item(s)",
  vendorAnalyticsTitle: "Sales analytics",
  vendorAnalyticsRevenueTrend: "GMV trend",
  vendorAnalyticsRevenueTrendHint:
    "Daily GMV (before discounts, excl. GST) over the last 30 days.",
  vendorAnalyticsTopProducts: "Top products",
  vendorAnalyticsTopProductsHint: "Ranked by GMV over the last 30 days.",
  vendorAnalyticsFulfillmentSla: "Delivery SLA",
  vendorAnalyticsFulfillmentSlaHint:
    "Target: delivery within {hours} hours of order placement. Based on {count} deliveries with a recorded time.",
  vendorAnalyticsNoDeliveries: "No recorded deliveries in this period.",
  vendorAnalyticsOnTime: "On time",
  vendorAnalyticsLate: "Late",
  vendorAnalyticsUnitsSold: "Units sold",
  vendorAnalyticsEmptyChart: "No sales in this period yet.",
  vendorAnalyticsEmptyProducts: "No product sales in this period yet.",
  vendorAnalyticsCouldNotLoad: "Could not load analytics.",
} as const;
