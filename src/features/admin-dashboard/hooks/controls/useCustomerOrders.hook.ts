"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ordersApi } from "@/features/orders";
import { DETAIL_PAGE_SIZE } from "../../constants/paging";
import { usePager } from "./usePager.hook";

/** One customer's orders for the admin, filtered by status, a page at a time. */
export function useCustomerOrders(userId: string) {
  const [status, setStatus] = useState("");
  const pager = usePager();
  const query = useQuery({
    queryKey: ["admin", "customer-orders", userId, status, pager.page],
    queryFn: () =>
      ordersApi.myOrders(pager.page, DETAIL_PAGE_SIZE, userId, {
        status: status || undefined,
      }),
    placeholderData: keepPreviousData,
  });
  pager.clamp(query.isPlaceholderData ? undefined : query.data?.totalPages);
  const changeStatus = (value: string) => {
    setStatus(value);
    pager.reset();
  };
  return {
    query,
    orders: query.data?.items ?? [],
    status,
    changeStatus,
    page: pager.page,
    totalPages: query.data?.totalPages ?? 1,
    goPrevious: pager.goPrevious,
    goNext: pager.goNext,
  };
}
