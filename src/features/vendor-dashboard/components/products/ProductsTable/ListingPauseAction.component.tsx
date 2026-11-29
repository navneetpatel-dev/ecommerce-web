"use client";

import { Pause, Play } from "lucide-react";
import { AdminConfirmAction } from "@/features/admin-dashboard";
import { LABELS } from "@/shared/constants/labels";
import type { ProductRowActionsProps } from "../../../types/products/ProductsTable-types";
import { useListingPauseAction } from "../../../hooks/products/useListingPauseAction.hook";

type ListingPauseActionProps = Pick<
  ProductRowActionsProps,
  "product" | "onPause" | "onResume"
>;

/** "Pause listing" on one that is on sale, "Resume listing" on a paused one. */
export function ListingPauseAction(props: ListingPauseActionProps) {
  const { canPause, canResume, pause, resume, pauseTitle, resumeTitle } =
    useListingPauseAction(props);

  if (canPause) {
    return (
      <AdminConfirmAction
        label={LABELS.pauseListing}
        icon={Pause}
        dialogVariant="info"
        tone="neutral"
        title={pauseTitle}
        description={LABELS.pauseListingBody}
        onConfirm={pause}
      />
    );
  }
  if (canResume) {
    return (
      <AdminConfirmAction
        label={LABELS.resumeListing}
        icon={Play}
        dialogVariant="success"
        tone="success"
        title={resumeTitle}
        description={LABELS.resumeListingBody}
        onConfirm={resume}
      />
    );
  }
  return null;
}
