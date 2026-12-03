"use client";

import { Flag } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { VendorReturnDisputeDialog } from "@/features/vendor-dashboard";
import { useAdminInitiateReturnDispute } from "../../hooks/returns/useAdminInitiateReturnDispute.hook";

export function AdminInitiateReturnDispute({
  id,
  name,
  reload,
}: {
  id: string;
  name: string;
  reload: () => void;
}) {
  const dispute = useAdminInitiateReturnDispute(id, reload);
  return (
    <>
      <RowActionButton
        icon={Flag}
        label="Dispute returned item"
        onClick={dispute.openDialog}
      />
      <VendorReturnDisputeDialog
        open={dispute.open}
        productName={name}
        submitting={dispute.isPending}
        onOpenChange={dispute.setOpen}
        onSubmit={dispute.submit}
      />
    </>
  );
}
