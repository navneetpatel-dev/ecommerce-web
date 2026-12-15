import { Download } from "lucide-react";
import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { CommissionInvoiceViewModel } from "../../../hooks/commission/useCommissionInvoices.hook";

export function CommissionInvoiceActions({
  invoice,
  onDownload,
}: {
  invoice: CommissionInvoiceViewModel;
  onDownload: (id: string) => void | Promise<void>;
}) {
  const handleDownload = () => onDownload(invoice.id);

  return (
    <>
      {invoice.record ? (
        <RecordDetailRowAction
          detailPresentation="invoice"
          record={invoice.record}
          detailFooter={
            <Button
              type="button"
              loading={invoice.isDownloading}
              onClick={handleDownload}
            >
              {LABELS.downloadCommissionInvoice}
            </Button>
          }
        />
      ) : null}
      <RowActionButton
        icon={Download}
        label={LABELS.downloadCommissionInvoice}
        loading={invoice.isDownloading}
        onClick={handleDownload}
      />
    </>
  );
}
