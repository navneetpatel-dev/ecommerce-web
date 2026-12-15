"use client";

import { LABELS } from "@/shared/constants/labels";
import { KeysetDataTable } from "@/shared/components/DataTable/KeysetDataTable.component";
import type { SupportTicket } from "../../api/list/supportTickets.api";
import { useTicketTableColumns } from "../../hooks/list/useTicketTableColumns.hook";
import { useTicketListHandlers } from "../../hooks/list/useTicketListHandlers.hook";

interface TicketListProps {
  tickets: SupportTicket[];
  detailHref: (id: string) => string;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
  onRefresh?: () => void;
  mobileFilters?: React.ReactNode;
  toolbar?: React.ReactNode;
  title?: React.ReactNode;
  showCustomer?: boolean;
  showVendor?: boolean;
  exportFilename?: string;
}

export function TicketList({
  tickets,
  detailHref,
  isLoading,
  isError,
  errorMessage,
  emptyMessage = LABELS.supportTicketsEmpty,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onRefresh,
  toolbar,
  mobileFilters,
  title,
  showCustomer,
  showVendor,
  exportFilename,
}: TicketListProps) {
  const columns = useTicketTableColumns({ showCustomer, showVendor });
  const { handleRowClick, getRowId } = useTicketListHandlers(detailHref);

  return (
    <KeysetDataTable
      title={title}
      toolbar={toolbar}
      mobileFilters={mobileFilters}
      columns={columns}
      rows={tickets}
      getRowId={getRowId}
      loading={isLoading}
      error={isError ? errorMessage || LABELS.ticketCouldNotLoad : null}
      emptyMessage={emptyMessage}
      onRefresh={onRefresh}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      onLoadMore={onLoadMore}
      onRowClick={handleRowClick}
      exportFilename={exportFilename}
    />
  );
}
