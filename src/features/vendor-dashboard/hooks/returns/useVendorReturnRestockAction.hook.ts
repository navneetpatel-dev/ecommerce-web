"use client";

import { useState, useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { returnsApi } from "@/features/returns";
import { vendorKeys } from "../../api/overview/vendor.queries";
import { useVendorReturnRestock } from "./useVendorReturnRestock.hook";
import { useVendorReturnDispute } from "./useVendorReturnDispute.hook";
import type { VendorReturnRowViewModel } from "./useVendorReturnsTablePresentation.hook";

interface UseVendorReturnRestockActionOptions {
  row: VendorReturnRowViewModel;
}

export function useVendorReturnRestockAction({
  row,
}: UseVendorReturnRestockActionOptions) {
  const [disputeOpen, setDisputeOpen] = useState(false);
  const queryClient = useQueryClient();
  const dispatchReplacement = useMutation({
    mutationFn: (trackingNumber: string) =>
      returnsApi.dispatchReplacement(row.id, trackingNumber),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: vendorKeys.returns.all }),
  });
  const handleDispatchReplacement = (trackingNumber?: string) =>
    dispatchReplacement.mutateAsync(trackingNumber ?? "");
  const { handleRestock } = useVendorReturnRestock(row.id);
  const { handleDispute, isSubmitting: disputeSubmitting } =
    useVendorReturnDispute(row.id);

  const handleOpenDispute = useCallback(() => {
    setDisputeOpen(true);
  }, []);

  const handleCloseDispute = useCallback(() => {
    setDisputeOpen(false);
  }, []);

  const handleDisputeOpenChange = useCallback((open: boolean) => {
    setDisputeOpen(open);
  }, []);

  const handleDisputeSubmit = useCallback(
    async (data: {
      reason: string;
      description: string;
      evidenceUrls: string[];
    }) => {
      await handleDispute(data);
      setDisputeOpen(false);
    },
    [handleDispute],
  );

  return {
    disputeOpen,
    disputeSubmitting,
    handleOpenDispute,
    handleCloseDispute,
    handleDisputeOpenChange,
    handleRestock,
    handleDisputeSubmit,
    handleDispatchReplacement,
  };
}
