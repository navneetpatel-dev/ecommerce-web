"use client";

import { History } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { StockRow } from "@/shared/api/inventory.api";
import type { StockViewer } from "../constants/stockViews";
import { useStockHistory } from "../hooks/useStockHistory.hook";
import { inventoryStyles as styles } from "../styles/inventory.styles";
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
    <Dialog open={history.open} onOpenChange={history.handleOpenChange}>
      <DialogTrigger asChild>
        <RowActionButton
          kind="view"
          icon={History}
          label={LABELS.stockHistory}
        />
      </DialogTrigger>
      <DialogContent className={styles.dialog}>
        <DialogHeader>
          <DialogTitle>{LABELS.stockHistory}</DialogTitle>
          <DialogDescription>{subject}</DialogDescription>
        </DialogHeader>
        <StockHistoryBody history={history} />
      </DialogContent>
    </Dialog>
  );
}
