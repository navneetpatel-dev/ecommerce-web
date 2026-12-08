"use client";

import { useState } from "react";
import {
  useVendorRelated,
  useVendorTickets,
} from "../../api/controls/vendorRelated.queries";
import type { VendorRelatedKind } from "../../types/controls/vendorRelated.types";
import { useCursorPager } from "../controls/useCursorPager.hook";
import { usePager } from "../controls/usePager.hook";

/**
 * One store list with its status filter, a page at a time. Tickets are read by cursor, so they
 * know whether there is an older page but not how many. A new filter starts from the first page.
 */
export function useVendorRelatedList(
  kind: VendorRelatedKind,
  vendorId: string,
) {
  const [status, setStatus] = useState("");
  const pager = usePager();
  const cursorPager = useCursorPager();
  const tickets = kind === "tickets";
  const paged = useVendorRelated(kind, vendorId, pager.page, status, !tickets);
  const feed = useVendorTickets(vendorId, cursorPager.cursor, status, tickets);
  const query = tickets ? feed : paged;
  pager.clamp(paged.isPlaceholderData ? undefined : paged.data?.totalPages);

  return {
    status,
    changeStatus: (next: string) => {
      setStatus(next);
      pager.reset();
      cursorPager.reset();
    },
    items: query.data?.items ?? [],
    isPending: query.isPending,
    isFetching: query.isFetching,
    error: query.error,
    retry: () => void query.refetch(),
    page: tickets ? cursorPager.page : pager.page,
    totalPages: tickets ? undefined : (paged.data?.totalPages ?? 1),
    hasNext: tickets && Boolean(feed.data?.nextCursor),
    goPrevious: tickets ? cursorPager.goPrevious : pager.goPrevious,
    goNext: tickets
      ? () => cursorPager.goNext(feed.data?.nextCursor)
      : pager.goNext,
  };
}
