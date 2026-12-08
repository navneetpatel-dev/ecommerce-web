"use client";

import { DETAIL_PAGE_SIZE } from "../../constants/paging";
import { usePager } from "./usePager.hook";

/** Pages a list the browser already holds whole, because a total or a picker needs every row. */
export function useClientPage<T>(items: T[], size = DETAIL_PAGE_SIZE) {
  const pager = usePager();
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  pager.clamp(totalPages);
  const start = (pager.page - 1) * size;
  return { ...pager, totalPages, shown: items.slice(start, start + size) };
}
