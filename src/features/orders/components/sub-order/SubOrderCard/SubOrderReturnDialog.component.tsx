import type { ChangeEvent } from "react";
import { RotateCcw } from "lucide-react";
import type { OrderItem } from "@/shared/api/types";
import { Button } from "@/shared/components/ui/button";
import { DiscardChangesDialog } from "@/shared/components/dialogs/DiscardChangesDialog.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type {
  ReturnQuantityField,
  ReturnReasonCode,
} from "../../../hooks/sub-order/useSubOrderReturn.hook";
import { SubOrderReturnFields } from "./SubOrderReturnFields.component";
import { SubOrderReturnEstimate } from "./SubOrderReturnEstimate.component";
import { SUB_ORDER_CARD_STYLES } from "../../../styles/sub-order/subOrderCard.styles";

interface SubOrderReturnDialogProps {
  returnTarget: OrderItem | null;
  quantityField: ReturnQuantityField | null;
  reasonCode: ReturnReasonCode;
  reason: string;
  returnType: "REFUND" | "EXCHANGE";
  photoUrls: string[];
  draftUploadId: string;
  isPending: boolean;
  isSuccess: boolean;
  error: Error | null;
  /** Dialog dismissal (Escape/backdrop) — guard-aware. */
  onDialogOpenChange: (open: boolean) => void;
  /** Cancel button — guard-aware. */
  onRequestClose: () => void;
  onReasonCodeSelect: (value: string) => void;
  onReasonInput: (event: ChangeEvent<HTMLInputElement>) => void;
  onReturnTypeSelect: (value: string) => void;
  onPhotoUrlsChange: (urls: string[]) => void;
  onSubmitReturn: () => void;
  discardOpen: boolean;
  onDiscardOpenChange: (open: boolean) => void;
  onConfirmDiscard: () => void;
  onKeepEditing: () => void;
}

export function SubOrderReturnDialog({
  returnTarget,
  quantityField,
  reasonCode,
  reason,
  returnType,
  photoUrls,
  draftUploadId,
  isPending,
  isSuccess,
  error,
  onDialogOpenChange,
  onRequestClose,
  onReasonCodeSelect,
  onReasonInput,
  onReturnTypeSelect,
  onPhotoUrlsChange,
  onSubmitReturn,
  discardOpen,
  onDiscardOpenChange,
  onConfirmDiscard,
  onKeepEditing,
}: SubOrderReturnDialogProps) {
  const description = returnTarget?.productName
    ? formatLabel(LABELS.requestReturnDescriptionItem, {
        product: returnTarget.productName,
      })
    : LABELS.requestReturnDescription;

  return (
    <>
      <AppDialog
        open={Boolean(returnTarget)}
        onOpenChange={onDialogOpenChange}
        icon={RotateCcw}
        eyebrow="Order return"
        title={LABELS.requestReturnTitle}
        description={description}
        size="lg"
        submitting={isPending}
        footer={
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={onRequestClose}
            >
              {LABELS.cancelReturn}
            </Button>
            <Button
              type="button"
              className="rounded-xl"
              loading={isPending}
              disabled={!reason.trim() || !returnTarget}
              onClick={onSubmitReturn}
            >
              {LABELS.submitReturn}
            </Button>
          </div>
        }
      >
        <AppDialogSection
          title="Return details"
          hint="Select reason, resolution type, and optional photos."
          icon={RotateCcw}
        >
          <div className={SUB_ORDER_CARD_STYLES.returnDialogBody}>
            <SubOrderReturnFields
              quantityField={quantityField}
              reasonCode={reasonCode}
              reason={reason}
              returnType={returnType}
              photoUrls={photoUrls}
              draftUploadId={draftUploadId}
              onReasonCodeSelect={onReasonCodeSelect}
              onReasonInput={onReasonInput}
              onReturnTypeSelect={onReturnTypeSelect}
              onPhotoUrlsChange={onPhotoUrlsChange}
            />
            <SubOrderReturnEstimate
              orderItemId={returnTarget?.id ?? null}
              returnQuantity={
                quantityField?.value ?? returnTarget?.quantity ?? 1
              }
              reasonCode={reasonCode}
              enabled={returnType === "REFUND"}
            />
            <FormError error={error} fallback={LABELS.couldNotSubmitReturn} />
            {isSuccess ? (
              <p className={SUB_ORDER_CARD_STYLES.returnSuccessText}>
                {LABELS.returnRequestedSuccess}
              </p>
            ) : null}
          </div>
        </AppDialogSection>
      </AppDialog>

      <DiscardChangesDialog
        open={discardOpen}
        onOpenChange={onDiscardOpenChange}
        onDiscard={onConfirmDiscard}
        onKeepEditing={onKeepEditing}
      />
    </>
  );
}
