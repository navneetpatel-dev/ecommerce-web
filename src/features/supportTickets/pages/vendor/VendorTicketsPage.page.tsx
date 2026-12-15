"use client";

import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { responsiveTableFiltersStyles } from "@/shared/styles/filters/responsiveTableFilters.styles";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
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
  const isPhone = useMediaQuery("(width < 40rem)");
  const query = useVendorTicketsInfinite({
    search: filters.search,
    status: filters.status,
    priority: filters.priority,
    category: filters.category,
  });
  const tickets = query.data?.pages.flatMap((p) => p.items) ?? [];

  const filterControls = (
    <TicketFilters
      showVendorId={false}
      className={
        isPhone ? responsiveTableFiltersStyles.compactWrapper : undefined
      }
    />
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
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={
          query.error
            ? getApiErrorMessage(query.error, LABELS.ticketCouldNotLoad)
            : undefined
        }
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        onLoadMore={query.fetchNextPage}
        onRefresh={query.refetch}
        showCustomer
      />
    </div>
  );
}
