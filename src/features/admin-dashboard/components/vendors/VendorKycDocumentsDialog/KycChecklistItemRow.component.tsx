"use client";

import { Check, CircleX } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FileUpload } from "@/shared/components/FileUpload";
import { DocumentViewerBadge } from "@/shared/components/badges/DocumentViewerBadge.component";
import {
  DocumentStatusBadge,
  DocumentStatusIcon,
} from "@/shared/components/badges/DocumentStatusBadge.component";
import { KycRejectionNotice } from "@/shared/components/notices/KycRejectionNotice.component";
import { LABELS } from "@/shared/constants/labels";
import {
  VENDOR_DOCUMENT_CHECKLIST_STATUS,
  type VendorDocumentType,
} from "@/shared/constants/statuses";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import { vendorDocumentTypeLabel } from "@/shared/utils/formatting/vendorDocumentTypeLabel";
import type { KycChecklistItem } from "@/features/vendors";
import { DocumentExpiryAction } from "./DocumentExpiryAction.component";
import { vendorKycDocumentsDialogStyles as styles } from "../../../styles/vendors/vendorKycDocumentsDialog.styles";

interface KycChecklistItemRowProps {
  vendorId: string;
  item: KycChecklistItem;
  openingDocId: string | null;
  uploadingType: VendorDocumentType | null;
  onOpenDocument: (documentId: string) => void;
  onVerify: (item: KycChecklistItem) => void;
  onReject: (item: KycChecklistItem) => void;
  onUpload: (documentType: VendorDocumentType, url: string) => void;
  /** Reload the checklist after a document's expiry date changes. */
  onExpiryChanged?: () => void;
}

export function KycChecklistItemRow({
  vendorId,
  item,
  openingDocId,
  uploadingType,
  onOpenDocument,
  onVerify,
  onReject,
  onUpload,
  onExpiryChanged,
}: KycChecklistItemRowProps) {
  const typeLabel = vendorDocumentTypeLabel(item.documentType);
  const canReview =
    Boolean(item.documentId) &&
    item.status !== VENDOR_DOCUMENT_CHECKLIST_STATUS.VERIFIED &&
    item.status !== VENDOR_DOCUMENT_CHECKLIST_STATUS.NOT_UPLOADED;
  const handleUploaded = (url: string) => {
    onUpload(item.documentType, url);
  };

  const handleOpenDoc = () => {
    if (item.documentId) onOpenDocument(item.documentId);
  };

  const handleVerifyClick = () => {
    onVerify(item);
  };

  const handleRejectClick = () => {
    onReject(item);
  };

  const viewerBadge =
    item.documentId && item.url ? (
      <DocumentViewerBadge
        url={item.url}
        disabled={openingDocId === item.documentId}
        onOpen={handleOpenDoc}
      />
    ) : null;

  const actions = canReview ? (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.verifyButton}
        onClick={handleVerifyClick}
      >
        <Check aria-hidden />
        {LABELS.verifyDocument}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.rejectButton}
        onClick={handleRejectClick}
      >
        <CircleX aria-hidden />
        {LABELS.rejectDocument}
      </Button>
    </>
  ) : null;

  const rejectionNotice = item.rejectionReason ? (
    <KycRejectionNotice reason={item.rejectionReason} />
  ) : null;

  return (
    <li data-dialog-section="surface" className={styles.itemCard}>
      <div className={styles.itemHeader}>
        <div className={styles.itemInfo}>
          <DocumentStatusIcon status={item.status} />
          <p className={styles.itemTitle}>{typeLabel}</p>
        </div>

        <div className={styles.itemBadgesRow}>
          <DocumentStatusBadge status={item.status} />
          {viewerBadge}
        </div>
      </div>

      {rejectionNotice}
      {item.documentId && onExpiryChanged ? (
        <DocumentExpiryAction
          vendorId={vendorId}
          documentId={item.documentId}
          expiresAt={item.expiresAt}
          onChanged={onExpiryChanged}
        />
      ) : null}
      <div className={styles.uploadWrap}>
        <FileUpload
          entityType={UPLOAD_ENTITY.VENDORS}
          entityId={vendorId}
          purpose={UPLOAD_PURPOSE.KYC}
          accept="image/png,image/jpeg,image/webp,application/pdf"
          disabled={uploadingType === item.documentType}
          label={
            item.documentId
              ? LABELS.kycReplaceDocumentNotice
              : LABELS.uploadKycDocument
          }
          onUploaded={handleUploaded}
        />
      </div>
      {actions ? <div className={styles.reviewFooter}>{actions}</div> : null}
    </li>
  );
}
