"use client";

import { useAdminActivity } from "../../api/controls/adminControls.queries";
import { DETAIL_PAGE_SIZE } from "../../constants/paging";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";
import { usePager } from "./usePager.hook";

export function useAdminActivityTimeline(kind: AdminEntityKind, id: string) {
  const pager = usePager();
  const activity = useAdminActivity(kind, id, pager.page, DETAIL_PAGE_SIZE);
  pager.clamp(
    activity.isPlaceholderData ? undefined : activity.data?.totalPages,
  );
  return {
    activity,
    page: pager.page,
    items: activity.data?.items ?? [],
    totalPages: Math.max(1, activity.data?.totalPages ?? 1),
    goPrevious: pager.goPrevious,
    goNext: pager.goNext,
  };
}
