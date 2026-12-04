import {
  PERMISSIONS,
  type PermissionKey,
} from "@/shared/constants/permissions/permissions";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";

/** Vendor sidebar labels + permission gates. */
export const VENDOR_NAV = [
  {
    href: PATHS.vendor.analytics,
    label: LABELS.analytics,
    category: LABELS.adminNavCategoryOverview,
    permissions: [PERMISSIONS.PAYOUT_VIEW] as PermissionKey[],
  },
  {
    href: PATHS.vendor.reports,
    label: LABELS.reports,
    category: LABELS.adminNavCategoryOverview,
    permissions: [
      PERMISSIONS.PAYOUT_VIEW,
      PERMISSIONS.SUBORDER_MANAGE,
      PERMISSIONS.PRODUCT_UPDATE,
    ] as PermissionKey[],
  },
  {
    href: PATHS.vendor.orders,
    label: LABELS.orders,
    category: LABELS.adminNavCategoryOperations,
    permissions: [PERMISSIONS.SUBORDER_MANAGE] as PermissionKey[],
  },
  {
    href: PATHS.vendor.returns,
    label: LABELS.returnsPageTitle,
    category: LABELS.adminNavCategoryOperations,
    permissions: [PERMISSIONS.SUBORDER_MANAGE] as PermissionKey[],
  },
  {
    href: PATHS.vendor.supportTickets,
    label: LABELS.supportTickets,
    category: LABELS.adminNavCategoryOperations,
    permissions: [
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.SUBORDER_MANAGE,
    ] as PermissionKey[],
  },
  {
    href: PATHS.vendor.bugReports,
    label: LABELS.bugReports,
    category: LABELS.adminNavCategoryOperations,
    permissions: [
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.SUBORDER_MANAGE,
    ] as PermissionKey[],
  },
  {
    href: PATHS.vendor.products,
    label: LABELS.products,
    category: LABELS.adminNavCategoryCatalog,
    permissions: [
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.PRODUCT_DELETE,
    ] as PermissionKey[],
  },
  {
    href: PATHS.vendor.inventory,
    label: LABELS.inventory,
    category: LABELS.adminNavCategoryCatalog,
    // Stock is edited with the same permission as the listing.
    permissions: [PERMISSIONS.PRODUCT_UPDATE] as PermissionKey[],
  },
  {
    href: PATHS.vendor.coupons,
    label: LABELS.coupons,
    category: LABELS.adminNavCategoryMarketing,
    // Same gate as the API (BE `requireVendorOwner`).
    permissions: [PERMISSIONS.PRODUCT_CREATE] as PermissionKey[],
  },
  {
    href: PATHS.vendor.reviews,
    label: LABELS.reviews,
    category: LABELS.adminNavCategoryCommunity,
    permissions: [PERMISSIONS.REVIEW_RESPOND] as PermissionKey[],
  },
  {
    href: PATHS.vendor.productQna,
    label: LABELS.questionsAndAnswers,
    category: LABELS.adminNavCategoryCommunity,
    permissions: [PERMISSIONS.REVIEW_RESPOND] as PermissionKey[],
  },
  {
    href: PATHS.vendor.payouts,
    label: LABELS.payouts,
    category: LABELS.vendorNavFinanceSettings,
    permissions: [PERMISSIONS.PAYOUT_VIEW] as PermissionKey[],
  },
  {
    href: PATHS.vendor.shopSettings,
    label: LABELS.vendorShopSettings,
    category: LABELS.vendorNavFinanceSettings,
    // Same gate as the API (`PATCH /vendors/me` holds bank and payout settings).
    permissions: [PERMISSIONS.PAYOUT_VIEW] as PermissionKey[],
  },
] as const;

export function vendorPermissionsForPath(
  pathname: string,
): PermissionKey | PermissionKey[] {
  const normalized =
    pathname.endsWith("/") && pathname.length > 1
      ? pathname.slice(0, -1)
      : pathname;
  const match = VENDOR_NAV.find(
    (item) =>
      normalized === item.href || normalized.startsWith(`${item.href}/`),
  );
  if (!match) return [PERMISSIONS.PRODUCT_UPDATE, PERMISSIONS.SUBORDER_MANAGE];
  return match.permissions.length === 1
    ? match.permissions[0]!
    : [...match.permissions];
}
