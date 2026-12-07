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
const RELATED: Array<{ value: VendorRelatedKind; label: string }> = [
  { value: "products", label: tabs.products },
  { value: "orders", label: tabs.orders },
  { value: "payouts", label: tabs.payouts },
  { value: "tickets", label: tabs.tickets },
  { value: "ledger", label: tabs.ledger },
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
    content: <VendorRelatedTab kind={item.value} vendorId={vendorId} />,
  }));
  return [
    {
      value: "storefront",
      label: tabs.storefront,
      content: <VendorStorefrontTab {...storefront} />,
    },
    {
      value: "kyc",
      label: tabs.kyc,
      content: <VendorKycTab vendorId={vendorId} vendorName={vendorName} />,
    },
    ...related,
    {
      value: "bank",
      label: tabs.bank,
      content: <VendorBankTab vendorId={vendorId} />,
    },
    {
      value: "security",
      label: tabs.security,
      content: (
        <AdminSecurityTab
          kind="vendor"
          entityId={vendorId}
          name={vendorName}
          readOnly={false}
        />
      ),
    },
    {
      value: "notes",
      label: tabs.notes,
      content: <AdminNotesAndTagsTab kind="vendor" entityId={vendorId} />,
    },
    {
      value: "activity",
      label: tabs.activity,
      content: <AdminActivityTimeline kind="vendor" entityId={vendorId} />,
    },
  ];
}
