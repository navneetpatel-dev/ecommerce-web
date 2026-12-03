"use client";
import { useRefreshCatalog } from "./useRefreshCatalog.hook";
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
  const refreshCatalog = useRefreshCatalog();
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
    if (saving.current) return;
    if (creation.current.key !== creationKey)
      creation.current = {
        key: creationKey,
        progress: newProductCreationProgress(),
      };
    saving.current = true;
    setSubmitting(true);
    try {
      if (opts.editing && editId) {
        await productsApi.update(editId, {
          ...body,
          ...(opts.reason ? { changeReason: opts.reason } : {}),
          ...(opts.goesToReview && review.optedIn
            ? { sendForReview: true }
            : {}),
        });
      } else {
        await createProductWithImages(body, imageUrls, {
          onBehalf: requireVendor,
          vendorId: vendorId || undefined,
          variants: opts.variants,
          variantImages: opts.variantImages,
          variantKeys: opts.variantKeys,
          progress: creation.current.progress,
        });
      }
      if (opts.goesToReview) notifySuccess(LABELS.listingSentForReview);
      close();
      resetFormState();
      refreshCatalog();
      onSaved();
    } catch (err: unknown) {
      if (err instanceof IncompleteProductCreation) {
        setSubmitError(err.summary);
        refreshCatalog();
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
