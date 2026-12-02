"use client";

import { useContext, useState } from "react";
import { FileText } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { RowActionsContext } from "@/shared/components/DataTable/RowActions/rowActionsContext";
import { LABELS } from "@/shared/constants/labels";
import { tableMenuButtonClass } from "@/shared/constants/table/tableActionTone";
import { VendorKycDocumentsDialog } from "./VendorKycDocumentsDialog.component";

interface VendorKycDocumentsMenuActionProps {
  vendorId: string;
  vendorName: string;
  onClose?: () => void;
}

/** Labeled KYC documents trigger + dialog for table row kebab menus and detail headers. */
export function VendorKycDocumentsMenuAction({
  vendorId,
  vendorName,
  onClose,
}: VendorKycDocumentsMenuActionProps) {
  const [open, setOpen] = useState(false);
  const inRowMenu = Boolean(useContext(RowActionsContext));

  const handleOpenDialog = () => setOpen(true);
  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) onClose?.();
  };

  return (
    <>
      <RowActionButton
        label={LABELS.viewKycDocuments}
        icon={FileText}
        className={
          inRowMenu
            ? tableMenuButtonClass("edit")
            : "rounded-lg border border-brand/35 bg-brand-subtle text-brand shadow-xs hover:border-brand hover:bg-brand hover:text-paper transition-all font-medium"
        }
        onClick={handleOpenDialog}
      />
      <VendorKycDocumentsDialog
        vendorId={vendorId}
        vendorName={vendorName}
        open={open}
        onOpenChange={handleOpenChange}
      />
    </>
  );
}
