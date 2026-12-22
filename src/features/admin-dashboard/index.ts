// Admin Dashboard feature — public API
export {
  useAdminDashboard,
  usePendingVendors,
  usePendingProducts,
  useAdminCoupons,
  useAdminAnalytics,
  useAdminVendorsList,
} from "./api/analytics/admin.queries";
export { AdminVendorFilterSelect } from "./components/vendors/AdminVendorFilterSelect.component";
export { adminApi } from "./api/analytics/admin.api";
export {
  commissionsApi,
  payoutsApi,
  type CommissionInvoiceEntry,
} from "./api/finance/finance.api";
export {
  reportsApi,
  type VendorReportSummary,
} from "./api/finance/reports.api";
export {
  CouponSchema,
  VENDOR_COUPON_FORM_DEFAULTS,
  toCouponCreateBody,
  type CouponFormInput,
} from "./schemas/coupons/coupons.schema";
export { CreateCouponForm } from "./components/coupons/CreateCouponForm.component";
export {
  CouponsFilters,
  type CouponsFiltersProps,
} from "./components/coupons/CouponsFilters.component";
export { AdminConfirmAction } from "./components/shared/AdminConfirmAction.component";
export { AdminDataPage } from "./pages/shared/AdminDataPage.page";
export { AdminHomePage } from "./pages/analytics/AdminHomePage.page";
export { AdminAnalyticsPage } from "./pages/analytics/AdminAnalyticsPage.page";
export { AdminAuditPage } from "./pages/audit/AdminAuditPage.page";
export { AdminCategoriesPage } from "./pages/categories/AdminCategoriesPage.page";
export { AdminCouponsPage } from "./pages/coupons/AdminCouponsPage.page";
export { AdminFinancePage } from "./pages/finance/AdminFinancePage.page";
export { AdminOrdersPage } from "./pages/orders/AdminOrdersPage.page";
export { AdminProductsPage } from "./pages/vendors/AdminProductsPage.page";
export { AdminInventoryPage } from "./pages/inventory/AdminInventoryPage.page";
export { AdminNotificationsPage } from "./pages/notifications/AdminNotificationsPage.page";
export { AdminEmailTemplatesPage } from "./pages/notifications/AdminEmailTemplatesPage.page";
export { AdminPromoBannersPage } from "./pages/promo-banners/AdminPromoBannersPage.page";
export { AdminReturnsPage } from "./pages/returns/AdminReturnsPage.page";
export { AdminReviewsPage } from "./pages/reviews/AdminReviewsPage.page";
export { AdminQnaModerationPage } from "./pages/qna/AdminQnaModerationPage.page";
export { AdminShippingPage } from "./pages/shipping/AdminShippingPage.page";
export { AdminGiftCardsPage } from "./pages/gift-cards/AdminGiftCardsPage.page";
export { AdminCashbackOffersPage } from "./pages/cashback-offers/AdminCashbackOffersPage.page";
export { AdminTaxPage } from "./pages/tax/AdminTaxPage.page";
export { AdminUsersPage } from "./pages/users/AdminUsersPage.page";
export { AdminUserDetailPage } from "./pages/users/AdminUserDetailPage.page";
export { AdminVendorsPage } from "./pages/vendors/AdminVendorsPage.page";
export { AdminCreateVendorPage } from "./pages/vendors/AdminCreateVendorPage/AdminCreateVendorPage.page";
export { AdminVendorDetailPage } from "./pages/vendors/AdminVendorDetailPage.page";
export { PlatformSettingsPage } from "./pages/settings/PlatformSettingsPage.page";
export { AdminWebVitalsPage } from "./pages/web-vitals/AdminWebVitalsPage.page";
export { toCouponUpdateBody } from "./schemas/coupons/coupons.schema";
export { CouponDetailDialog } from "./components/coupons/CouponDialogs/CouponDetailDialog.component";
export { CouponStatusCell } from "./components/coupons/CouponsTable/CouponStatusCell.component";
export { EditCouponDialog } from "./components/coupons/CouponDialogs/EditCouponDialog.component";
export {
  couponScopeLabel,
  couponStatusExportText,
  couponTypeLabel,
  couponValueLabel,
} from "./utils/coupons/couponSummary";
export { AdminVendorWorkspace } from "./pages/vendors/AdminVendorWorkspace.page";

export { AdminSectionTabs } from "./components/shared/AdminSectionTabs.component";

export {
  AdminFinanceFilters,
  type AdminFinanceFiltersProps,
} from "./components/finance/AdminFinanceFilters.component";
export { useAdminFinanceFilters } from "./hooks/finance/useAdminFinanceFilters.hook";

export { AdminReturnsFilters } from "./components/returns/AdminReturnsFilters.component";

export {
  AdminOrdersFilters,
  type AdminOrdersFiltersProps,
} from "./components/orders/AdminOrdersFilters.component";
export { AnalyticsWorkspace } from "./components/analytics/AnalyticsWorkspace.component";
export { InventoryWorkspace } from "./components/inventory/InventoryWorkspace.component";
