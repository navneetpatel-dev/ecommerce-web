"use client";

import { useMemo, useState } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useClientPagination } from "@/shared/hooks/pagination/useClientPagination.hook";
import type { Review } from "@/shared/api/types";

const REVIEWS_PAGE_SIZE = 20;

/** Searching, filtering and paging the vendor's reviews. */
export function useVendorReviewFilters(reviews: Review[]) {
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [responseStatus, setResponseStatus] = useState("");

  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (debouncedSearch) {
        const query = debouncedSearch.toLowerCase();
        const title = String(r.title ?? "").toLowerCase();
        const body = String(r.body ?? "").toLowerCase();
        const userName = String(r.user?.name ?? "").toLowerCase();
        const prodName = String(r.product?.name ?? "").toLowerCase();
        if (
          !title.includes(query) &&
          !body.includes(query) &&
          !userName.includes(query) &&
          !prodName.includes(query)
        ) {
          return false;
        }
      }
      if (rating && String(r.rating) !== rating) {
        return false;
      }
      if (responseStatus === "ANSWERED" && !r.vendorResponse) {
        return false;
      }
      if (responseStatus === "UNANSWERED" && Boolean(r.vendorResponse)) {
        return false;
      }
      return true;
    });
  }, [reviews, debouncedSearch, rating, responseStatus]);

  const activeCount =
    (search.trim() ? 1 : 0) + (rating ? 1 : 0) + (responseStatus ? 1 : 0);

  const handleClear = () => {
    setSearch("");
    setRating("");
    setResponseStatus("");
    pagination.setPage(1);
  };

  const { pageRows, ...pagination } = useClientPagination(
    filteredReviews,
    REVIEWS_PAGE_SIZE,
  );

  const setFilter = (update: (value: string) => void) => (value: string) => {
    update(value);
    pagination.setPage(1);
  };

  return {
    search,
    setSearch: setFilter(setSearch),
    rating,
    setRating: setFilter(setRating),
    responseStatus,
    setResponseStatus: setFilter(setResponseStatus),
    activeCount,
    handleClear,
    pagedReviews: pageRows,
    pagination,
  };
}

export type VendorReviewFilterState = ReturnType<typeof useVendorReviewFilters>;
