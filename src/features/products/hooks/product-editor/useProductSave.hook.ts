"use client";

import { useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  applyApiErrorsToManualForm,
  getFormLevelApiError,
} from "@/shared/utils/api-errors/applyApiFormErrors";
import type { ProductDetail } from "@/shared/api/types";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { productsApi } from "../../api/listing/products.api";
import type {
  ProductListingFormField,
  ProductWriteBody,
} from "../../schemas/listing-form/products.schema";
import { createProductWithImages } from "../../utils/product-editor/createProductWithImages";
import { pricingFieldsChanged } from "../../utils/product-editor/pricingChanges";
import { collectVariants } from "../../utils/product-editor/collectVariants";
import type {
  VariantDraft,
  VariantDraftErrors,
} from "../../utils/product-editor/variantDrafts";
import type { ProductEditorStateOptions } from "../../types/product-editor/editorState.types";

interface ProductSaveParams extends ProductEditorStateOptions {
  vendorId: string;
  variantRows: VariantDraft[];
  imageUrls: string[];
  product: ProductDetail | null;
  /** Whether a price change on this product needs a written reason. */
  reasonRequired: boolean;
  takeReason: () => string | null;
  /** Whether a pricing change sends this listing back for approval, and the question to ask first. */
  review: { applies: boolean; ask: (proceed: () => unknown) => void };
  clearMessages: () => void;
  resetFormState: () => void;
  setVariantErrors: (errors: Record<string, VariantDraftErrors>) => void;
  setSubmitError: (message: string | null) => void;
  setApiFieldErrors: Parameters<
    typeof applyApiErrorsToManualForm<ProductListingFormField>
  >[1];
}

/** Creating or updating the product once its form is valid. */
export function useProductSave({
  mode,
  editId,
  close,
  onSaved,
  requireVendor = false,
  vendorId,
  variantRows,
  imageUrls,
  product,
  reasonRequired,
  takeReason,
  review,
  clearMessages,
  resetFormState,
  setVariantErrors,
  setSubmitError,
  setApiFieldErrors,
}: ProductSaveParams) {
  const [submitting, setSubmitting] = useState(false);

  /** Undefined when no reason is needed, null when one is needed and missing. */
  const reasonFor = (body: ProductWriteBody) =>
    reasonRequired && product && pricingFieldsChanged(product, body)
      ? takeReason()
      : undefined;

  const variantsToCreate = () => {
    const { errors, bodies, variantImages } = collectVariants(variantRows);
    setVariantErrors(errors);
    return bodies === null ? null : { bodies, variantImages };
  };

  const handleValidSubmit = async (body: ProductWriteBody) => {
    clearMessages();
    const editing = mode === "edit" && Boolean(editId);

    if (!editing && requireVendor && !vendorId) {
      setSubmitError(LABELS.listForVendorRequired);
      return;
    }
    const collected = editing
      ? { bodies: [], variantImages: [] }
      : variantsToCreate();
    if (collected === null) return;

    const reason = editing ? reasonFor(body) : undefined;
    if (reason === null) return;

    const goesToReview =
      editing &&
      product !== null &&
      review.applies &&
      pricingFieldsChanged(product, body);
    const send = () =>
      save(body, {
        editing,
        variants: collected.bodies,
        variantImages: collected.variantImages,
        reason,
        goesToReview,
      });
    if (goesToReview) review.ask(send);
    else await send();
  };

  const save = async (
    body: ProductWriteBody,
    opts: {
      editing: boolean;
      variants: NonNullable<ReturnType<typeof variantsToCreate>>["bodies"];
      variantImages: string[][];
      reason: string | undefined;
      goesToReview: boolean;
    },
  ) => {
    const { editing, variants, variantImages, reason, goesToReview } = opts;
    setSubmitting(true);
    try {
      if (editing && editId) {
        await productsApi.update(editId, {
          ...body,
          ...(reason ? { changeReason: reason } : {}),
        });
      } else {
        await createProductWithImages(body, imageUrls, {
          onBehalf: requireVendor,
          vendorId: vendorId || undefined,
          variants,
          variantImages,
        });
      }
      if (goesToReview) notifySuccess(LABELS.listingSentForReview);
      close();
      resetFormState();
      onSaved();
    } catch (err: unknown) {
      const mapped = applyApiErrorsToManualForm<ProductListingFormField>(
        err,
        setApiFieldErrors,
      );
      setSubmitError(
        mapped ? null : getFormLevelApiError(err, LABELS.couldNotSaveProduct),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return { submitting, handleValidSubmit };
}
