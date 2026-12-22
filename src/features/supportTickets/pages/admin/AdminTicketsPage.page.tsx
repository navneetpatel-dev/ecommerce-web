"use client";
import { useWorkspaceQueue } from "@/shared/hooks/lists/useWorkspaceQueue.hook";

import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAdminTicketsInfinite } from "../../api/list/supportTickets.queries";
import {
  TicketFilters,
  useTicketFiltersFromUrl,
} from "../../components/filters/TicketFilters.component";
import { TicketList } from "../../components/list/TicketList.component";
import { supportTicketsPagesStyles } from "../customer/supportTicketsPages.styles";

export function AdminTicketsPage() {
  return (
    <RequirePermission permission={PERMISSIONS.TICKET_MANAGE}>
      <Suspense
        fallback={
          <Skeleton className={supportTicketsPagesStyles.skeletonFallback} />
        }
      >
        <AdminTicketsContent />
      </Suspense>
    </RequirePermission>
  );
}

function AdminTicketsContent() {
  const filters = useTicketFiltersFromUrl();
  const query = useAdminTicketsInfinite(filters);
  const {
    items: tickets,
    isPhone,
    filterClassName,
    listProps,
  } = useWorkspaceQueue(query, LABELS.ticketCouldNotLoad);

  const filterControls = <TicketFilters className={filterClassName} />;

  return (
    <div className={supportTicketsPagesStyles.adminPageStack}>
      {!isPhone && filterControls}
      <TicketList
        mobileFilters={isPhone ? filterControls : undefined}
        title={
          <div className={supportTicketsPagesStyles.adminTitleStack}>
            <h1 className={supportTicketsPagesStyles.titleHeading}>
              {LABELS.supportTickets}
            </h1>
            <p className={supportTicketsPagesStyles.adminTitleDescription}>
              {LABELS.ticketAdminQueueDescription}
            </p>
          </div>
        }
        tickets={tickets}
        detailHref={PATHS.admin.supportTicket}
        exportFilename="support-tickets"
        {...listProps}
        showCustomer
        showVendor
      />
    </div>
  );
}
