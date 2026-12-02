"use client";

import { useRef, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  applyApiErrorsToManualForm,
  getFormLevelApiError,
} from "@/shared/utils/api-errors/applyApiFormErrors";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { productsApi } from "../../api/listing/products.api";
import type {
  ProductListingFormField,
  ProductWriteBody,
} from "../../schemas/listing-form/products.schema";
import {
  createProductWithImages,
  IncompleteProductCreation,
  newProductCreationProgress,
} from "../../utils/product-editor/createProductWithImages";
import { pricingFieldsChanged } from "../../utils/product-editor/pricingChanges";
import { collectVariants } from "../../utils/product-editor/collectVariants";
import type {
  ProductSaveParams,
  ProductSaveOptions,
} from "../../types/product-editor/editorState.types";

export function useProductSave(params: ProductSaveParams) {
  const {
    mode,
    creationKey,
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
  } = params;
  const [submitting, setSubmitting] = useState(false);
  const saving = useRef(false);
  const creation = useRef({
    key: creationKey,
    progress: newProductCreationProgress(),
  });
  const reasonFor = (body: ProductWriteBody) =>
    reasonRequired && product && pricingFieldsChanged(product, body)
      ? takeReason()
      : undefined;
  const variantsToCreate = () => {
    const { errors, bodies, variantImages, keys } =
      collectVariants(variantRows);
    setVariantErrors(errors);
    return bodies === null ? null : { bodies, variantImages, keys };
  };
  const handleValidSubmit = async (body: ProductWriteBody) => {
    clearMessages();
    const editing = mode === "edit" && Boolean(editId);
    if (!editing && requireVendor && !vendorId) {
      setSubmitError(LABELS.listForVendorRequired);
      return;
    }
    const collected = editing
      ? { bodies: [], variantImages: [], keys: [] }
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
        variantKeys: collected.keys,
        reason,
        goesToReview,
      });
    if (goesToReview) review.ask(send);
    else await send();
  };
  const save = async (body: ProductWriteBody, opts: ProductSaveOptions) => {
    const {
      editing,
      variants,
      variantImages,
      variantKeys,
      reason,
      goesToReview,
    } = opts;
    if (saving.current) return;
    if (creation.current.key !== creationKey)
      creation.current = {
        key: creationKey,
        progress: newProductCreationProgress(),
      };
    saving.current = true;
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
          variantKeys,
          progress: creation.current.progress,
        });
      }
      if (goesToReview) notifySuccess(LABELS.listingSentForReview);
      close();
      resetFormState();
      onSaved();
    } catch (err: unknown) {
      if (err instanceof IncompleteProductCreation) {
        setSubmitError(err.summary);
        onSaved();
        return;
      }
      const mapped = applyApiErrorsToManualForm<ProductListingFormField>(
        err,
        setApiFieldErrors,
      );
      setSubmitError(
        mapped ? null : getFormLevelApiError(err, LABELS.couldNotSaveProduct),
      );
    } finally {
      saving.current = false;
      setSubmitting(false);
    }
  };
  return { submitting, handleValidSubmit };
}
