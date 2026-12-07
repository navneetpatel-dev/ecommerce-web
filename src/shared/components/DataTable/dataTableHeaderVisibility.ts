import type { ReactNode } from "react";
import type { DataTableProps } from "../../types/data-table/types";

interface HeaderVisibilityInput<T> {
  title: ReactNode;
  onRefresh?: () => void;
  toolbar?: ReactNode;
  pagination?: DataTableProps<T>["pagination"];
  hasExtraHeaderTools: boolean;
}

/** The header row shows when there is a title, a refresh, a toolbar, view tools, or a result summary to put in it. */
export function shouldShowTableHeader<T>({
  title,
  onRefresh,
  toolbar,
  pagination,
  hasExtraHeaderTools,
}: HeaderVisibilityInput<T>): boolean {
  const showSummary =
    Boolean(pagination) &&
    pagination?.total != null &&
    pagination?.from != null &&
    pagination?.to != null &&
    pagination.total > 0;
  return Boolean(
    title || onRefresh || toolbar || hasExtraHeaderTools || showSummary,
  );
}
