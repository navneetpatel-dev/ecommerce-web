import Link from "next/link";
import {
  Bug,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { actionChipClass } from "@/shared/constants/table/actionChip";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";

const sellerLinks = [
  ["shop-settings", "Shop settings", Settings],
  ["workspace", "Seller workspace", LayoutDashboard],
  ["support-ticket", "New seller support ticket", LifeBuoy],
  ["orders", "Seller orders", ShoppingBag],
  ["bug-report", "New seller bug report", Bug],
] as const;

export function AdminVendorWorkspaceLinks({ vendorId }: { vendorId: string }) {
  return (
    <AdminSectionCard
      id={`seller-tools-${vendorId}`}
      title={adminVendorViewLabels.sellerTools}
      icon={Wrench}
      errorFallback={adminVendorViewLabels.sellerTools}
    >
      <div className={panel.wrapActions}>
        {sellerLinks.map(([route, label, Icon]) => (
          <Button
            key={route}
            variant="outline"
            size="sm"
            className={actionChipClass("neutral")}
            asChild
          >
            <Link href={`/admin/vendors/${vendorId}/${route}`}>
              <Icon aria-hidden />
              <span>{label}</span>
            </Link>
          </Button>
        ))}
      </div>
    </AdminSectionCard>
  );
}
