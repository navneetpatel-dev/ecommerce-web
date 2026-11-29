/**
 * Centralized user-facing copy (Rule 8). Domain subsets live beside this
 * file and are merged into the single `LABELS` object consumed app-wide.
 */
import { commerceLabels } from "./labels/commerce";
import { emailLabels } from "./labels/emails";
import { platformSettingsLabels } from "./labels/platformSettings";
import { authLabels } from "./labels/auth";
import { navigationLabels } from "./labels/navigation";
import { adminNavigationLabels } from "./labels/adminNavigation";
import { workspaceNavLabels } from "./labels/workspaceNav";
import { returnsLabels } from "./labels/returns";
import { availabilityLabels } from "./labels/availability";
import { couponsLabels } from "./labels/coupons";
import { tablesLabels } from "./labels/tables";
import { tables2Labels } from "./labels/tables2";
import { tables3Labels } from "./labels/tables3";
import { seoLabels } from "./labels/seo";
import { taxCategoriesLabels } from "./labels/taxCategories";
import { assistedListingLabels } from "./labels/assistedListing";
import { tables4Labels } from "./labels/tables4";
import { tables5Labels } from "./labels/tables5";
import { settingsLabels } from "./labels/settings";
import { reportsLabels } from "./labels/reports";
import { walletLabels } from "./labels/wallet";
import { returnsTimelinesLabels } from "./labels/returnsTimelines";
import { walletReportsLabels } from "./labels/walletReports";
import { ticketsLabels } from "./labels/tickets";
import { bugsLabels } from "./labels/bugs";
import { bugs2Labels } from "./labels/bugs2";

import { coupons2Labels } from "./labels/coupons2";
import { coupons3Labels } from "./labels/coupons3";
import { reports2Labels } from "./labels/reports2";
import { reports3Labels } from "./labels/reports3";
import { reports4Labels } from "./labels/reports4";
import { apiErrorLabels } from "./labels/apiErrors";
import { cartLabels } from "./labels/cart";
import { webVitalsReportLabels } from "./labels/webVitalsReport";
import { shippingRatesLabels } from "./labels/shippingRates";
import { auditFiltersLabels } from "./labels/auditFilters";
import { vendorDashboardWidgetsLabels } from "./labels/vendorDashboardWidgets";
import { adminEntityDetailLabels } from "./labels/adminEntityDetail";
import { wishlistPriceDropLabels } from "./labels/wishlistPriceDrop";
import { returnRefundBreakdownLabels } from "./labels/returnRefundBreakdown";
import { notificationsAdminLabels } from "./labels/notificationsAdmin";
import { adminUsersFiltersLabels } from "./labels/adminUsersFilters";
import { vendorPayoutFrequencyLabels } from "./labels/vendorPayoutFrequency";
import { vendorBulkImportLabels } from "./labels/vendorBulkImport";
import { buyAgainLabels } from "./labels/buyAgain";
import { giftWrapLabels } from "./labels/giftWrap";
import { frequentlyBoughtTogetherLabels } from "./labels/frequentlyBoughtTogether";
import { stockAlertsLabels } from "./labels/stockAlerts";
import { inventoryLabels } from "./labels/inventory";
import { variantEditorLabels } from "./labels/variantEditor";
import { suspensionLabels } from "./labels/suspension";
import { wishlistAlertsLabels } from "./labels/wishlistAlerts";
import { listingStateLabels } from "./labels/listingState";
import {
  listingReviewLabels,
  reviewChangesLabels,
} from "./labels/listingReview";
import { productQnaLabels } from "./labels/productQna";
import { paymentMethodsLabels } from "./labels/paymentMethods";
import { giftCardsLabels } from "./labels/giftCards";
import { accessDeniedLabels } from "./labels/accessDenied";
import { impersonationLabels } from "./labels/impersonation";
import { exportsLabels } from "./labels/exports";
import { appliedFilterLabels } from "./labels/appliedFilters";
import { mediaUploadLabels } from "./labels/mediaUploads";
import { homeLabels } from "./labels/home";
import { payoutSettlementLabels } from "./labels/payoutSettlement";
import { reviewMediaLabels } from "./labels/reviewMedia";
import { ugcModerationLabels } from "./labels/ugcModeration";
import { notFoundLabels } from "./labels/notFound";
import { errorStateLabels } from "./labels/errorState";
import { productReviewsLabels } from "./labels/productReviews";
import { giftCardsManageLabels } from "./labels/giftCardsManage";
import { cashbackLabels } from "./labels/cashback";
import { shipmentStatusAdminLabels } from "./labels/shipmentStatusAdmin";
import { adminOrdersFiltersLabels } from "./labels/adminOrdersFilters";
import { tableAriaLabels } from "./labels/tableAriaLabels";
import { adminQueuesLabels } from "./labels/adminQueues";
import { clipboardLabels } from "./labels/clipboard";
import { chartLabels } from "./labels/charts";
import { redeliveryLabels } from "./labels/redelivery";

export const LABELS = {
  ...commerceLabels,
  ...authLabels,
  ...navigationLabels,
  ...adminNavigationLabels,
  ...workspaceNavLabels,
  ...returnsLabels,
  ...availabilityLabels,
  ...couponsLabels,
  ...tablesLabels,
  ...tables2Labels,
  ...tables3Labels,
  ...seoLabels,
  ...taxCategoriesLabels,
  ...assistedListingLabels,
  ...tables4Labels,
  ...tables5Labels,
  ...settingsLabels,
  ...reportsLabels,
  ...walletLabels,
  ...returnsTimelinesLabels,
  ...walletReportsLabels,
  ...ticketsLabels,
  ...bugsLabels,
  ...bugs2Labels,
  ...coupons2Labels,
  ...coupons3Labels,
  ...reports2Labels,
  ...reports3Labels,
  ...reports4Labels,
  ...apiErrorLabels,
  ...cartLabels,
  ...webVitalsReportLabels,
  ...shippingRatesLabels,
  ...auditFiltersLabels,
  ...vendorDashboardWidgetsLabels,
  ...adminEntityDetailLabels,
  ...wishlistPriceDropLabels,
  ...returnRefundBreakdownLabels,
  ...notificationsAdminLabels,
  ...adminUsersFiltersLabels,
  ...vendorPayoutFrequencyLabels,
  ...vendorBulkImportLabels,
  ...buyAgainLabels,
  ...giftWrapLabels,
  ...frequentlyBoughtTogetherLabels,
  ...stockAlertsLabels,
  ...inventoryLabels,
  ...variantEditorLabels,
  ...suspensionLabels,
  ...wishlistAlertsLabels,
  ...listingStateLabels,
  ...listingReviewLabels,
  ...reviewChangesLabels,
  ...productQnaLabels,
  ...paymentMethodsLabels,
  ...giftCardsLabels,
  ...accessDeniedLabels,
  ...impersonationLabels,
  ...exportsLabels,
  ...appliedFilterLabels,
  ...mediaUploadLabels,
  ...homeLabels,
  ...payoutSettlementLabels,
  ...reviewMediaLabels,
  ...ugcModerationLabels,
  ...notFoundLabels,
  ...errorStateLabels,
  ...productReviewsLabels,
  ...giftCardsManageLabels,
  ...cashbackLabels,
  ...shipmentStatusAdminLabels,
  ...adminOrdersFiltersLabels,
  ...tableAriaLabels,
  ...adminQueuesLabels,
  ...clipboardLabels,
  ...chartLabels,
  ...redeliveryLabels,
  ...emailLabels,
  ...platformSettingsLabels,
} as const;

export { formatExportProcessing } from "./labels/exports";

export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  VENDOR_OWNER: "VENDOR_OWNER",
  CUSTOMER: "CUSTOMER",
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];
export const ROLE_VALUES = Object.values(ROLES) as [RoleName, ...RoleName[]];

export const ROLE_LABELS: Record<RoleName, string> = {
  [ROLES.SUPER_ADMIN]: "Super Admin",
  [ROLES.VENDOR_OWNER]: "Vendor",
  [ROLES.CUSTOMER]: "Customer",
};

export const ADMIN_ROLES = [ROLES.SUPER_ADMIN] as const;

export const VENDOR_ROLES = [ROLES.VENDOR_OWNER] as const;
