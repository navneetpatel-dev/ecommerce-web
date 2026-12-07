"use client";

import { useMemo } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  allRequiredFieldsMet,
  firstMissingRequiredHint,
} from "@/shared/utils/validation/firstMissingRequiredHint";

interface TicketRequiredInput {
  subject: string;
  description: string;
  vendorRequired: boolean;
  relatedVendorId: string;
}

/** Whether the new-ticket form can be sent, and the hint for what is still missing. */
export function useTicketRequiredChecks({
  subject,
  description,
  vendorRequired,
  relatedVendorId,
}: TicketRequiredInput) {
  const requiredChecks = useMemo(
    () => [
      { ok: Boolean(subject.trim()), message: LABELS.enterTicketSubject },
      {
        ok: Boolean(description.trim()),
        message: LABELS.enterTicketDescription,
      },
      {
        ok: !vendorRequired || Boolean(relatedVendorId.trim()),
        message: LABELS.selectTicketVendor,
      },
    ],
    [subject, description, vendorRequired, relatedVendorId],
  );
  const canSubmit = allRequiredFieldsMet(requiredChecks);
  const disableHint = firstMissingRequiredHint(requiredChecks) ?? "";
  return { canSubmit, disableHint };
}
