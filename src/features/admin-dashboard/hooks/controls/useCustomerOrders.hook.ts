"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ordersApi } from "@/features/orders";
import { useShowMore } from "../shared/useShowMore.hook";

/** One customer's orders for the admin, filtered by status, 20 at a time. */
export function useCustomerOrders(userId: string) {
  const [status, setStatus] = useState("");
  const paging = useShowMore();
  const query = useQuery({
    queryKey: ["admin", "customer-orders", userId, status, paging.limit],
    queryFn: () =>
      ordersApi.myOrders(1, paging.limit, userId, {
        status: status || undefined,
      }),
    placeholderData: keepPreviousData,
  });
  const changeStatus = (value: string) => {
    setStatus(value);
    paging.reset();
  };
  return {
    query,
    orders: query.data?.items ?? [],
    status,
    changeStatus,
    canShowMore: paging.hasMore(query.data?.total ?? 0),
    showMore: paging.showMore,
  };
}
