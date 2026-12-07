"use client";

import type { KycChecklistItem } from "@/features/vendors";
import type { VendorDocumentType } from "@/shared/constants/statuses";
import { KycChecklistItemRow } from "./KycChecklistItemRow.component";
import { vendorKycDocumentsDialogStyles as styles } from "../../../styles/vendors/vendorKycDocumentsDialog.styles";

interface KycChecklistItemsProps {
  vendorId: string;
  items: KycChecklistItem[];
  openingDocId: string | null;
  uploadingType: VendorDocumentType | null;
  onOpenDocument: (documentId: string) => void;
  onVerify: (item: KycChecklistItem) => void;
  onReject: (item: KycChecklistItem) => void;
  onUpload: (documentType: VendorDocumentType, url: string) => void;
  onExpiryChanged?: () => void;
}

export function KycChecklistItems({
  vendorId,
  items,
  openingDocId,
  uploadingType,
  onOpenDocument,
  onVerify,
  onReject,
  onUpload,
  onExpiryChanged,
}: KycChecklistItemsProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <KycChecklistItemRow
          key={item.documentType}
          vendorId={vendorId}
          item={item}
          openingDocId={openingDocId}
          uploadingType={uploadingType}
          onOpenDocument={onOpenDocument}
          onVerify={onVerify}
          onReject={onReject}
          onUpload={onUpload}
          onExpiryChanged={onExpiryChanged}
        />
      ))}
    </ul>
  );
}
