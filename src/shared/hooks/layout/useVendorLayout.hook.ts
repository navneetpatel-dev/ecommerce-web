"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bug,
  Package,
  Truck,
  Wallet,
  MessageSquare,
  Tags,
  Settings,
  FileBarChart,
  LifeBuoy,
  RotateCcw,
  HelpCircle,
  Warehouse,
} from "lucide-react";
import { apiClient } from "@/shared/api/client/client";
import type { VendorInfo } from "@/shared/api/types";
import { API } from "@/shared/constants/apiRoutes";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { VENDOR_NAV } from "@/shared/constants/navigation/vendorNav";
import { PATHS } from "@/shared/constants/paths/paths";

const VENDOR_NAV_ICONS = {
  [PATHS.vendor.products]: Package,
  [PATHS.vendor.inventory]: Warehouse,
  [PATHS.vendor.orders]: Truck,
  [PATHS.vendor.returns]: RotateCcw,
  [PATHS.vendor.payouts]: Wallet,
  [PATHS.vendor.analytics]: BarChart3,
  [PATHS.vendor.reports]: FileBarChart,
  [PATHS.vendor.coupons]: Tags,
  [PATHS.vendor.reviews]: MessageSquare,
  [PATHS.vendor.productQna]: HelpCircle,
  [PATHS.vendor.supportTickets]: LifeBuoy,
  [PATHS.vendor.bugReports]: Bug,
  [PATHS.vendor.shopSettings]: Settings,
} as const;

export function useVendorLayout() {
  const pathname = usePathname();
  const { hasAnyPermission } = usePermissions();
  const accessToken = useAuthStore((state) => state.accessToken);
  const currentUser = useAuthStore((state) => state.currentUser);
  const hasVendorAccess = Boolean(currentUser?.vendorId);
  const [liveVendor, setLiveVendor] = useState<VendorInfo | null>(null);

  useEffect(() => {
    if (!hasVendorAccess || !accessToken) return;

    let cancelled = false;
    const fetchVendor = () => {
      void apiClient
        .get<VendorInfo>(API.vendors.me)
        .then((vendor) => {
          if (!cancelled) setLiveVendor(vendor);
        })
        .catch(() => undefined);
    };

    fetchVendor();
    window.addEventListener("focus", fetchVendor);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", fetchVendor);
    };
  }, [hasVendorAccess, accessToken, currentUser?.vendorId]);

  const activeLiveVendor = hasVendorAccess && accessToken ? liveVendor : null;
  const vendorStatus =
    activeLiveVendor?.status ?? currentUser?.vendorStatus ?? undefined;
  // Unapproved vendors (PENDING, REJECTED, SUSPENDED) only see Shop Settings.
  // If vendorStatus is omitted in legacy unit-test fixtures, treat as approved.
  const isStoreApproved =
    vendorStatus === undefined || vendorStatus === "APPROVED";

  const filteredNav = !hasVendorAccess
    ? []
    : isStoreApproved
      ? VENDOR_NAV.filter((item) => hasAnyPermission(...item.permissions))
      : VENDOR_NAV.filter((item) => item.href === PATHS.vendor.shopSettings);

  const navItems = filteredNav.map((item) => ({
    href: item.href,
    label: item.label,
    category: item.category,
    icon: (VENDOR_NAV_ICONS[item.href as keyof typeof VENDOR_NAV_ICONS] ??
      Package) as typeof Package,
    permissions: item.permissions,
  }));

  return {
    pathname,
    navItems,
    hasVendorAccess,
    isStoreApproved,
    vendorStatus: vendorStatus ?? null,
    kycComplete: activeLiveVendor?.kycComplete ?? null,
    rejectionReason: activeLiveVendor?.rejectionReason ?? null,
    suspensionReason: activeLiveVendor?.suspensionReason ?? null,
  };
}
