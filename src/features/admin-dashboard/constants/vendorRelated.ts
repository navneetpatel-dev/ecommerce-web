import {
  Banknote,
  LifeBuoy,
  Package,
  Receipt,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminVendorViewLabels as copy } from "@/shared/constants/labels/adminVendorView";
import { PATHS } from "@/shared/constants/paths/paths";
import {
  COMMISSION_STATUS,
  ORDER_STATUS,
  PAYOUT_STATUS,
  PRODUCT_STATUS,
  SUPPORT_TICKET_STATUS,
} from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import type { VendorRelatedKind } from "../types/controls/vendorRelated.types";

const tabs = adminControlsLabels.tabs;
const options = (statuses: Record<string, string>) =>
  Object.values(statuses).map((value) => ({
    value,
    label: formatStatusLabel(value),
  }));

interface RelatedConfig {
  title: string;
  hint: string;
  icon: LucideIcon;
  statuses: { value: string; label: string }[];
  /** The full admin page for these records, only where it can be narrowed to this store. */
  link?: { label: string; href: (vendorId: string) => string };
}

export const VENDOR_RELATED: Record<VendorRelatedKind, RelatedConfig> = {
  products: {
    title: tabs.products,
    hint: copy.hints.products,
    icon: Package,
    statuses: options(PRODUCT_STATUS),
    link: {
      label: copy.open.products,
      href: (id) => `${PATHS.admin.products}?vendorId=${id}`,
    },
  },
  orders: {
    title: tabs.orders,
    hint: copy.hints.orders,
    icon: ShoppingBag,
    statuses: options(ORDER_STATUS),
    link: {
      label: copy.open.orders,
      href: (id) => `${PATHS.admin.vendorDetail(id)}/orders`,
    },
  },
  payouts: {
    title: tabs.payouts,
    hint: copy.hints.payouts,
    icon: Banknote,
    statuses: options(PAYOUT_STATUS),
  },
  tickets: {
    title: tabs.tickets,
    hint: copy.hints.tickets,
    icon: LifeBuoy,
    statuses: options(SUPPORT_TICKET_STATUS),
    link: {
      label: copy.open.tickets,
      href: (id) => `${PATHS.admin.supportTickets}?vendorId=${id}`,
    },
  },
  ledger: {
    title: tabs.ledger,
    hint: copy.hints.ledger,
    icon: Receipt,
    statuses: options(COMMISSION_STATUS),
  },
};
