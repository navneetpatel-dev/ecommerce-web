"use client";
import { useWorkspaceQueue } from "@/shared/hooks/lists/useWorkspaceQueue.hook";

import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { useVendorTicketsInfinite } from "../../api/list/supportTickets.queries";
import {
  TicketFilters,
  useTicketFiltersFromUrl,
} from "../../components/filters/TicketFilters.component";
import { TicketList } from "../../components/list/TicketList.component";
import { supportTicketsPagesStyles } from "../customer/supportTicketsPages.styles";

export function VendorTicketsPage() {
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <Suspense
        fallback={
          <Skeleton className={supportTicketsPagesStyles.skeletonFallback} />
        }
      >
        <VendorTicketsContent />
      </Suspense>
    </RequirePermission>
  );
}

function VendorTicketsContent() {
  const filters = useTicketFiltersFromUrl();
  const query = useVendorTicketsInfinite({
    search: filters.search,
    status: filters.status,
    priority: filters.priority,
    category: filters.category,
  });
  const {
    items: tickets,
    isPhone,
    filterClassName,
    listProps,
  } = useWorkspaceQueue(query, LABELS.ticketCouldNotLoad);

  const filterControls = (
    <TicketFilters showVendorId={false} className={filterClassName} />
  );

  return (
    <div className={supportTicketsPagesStyles.adminPageStack}>
      {!isPhone && filterControls}
      <TicketList
        mobileFilters={isPhone ? filterControls : undefined}
        title={
          <header className={workspacePageStyles.headerRow}>
            <div className={supportTicketsPagesStyles.adminTitleStack}>
              <h1 className={supportTicketsPagesStyles.titleHeading}>
                {LABELS.supportTickets}
              </h1>
              <p className={supportTicketsPagesStyles.adminTitleDescription}>
                {LABELS.ticketVendorQueueDescription}
              </p>
            </div>
            <Button
              asChild
              size="sm"
              className={supportTicketsPagesStyles.vendorCreateButton}
            >
              <Link href={PATHS.vendor.supportTicketNew}>
                <Plus aria-hidden />
                Open Support Ticket
              </Link>
            </Button>
          </header>
        }
        tickets={tickets}
        detailHref={PATHS.vendor.supportTicket}
        exportFilename="vendor-support-tickets"
        {...listProps}
        showCustomer
      />
    </div>
  );
}
