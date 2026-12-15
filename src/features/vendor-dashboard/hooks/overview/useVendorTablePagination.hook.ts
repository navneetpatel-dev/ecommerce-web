import type { PaginatedList } from "@/shared/api/client/pagination";
import type { DataTablePaginationProps } from "@/shared/types/data-table/types";
import { scrollPageTopOnPageChange } from "@/shared/utils/navigation/paginationScroll";

export function useVendorTablePagination<T>(
  data: PaginatedList<T> | undefined,
  page: number,
  setPage: (page: number) => void,
  isFiltered: boolean,
): DataTablePaginationProps {
  const total = data?.total ?? 0;
  const limit = data?.limit ?? 1;
  const displayedPage = data?.page ?? page;

  const onPageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollPageTopOnPageChange();
  };

  return {
    page: displayedPage,
    totalPages: data?.totalPages ?? 1,
    from: total ? (displayedPage - 1) * limit + 1 : 0,
    to: total ? Math.min(displayedPage * limit, total) : 0,
    total,
    isFiltered,
    onPageChange,
  };
}
