"use client";

import { PATHS } from "@/shared/constants/paths/paths";
import { CreateTicketForm } from "../../components/form/CreateTicketForm.component";
import { supportTicketsPagesStyles } from "../customer/supportTicketsPages.styles";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import {
  PERMISSIONS,
  VENDOR_SUPPORT_ACCESS,
} from "@/shared/constants/permissions/permissions";

export function VendorNewTicketPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  return (
    <RequirePermission
      permission={
        targetVendorId ? PERMISSIONS.TICKET_MANAGE : VENDOR_SUPPORT_ACCESS
      }
    >
      <div className={supportTicketsPagesStyles.customerNewTicketContainer}>
        <CreateTicketForm
          targetVendorId={targetVendorId}
          successHref={
            targetVendorId
              ? PATHS.admin.supportTicket
              : PATHS.vendor.supportTicket
          }
        />
      </div>
    </RequirePermission>
  );
}
