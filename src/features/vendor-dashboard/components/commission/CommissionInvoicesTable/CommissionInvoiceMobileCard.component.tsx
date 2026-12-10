import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { Button } from "@/shared/components/ui/button";
import { Download } from "lucide-react";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import type { CommissionInvoiceViewModel } from "../../../hooks/commission/useCommissionInvoices.hook";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { CopyableText } from "@/shared/components/DataTable/CopyableText.component";

interface CommissionInvoiceMobileCardProps {
  invoice: CommissionInvoiceViewModel;
  onDownload: (id: string) => void;
}

export function CommissionInvoiceMobileCard({
  invoice,
  onDownload,
}: CommissionInvoiceMobileCardProps) {
  const handleDownloadClick = () => {
    onDownload(invoice.id);
  };

  const detailFooter = (
    <Button
      type="button"
      loading={invoice.isDownloading}
      onClick={handleDownloadClick}
    >
      {LABELS.downloadCommissionInvoice}
    </Button>
  );

  return (
    <li className={styles.card}>
      <div
        className={cn(styles.headerWithActions, styles.expandableHeader)}
        data-card-header-actions=""
      >
        <p className={cn(styles.identity, styles.headerIdentity)}>
          <CopyableText value={invoice.number} />
        </p>
        <TableRowActions inline>
          {invoice.record && (
            <RecordDetailRowAction
              detailPresentation="invoice"
              record={invoice.record}
              detailFooter={detailFooter}
            />
          )}
          <RowActionButton
            icon={Download}
            label={LABELS.downloadCommissionInvoice}
            loading={invoice.isDownloading}
            onClick={handleDownloadClick}
          />
        </TableRowActions>
      </div>
      <dl className={cn(styles.section, styles.fields)}>
        <TableCardField label={LABELS.issuedAt}>
          {invoice.formattedDate}
        </TableCardField>
        <TableCardField label={LABELS.amount} layout="metric">
          {invoice.formattedAmount}
        </TableCardField>
      </dl>
    </li>
  );
}
