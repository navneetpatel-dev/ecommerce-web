import {
  Banknote,
  FileCheck2,
  History,
  Landmark,
  LifeBuoy,
  Package,
  Receipt,
  Shield,
  ShoppingBag,
  StickyNote,
  Store,
  type LucideIcon,
} from "lucide-react";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { AdminActivityTimeline } from "../../components/controls/AdminActivityTimeline";
import { VendorBankTab } from "../../components/vendors/VendorBankTab.component";
import { VendorKycTab } from "../../components/vendors/VendorKycTab.component";
import { VendorRelatedTab } from "../../components/vendors/VendorRelatedTab.component";
import type { AdminSectionTabItem } from "../../types/shared/adminSectionTabs.types";
import type { VendorRelatedKind } from "../../types/controls/vendorRelated.types";
import { AdminNotesAndTagsTab } from "../shared/AdminNotesAndTagsTab.component";
import { AdminSecurityTab } from "../shared/AdminSecurityTab.component";
import { VendorStorefrontTab } from "./VendorStorefrontTab.component";

const tabs = adminControlsLabels.tabs;
const RELATED: Array<{
  value: VendorRelatedKind;
  label: string;
  icon: LucideIcon;
}> = [
  { value: "products", label: tabs.products, icon: Package },
  { value: "orders", label: tabs.orders, icon: ShoppingBag },
  { value: "payouts", label: tabs.payouts, icon: Banknote },
  { value: "tickets", label: tabs.tickets, icon: LifeBuoy },
  { value: "ledger", label: tabs.ledger, icon: Receipt },
];

interface VendorTabsInput {
  vendorId: string;
  vendorName: string;
  storefront: Parameters<typeof VendorStorefrontTab>[0];
}

/** The tabs of a store's page: its profile, KYC documents, the records tied to it, bank account, security, notes and activity. */
export function buildVendorTabs({
  vendorId,
  vendorName,
  storefront,
}: VendorTabsInput): AdminSectionTabItem[] {
  const related = RELATED.map((item) => ({
    value: item.value,
    label: item.label,
    icon: item.icon,
    content: <VendorRelatedTab kind={item.value} vendorId={vendorId} />,
  }));
  return [
    {
      value: "storefront",
      label: tabs.storefront,
      icon: Store,
      content: <VendorStorefrontTab {...storefront} />,
    },
    {
      value: "kyc",
      label: tabs.kyc,
      icon: FileCheck2,
      content: <VendorKycTab vendorId={vendorId} vendorName={vendorName} />,
    },
    ...related,
    {
      value: "bank",
      label: tabs.bank,
      icon: Landmark,
      content: <VendorBankTab vendorId={vendorId} />,
    },
    {
      value: "security",
      label: tabs.security,
      icon: Shield,
      content: (
        <AdminSecurityTab
          kind="vendor"
          entityId={vendorId}
          name={vendorName}
          readOnly={false}
          canResetPassword={Boolean(storefront.vendor.owner?.hasPassword)}
        />
      ),
    },
    {
      value: "notes",
      label: tabs.notes,
      icon: StickyNote,
      content: <AdminNotesAndTagsTab kind="vendor" entityId={vendorId} />,
    },
    {
      value: "activity",
      label: tabs.activity,
      icon: History,
      content: <AdminActivityTimeline kind="vendor" entityId={vendorId} />,
    },
  ];
}
