import Link from "next/link";
import { Button } from "@/shared/components/ui/button";

const sellerLinks = [
  ["shop-settings", "Shop settings"],
  ["workspace", "Seller workspace"],
  ["support-ticket", "New seller support ticket"],
  ["orders", "Seller orders"],
  ["bug-report", "New seller bug report"],
] as const;

export function AdminVendorWorkspaceLinks({ vendorId }: { vendorId: string }) {
  return sellerLinks.map(([route, label]) => (
    <Button key={route} variant="outline" asChild>
      <Link href={`/admin/vendors/${vendorId}/${route}`}>{label}</Link>
    </Button>
  ));
}
