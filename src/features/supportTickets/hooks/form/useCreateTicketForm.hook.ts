"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import {
  SUPPORT_TICKET_CATEGORY,
  type SupportTicketCategory,
} from "@/shared/constants/statuses";
import { useManualFormFieldErrors } from "@/shared/hooks/forms/useManualFormFieldErrors.hook";
import {
  TICKET_DESCRIPTION_MAX,
  TICKET_SUBJECT_MAX,
} from "../../constants/form/fieldLimits";
import type { UploadedMediaAttachment } from "../../components/form/TicketAttachmentUploader/index";
import { useOrderVendors } from "./useOrderVendors.hook";
import {
  useFetchOrdersPage,
  useFetchVendorsPage,
} from "./useTicketPickerPages.hook";
import { useSubmitTicket } from "./useSubmitTicket.hook";
import { useTicketRequiredChecks } from "./useTicketRequiredChecks.hook";
import type { TicketField } from "../../types/form/types";

interface UseCreateTicketFormParams {
  successHref: (id: string) => string;
  targetVendorId?: string;
}

export function useCreateTicketForm(params: UseCreateTicketFormParams) {
  const { successHref, targetVendorId } = params;
  const ownVendorId = useAuthStore((state) => state.currentUser?.vendorId);
  const sellerId = targetVendorId ?? ownVendorId ?? undefined;
  const draftId = useMemo(() => crypto.randomUUID(), []);
  const [subjectId, descId] = [useId(), useId()];
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<SupportTicketCategory>(
    SUPPORT_TICKET_CATEGORY.OTHER,
  );
  const [relatedOrderId, setRelatedOrderId] = useState("");
  const [relatedVendorId, setRelatedVendorId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [attachments, setAttachments] = useState<UploadedMediaAttachment[]>([]);
  const { clearAll, clearField, setErrors, getError, hasError } =
    useManualFormFieldErrors<TicketField>();

  const hasOrder = !sellerId && Boolean(relatedOrderId.trim());
  const orderVendors = useOrderVendors(
    relatedOrderId,
    category,
    hasOrder,
    setRelatedVendorId,
  );
  const fetchOrdersPage = useFetchOrdersPage(sellerId);
  const fetchVendorsPage = useFetchVendorsPage();
  const showDirectoryVendorPicker =
    !sellerId && !hasOrder && category === SUPPORT_TICKET_CATEGORY.VENDOR;
  const showOrderVendorPicker = hasOrder && orderVendors.length > 1;
  const hasSingleOrderVendor = hasOrder && orderVendors.length === 1;
  const showVendorSection =
    showDirectoryVendorPicker || showOrderVendorPicker || hasSingleOrderVendor;
  const vendorRequired =
    !sellerId &&
    (category === SUPPORT_TICKET_CATEGORY.VENDOR || orderVendors.length > 1);

  const { canSubmit, disableHint } = useTicketRequiredChecks({
    subject,
    description,
    vendorRequired,
    relatedVendorId,
  });

  const handleSubjectChange = useCallback(
    (value: string) => {
      clearField("subject");
      setSubject(value.slice(0, TICKET_SUBJECT_MAX));
    },
    [clearField],
  );
  const handleDescriptionChange = useCallback(
    (value: string) => {
      clearField("description");
      setDescription(value.slice(0, TICKET_DESCRIPTION_MAX));
    },
    [clearField],
  );
  const handleRelatedVendorIdChange = useCallback(
    (value: string) => {
      clearField("relatedVendorId");
      setRelatedVendorId(value);
    },
    [clearField],
  );

  const { onSubmit, apiError, create } = useSubmitTicket({
    uploading,
    subject,
    description,
    category,
    relatedOrderId,
    relatedVendorId,
    attachments,
    vendorRequired,
    clearAll,
    setErrors,
    successHref,
    targetVendorId,
  });

  return {
    draftId,
    subjectId,
    descId,
    subject,
    description,
    category,
    setCategory,
    relatedOrderId,
    setRelatedOrderId,
    relatedVendorId,
    attachments,
    setAttachments,
    getError,
    hasError,
    orderVendors,
    fetchOrdersPage,
    fetchVendorsPage,
    showDirectoryVendorPicker,
    showOrderVendorPicker,
    showVendorSection,
    hasSingleOrderVendor,
    setUploading,
    canSubmit: canSubmit && !uploading,
    disableHint: uploading ? LABELS.uploading : disableHint,
    handleSubjectChange,
    handleDescriptionChange,
    handleRelatedVendorIdChange,
    onSubmit,
    apiError,
    create,
  };
}
