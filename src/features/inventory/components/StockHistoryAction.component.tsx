"use client";

import { History } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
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
    <AppDialog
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
      eyebrow="Inventory"
      title={LABELS.stockHistory}
      description={subject}
      size="lg"
      hideFooter
    >
      <AppDialogSection
        title="Movement log"
        hint="Chronological stock adjustments and order reservations."
        icon={History}
      >
        <StockHistoryBody history={history} />
      </AppDialogSection>
    </AppDialog>
  );
}
