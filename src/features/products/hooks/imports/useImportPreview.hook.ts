"use client";
import { useState, type ChangeEvent } from "react";
import type { ImportGroup } from "../../types/imports/import.types";
export function useImportPreview(groups: ImportGroup[]) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all"
      ? groups
      : groups.filter((group) => group.status === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / 10));
  const currentPage = Math.min(page, totalPages);
  const chooseFilter = (event: ChangeEvent<HTMLSelectElement>) => {
    setFilter(event.target.value);
    setPage(1);
  };
  const previous = () => setPage(Math.max(1, currentPage - 1));
  const next = () => setPage(Math.min(totalPages, currentPage + 1));
  return {
    groups: filtered.slice((currentPage - 1) * 10, currentPage * 10),
    filter,
    chooseFilter,
    currentPage,
    totalPages,
    previous,
    next,
    count: filtered.length,
  };
}
