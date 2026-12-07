import Link from "next/link";
import {
  Bug,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";

const sellerLinks = [
  ["shop-settings", "Shop settings", Settings],
  ["workspace", "Seller workspace", LayoutDashboard],
  ["support-ticket", "New seller support ticket", LifeBuoy],
  ["orders", "Seller orders", ShoppingBag],
  ["bug-report", "New seller bug report", Bug],
] as const;

export function AdminVendorWorkspaceLinks({ vendorId }: { vendorId: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sellerLinks.map(([route, label, Icon]) => (
        <Button
          key={route}
          variant="outline"
          size="sm"
          className="h-9 min-h-9 max-h-9 gap-1.5 rounded-lg px-3.5 sm:px-3.5 text-body-sm sm:text-body-sm [&_svg]:!size-3.5"
          asChild
        >
          <Link href={`/admin/vendors/${vendorId}/${route}`}>
            <Icon aria-hidden />
            <span>{label}</span>
          </Link>
        </Button>
      ))}
    </div>
  );
}
