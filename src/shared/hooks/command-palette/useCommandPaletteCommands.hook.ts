"use client";

import { useMemo } from "react";
import {
  Boxes,
  Bug,
  Headphones,
  LifeBuoy,
  Moon,
  Package,
  Plus,
  ShoppingBag,
  Sun,
  Ticket,
  Truck,
  Users,
} from "lucide-react";
import { useThemePalette } from "@/shared/hooks/theme/useThemePalette.hook";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { ROLES } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import type { CommandItem } from "../../types/command-palette/types";

/** Everything the command palette can open or do. */
export function useCommandPaletteCommands(): CommandItem[] {
  const { mode, toggleMode } = useThemePalette();
  const currentUser = useAuthStore((state) => state.currentUser);
  const role = currentUser?.role;
  const isAdmin = role === ROLES.SUPER_ADMIN;
  const isVendor = role === ROLES.VENDOR_OWNER;

  const ticketsPath = isAdmin
    ? PATHS.admin.supportTickets
    : isVendor
      ? PATHS.vendor.supportTickets
      : PATHS.supportTickets;
  const bugReportsPath = isAdmin
    ? PATHS.admin.bugReports
    : isVendor
      ? PATHS.vendor.bugReports
      : PATHS.bugReports;
  const newTicketPath = isVendor
    ? PATHS.vendor.supportTicketNew
    : PATHS.supportTicketNew;

  return useMemo(
    () => [
      {
        id: "nav-orders",
        title: "Orders Management",
        category: "Navigation",
        icon: ShoppingBag,
        path: PATHS.admin.orders,
      },
      {
        id: "nav-users",
        title: "Users & Customers",
        category: "Navigation",
        icon: Users,
        path: PATHS.admin.users,
      },
      {
        id: "nav-products",
        title: "Products & Moderation",
        category: "Navigation",
        icon: Package,
        path: PATHS.admin.products,
      },
      {
        id: "nav-shipping",
        title: "Shipping & RTO Operations",
        category: "Navigation",
        icon: Truck,
        path: PATHS.admin.shipping,
      },
      {
        id: "nav-tickets",
        title: "Support Tickets",
        category: "Navigation",
        icon: Headphones,
        path: ticketsPath,
      },
      {
        id: "nav-bugs",
        title: "Bug Reports",
        category: "Navigation",
        icon: Bug,
        path: bugReportsPath,
      },
      {
        id: "nav-coupons",
        title: "Coupons & Discounts",
        category: "Navigation",
        icon: Ticket,
        path: PATHS.admin.coupons,
      },
      {
        id: "nav-categories",
        title: "Categories Management",
        category: "Navigation",
        icon: Boxes,
        path: PATHS.admin.categories,
      },
      {
        id: "action-new-ticket",
        title: "Create Support Ticket",
        category: "Quick Actions",
        icon: Plus,
        path: newTicketPath,
      },
      {
        id: "action-new-product",
        title: "Add New Product",
        category: "Quick Actions",
        icon: Plus,
        path: PATHS.vendor.productCreateQuery,
      },
      {
        id: "action-toggle-theme",
        title: `Switch to ${mode === "dark" ? "Light" : "Dark"} Mode`,
        category: "System",
        icon: mode === "dark" ? Sun : Moon,
        perform: () => toggleMode?.(),
      },
      {
        id: "action-help",
        title: "Help & Documentation",
        category: "System",
        icon: LifeBuoy,
        path: PATHS.help,
      },
    ],
    [mode, toggleMode, ticketsPath, bugReportsPath, newTicketPath],
  );
}
