import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { LABELS } from "@/shared/constants/labels";

import type { VendorReturnRowViewModel } from "../../../hooks/returns/useVendorReturnsTablePresentation.hook";
import { VendorReturnPhotosCell } from "./VendorReturnPhotosCell.component";
import { VendorReturnRestockAction } from "./VendorReturnRestockAction.component";

interface VendorReturnCardProps {
  row: VendorReturnRowViewModel;
}

export function VendorReturnCard({ row }: VendorReturnCardProps) {
  return (
    <li className={styles.card}>
      <div
        className={cn(
          styles.headerWithActions,
          styles.expandableHeader,
          styles.headerStatusColumns,
        )}
        data-card-header-actions=""
      >
        <div className={cn(styles.identity, styles.headerIdentity)}>
          <p>{row.productLabel}</p>
          <p className={styles.secondary}>
            {row.returnReference}
            {row.orderReference ? ` · ${row.orderReference}` : ""}
          </p>
        </div>
        <div className={styles.headerStatus}>
          <StatusBadge status={row.status} label={row.statusLabel} />
        </div>
        <VendorReturnRestockAction row={row} inline />
      </div>
      <dl className={cn(styles.section, styles.fields)}>
        <TableCardField label={LABELS.customerName}>
          {row.customerLabel}
        </TableCardField>
        <TableCardField label={LABELS.returnPickup}>
          {row.pickupLabel}
        </TableCardField>
        <TableCardField label={LABELS.reason} layout="wide">
          {row.reasonLabel}
        </TableCardField>
        <TableCardField label={LABELS.returnPhotos} layout="wide">
          <VendorReturnPhotosCell
            images={row.images}
            returnId={row.id}
            photoCount={row.photoCount}
            productName={row.productLabel}
          />
        </TableCardField>
      </dl>
    </li>
  );
}
