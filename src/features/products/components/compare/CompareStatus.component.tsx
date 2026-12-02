"use client";
import { Button } from "@/shared/components/ui/button";
import type { useCompare } from "../../hooks/compare/useCompare.hook";
import { comparePageStyles as s } from "../../pages/compare/comparePage.styles";
export function CompareStatus({
  compare,
}: {
  compare: ReturnType<typeof useCompare>;
}) {
  return (
    <div className={s.status}>
      {compare.isRefreshing ? (
        <p role="status">Refreshing current product details…</p>
      ) : null}
      {compare.unavailableCount ? (
        <p role="status">
          {compare.unavailableCount} selected products are no longer available
          to compare.
        </p>
      ) : null}
      {compare.failedCount ? (
        <p role="alert">
          Could not refresh {compare.failedCount} products.{" "}
          <Button variant="outline" size="sm" onClick={compare.retry}>
            Try again
          </Button>
        </p>
      ) : null}
      {compare.hasSelections ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={compare.clearComparedProducts}
        >
          Clear selected products
        </Button>
      ) : null}
    </div>
  );
}
