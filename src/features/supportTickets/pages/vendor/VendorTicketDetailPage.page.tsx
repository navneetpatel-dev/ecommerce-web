"use client";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { TicketDetailContent } from "../shared/TicketDetailContent.component";
export function VendorTicketDetailPage() {
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <TicketDetailContent mode="vendor" />
    </RequirePermission>
  );
}
