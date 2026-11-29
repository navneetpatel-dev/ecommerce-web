"use client";

import { useQueryClient } from "@tanstack/react-query";
import { productsApi } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { vendorKeys } from "../../api/overview/vendor.queries";

/** Pausing and resuming a listing. Each resolves into its confirmation, which shows a refusal. */
export function useListingPauseRequests() {
  const queryClient = useQueryClient();
  const setPaused = async (id: string, paused: boolean) => {
    await (paused ? productsApi.pause(id) : productsApi.resume(id));
    notifySuccess(paused ? LABELS.listingPaused : LABELS.listingResumed);
    await queryClient.invalidateQueries({ queryKey: vendorKeys.products.all });
  };

  return {
    pause: (id: string) => setPaused(id, true),
    resume: (id: string) => setPaused(id, false),
  };
}
