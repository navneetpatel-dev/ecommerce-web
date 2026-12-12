"use client";

import { useContext, useState } from "react";
import { RowActionsContext } from "@/shared/components/DataTable/RowActions/rowActionsContext";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { LABELS } from "@/shared/constants/labels";
import { adminConfirmActionStyles } from "../../styles/shared/adminConfirmAction.styles";

interface UseAdminApproveVendorActionParams {
  onApprove: (commissionRate?: number) => void | Promise<unknown>;
}

export function useAdminApproveVendorAction({
  onApprove,
}: UseAdminApproveVendorActionParams) {
  const [open, setOpen] = useState(false);
  // Looks like the Reject next to it: a menu item inside a row menu, a chip anywhere else (a page header).
  const inRowMenu = Boolean(useContext(RowActionsContext));
  const [commissionRate, setCommissionRate] = useState<number | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    if (loading) return;
    setOpen(false);
    setCommissionRate(undefined);
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) handleClose();
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      await onApprove(commissionRate);
      setOpen(false);
      setCommissionRate(undefined);
    } catch (err) {
      setError(getApiErrorMessage(err, LABELS.couldNotLoadData));
    } finally {
      setLoading(false);
    }
  };

  return {
    triggerClassName: adminConfirmActionStyles.triggerButton(
      "success",
      !inRowMenu,
    ),
    open,
    commissionRate,
    setCommissionRate,
    loading,
    error,
    handleOpen,
    handleClose,
    handleOpenChange,
    handleSubmit,
  };
}
