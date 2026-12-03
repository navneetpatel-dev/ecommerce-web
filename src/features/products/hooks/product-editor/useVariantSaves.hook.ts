"use client";

import type { Dispatch, SetStateAction } from "react";
import { LABELS } from "@/shared/constants/labels";
import type { ProductDetail } from "@/shared/api/types";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { productsApi } from "../../api/listing/products.api";
import {
  toVariantBody,
  validateVariantDraft,
  variantMessages,
  type VariantDraft,
  type VariantDraftErrors,
} from "../../utils/product-editor/variantDrafts";
import {
  validateVariantEdit,
  variantUpdateBody,
} from "../../utils/product-editor/variantEdits";
import { findDuplicateVariantErrors } from "../../utils/product-editor/variantDuplicates";
import type { useListingReview } from "./useListingReview.hook";
import type { usePriceChangeReason } from "./usePriceChangeReason.hook";

interface Options {
  productId: string;
  product: ProductDetail | null;
  rows: VariantDraft[];
  newRows: VariantDraft[];
  /** A platform admin's price change on this product needs a written reason. */
  reasonRequired: boolean;
  reasonField: ReturnType<typeof usePriceChangeReason>;
  review: ReturnType<typeof useListingReview>;
  setRowErrors: Dispatch<SetStateAction<Record<string, VariantDraftErrors>>>;
  run: (key: string, write: () => Promise<unknown>) => Promise<unknown>;
}

/** Saving one variant row, saved or new: checks, the price reason, and the review question. */
export function useVariantSaves({
  productId,
  product,
  rows,
  newRows,
  reasonRequired,
  reasonField,
  review,
  setRowErrors,
  run,
}: Options) {
  /** The reason is only asked for when the change is a price one on a product that needs it. */
  const reasonFor = (isPriceChange: boolean) =>
    reasonRequired && isPriceChange ? reasonField.take() : undefined;

  /** A new price on an approved listing is asked about first, then reported as sent for review. */
  const sendPrice = (
    changesPrice: boolean,
    key: string,
    write: () => Promise<unknown>,
  ) => {
    if (!changesPrice || !review.applies) {
      void run(key, write);
      return;
    }
    review.ask(() =>
      run(key, async () => {
        await write();
        notifySuccess(LABELS.listingSentForReview);
      }),
    );
  };

  const saveExisting = (key: string) => {
    const draft = rows.find((row) => row.key === key);
    const original = product?.variants.find((variant) => variant.id === key);
    if (!draft || !original) return;
    const siblings = [...rows, ...newRows].filter((r) => r.key !== key);
    const dupErrors = findDuplicateVariantErrors([draft], siblings)[key];
    const errors = {
      ...validateVariantEdit(draft, variantMessages(LABELS)),
      ...dupErrors,
    };
    setRowErrors(Object.keys(errors).length ? { [key]: errors } : {});
    if (Object.keys(errors).length) return;
    const priceChanged = Number(draft.price) !== Number(original.price);
    const changeReason = reasonFor(priceChanged);
    if (changeReason === null) return;
    reasonField.clearError();
    sendPrice(priceChanged, key, () =>
      productsApi.updateVariant(key, {
        ...variantUpdateBody(draft, original, changeReason),
        ...(priceChanged && review.optedIn ? { sendForReview: true } : {}),
      }),
    );
  };

  const saveNew = (key: string) => {
    const draft = newRows.find((row) => row.key === key);
    if (!draft) return;
    const siblings = [...rows, ...newRows].filter((r) => r.key !== key);
    const dupErrors = findDuplicateVariantErrors([draft], siblings)[key];
    const errors = {
      ...validateVariantDraft(draft, variantMessages(LABELS)),
      ...dupErrors,
    };
    if (Object.keys(errors).length) {
      setRowErrors((current) => ({ ...current, [key]: errors }));
      return;
    }
    // Adding a variant sets a price, so it counts as a price change.
    const changeReason = reasonFor(true);
    if (changeReason === null) return;
    setRowErrors({});
    reasonField.clearError();
    sendPrice(true, key, () =>
      productsApi.addVariant(productId, {
        ...toVariantBody(draft),
        ...(changeReason ? { changeReason } : {}),
        ...(review.optedIn ? { sendForReview: true } : {}),
      }),
    );
  };

  return { saveExisting, saveNew };
}
