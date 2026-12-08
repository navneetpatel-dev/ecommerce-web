"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  customerControlKeys,
  useContentCounts,
  useCustomerContentItems,
} from "../../api/controls/customerControls.queries";
import { usePager } from "./usePager.hook";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";

/** Paginated reviews, questions, and answers state with kind/status filtering and cache reload. */
export function useCustomerContentList(userId: string) {
  const qc = useQueryClient();
  const [kind, setKind] = useState<CustomerContentKind>("REVIEWS");
  const [status, setStatus] = useState("");
  const pager = usePager();
  const { page } = pager;

  const counts = useContentCounts(userId);
  const itemsQuery = useCustomerContentItems(userId, kind, status, page);

  const changeKind = (next: string) => {
    setKind(next as CustomerContentKind);
    setStatus("");
    pager.reset();
  };

  const changeStatus = (next: string) => {
    setStatus(next);
    pager.reset();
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

  pager.clamp(
    itemsQuery.isPlaceholderData ? undefined : itemsQuery.data?.totalPages,
  );

  return {
    kind,
    status,
    page,
    counts,
    itemsQuery,
    changeKind,
    changeStatus,
    previousPage: pager.goPrevious,
    nextPage: pager.goNext,
    reload,
  };
}
