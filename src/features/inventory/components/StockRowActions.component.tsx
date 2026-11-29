"use client";

import { SquareArrowOutUpRight } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import type { StockRow } from "@/shared/api/inventory.api";
import type { StockViewer } from "../constants/stockViews";
import { useOpenStockProduct } from "../hooks/useOpenStockProduct.hook";
import { StockEditorAction } from "./StockEditorAction.component";
import { StockHistoryAction } from "./StockHistoryAction.component";

interface StockRowActionsProps {
  row: StockRow;
  viewer: StockViewer;
  reload: () => void;
}

/** What one stock row offers: edit it, read its history, open the product. */
export function StockRowActions({ row, viewer, reload }: StockRowActionsProps) {
  const openProduct = useOpenStockProduct(row, viewer);

  return (
    <>
      <StockEditorAction row={row} reload={reload} />
      <StockHistoryAction row={row} viewer={viewer} />
      <RowActionButton
        icon={SquareArrowOutUpRight}
        label={LABELS.openProduct}
        onClick={openProduct}
      />
    </>
  );
}
