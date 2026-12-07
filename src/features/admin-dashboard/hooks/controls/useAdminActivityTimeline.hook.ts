"use client";

import { useState } from "react";
import { useAdminActivity } from "../../api/controls/adminControls.queries";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

const ACTIVITY_PAGE_SIZE = 10;

export function useAdminActivityTimeline(kind: AdminEntityKind, id: string) {
  const [page, setPage] = useState(1);
  const activity = useAdminActivity(kind, id, page, ACTIVITY_PAGE_SIZE);
  const totalPages = Math.max(1, activity.data?.totalPages ?? 1);
  return {
    activity,
    page,
    items: activity.data?.items ?? [],
    totalPages,
    goPrevious: () => setPage((current) => Math.max(1, current - 1)),
    goNext: () => setPage((current) => Math.min(totalPages, current + 1)),
  };
}
