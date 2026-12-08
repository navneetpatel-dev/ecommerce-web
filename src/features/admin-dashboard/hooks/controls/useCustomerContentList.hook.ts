"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  customerControlKeys,
  useContentCounts,
  useCustomerContentItems,
} from "../../api/controls/customerControls.queries";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";

/** Paginated reviews, questions, and answers state with kind/status filtering and cache reload. */
export function useCustomerContentList(userId: string) {
  const qc = useQueryClient();
  const [kind, setKind] = useState<CustomerContentKind>("REVIEWS");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const counts = useContentCounts(userId);
  const itemsQuery = useCustomerContentItems(userId, kind, status, page);

  const changeKind = (next: string) => {
    setKind(next as CustomerContentKind);
    setStatus("");
    setPage(1);
  };

  const changeStatus = (next: string) => {
    setStatus(next);
    setPage(1);
  };

  const reload = () => {
    void qc.invalidateQueries({ queryKey: customerControlKeys.counts(userId) });
    void qc.invalidateQueries({
      queryKey: ["admin", "cust-content-items", userId],
    });
    void qc.invalidateQueries({
      queryKey: ["admin", "activity", "user", userId],
    });
  };

  const previousPage = () => setPage((current) => Math.max(1, current - 1));
  const nextPage = () => setPage((current) => current + 1);

  return {
    kind,
    status,
    page,
    counts,
    itemsQuery,
    changeKind,
    changeStatus,
    previousPage,
    nextPage,
    reload,
  };
}
