"use client";

import { useState } from "react";
import { useAdminActivity } from "../../api/controls/adminControls.queries";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

export function useAdminActivityTimeline(kind: AdminEntityKind, id: string) {
  const [page, setPage] = useState(1);
  const activity = useAdminActivity(kind, id, page);
  return {
    activity,
    page,
    items: activity.data?.items ?? [],
    totalPages: activity.data?.totalPages ?? 1,
    goPrevious: () => setPage((current) => Math.max(1, current - 1)),
    goNext: () => setPage((current) => current + 1),
  };
}
