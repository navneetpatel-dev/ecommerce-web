"use client";

import { History } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { StockRow } from "@/shared/api/inventory.api";
import type { StockViewer } from "../constants/stockViews";
import { useStockHistory } from "../hooks/useStockHistory.hook";
import { StockHistoryBody } from "./StockHistoryBody.component";

interface StockHistoryActionProps {
  row: StockRow;
  viewer: StockViewer;
}

/** "Stock history" in a row menu, with its dialog. */
export function StockHistoryAction({ row, viewer }: StockHistoryActionProps) {
  const history = useStockHistory(row.id, viewer);
  const subject = formatLabel(LABELS.stockHistoryFor, {
    name: row.productName,
    sku: row.sku,
  });

  return (
    <ViewDetailsDialog
      open={history.open}
      onOpenChange={history.handleOpenChange}
      trigger={
        <RowActionButton
          kind="view"
          icon={History}
          label={LABELS.stockHistory}
        />
      }
      icon={History}
      title={LABELS.stockHistory}
      description={subject}
      size="lg"
      hideFooter
    >
      <StockHistoryBody history={history} />
    </ViewDetailsDialog>
  );
}
