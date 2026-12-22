"use client";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { TicketDetailContent } from "../shared/TicketDetailContent.component";
export function AdminTicketDetailPage() {
  return (
    <RequirePermission permission={PERMISSIONS.TICKET_MANAGE}>
      <TicketDetailContent mode="admin" />
    </RequirePermission>
  );
}
