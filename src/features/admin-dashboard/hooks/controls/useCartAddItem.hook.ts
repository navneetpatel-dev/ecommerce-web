"use client";

import { useState } from "react";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { customerCartApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import { productPickerApi } from "../../api/controls/productPicker.api";

interface CartItemDraft {
  variantId: string;
  quantity: string;
}

export interface SelectedCartProduct {
  productId: string;
  productName: string;
  loading: boolean;
  variantId: string;
  variantOptions: { value: string; label: string }[];
  quantity: string;
  count: number;
  valid: boolean;
}

/** Adding one or more items to the customer's cart with infinite-scroll search and multi-select. */
export function useCartAddItem(userId: string) {
  const qc = useQueryClient();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drafts, setDrafts] = useState<Record<string, CartItemDraft>>({});

  const detailQueries = useQueries({
    queries: selectedIds.map((id) => ({
      queryKey: ["admin", "cart-pick-detail", id],
      queryFn: () => productPickerApi.detail(id),
      staleTime: 60_000,
    })),
  });

  const selectedItems: SelectedCartProduct[] = selectedIds.map((id, index) => {
    const query = detailQueries[index];
    const variants = query?.data?.variants ?? [];
    const defaultVariant =
      variants.find((variant) => variant.stock > 0) ?? variants[0];
    const draft = drafts[id];
    const variantId = draft?.variantId || defaultVariant?.id || "";
    const quantity = draft?.quantity ?? "1";
    const count = Math.floor(Number(quantity));
    return {
      productId: id,
      productName: query?.data?.name ?? "...",
      loading: Boolean(query?.isLoading),
      variantId,
      variantOptions: variants.map((variant) => ({
        value: variant.id,
        label: `${variant.sku} · ${formatInr(variant.price)}${
          variant.stock <= 0 ? " · out of stock" : ""
        }`,
      })),
      quantity,
      count,
      valid:
        Boolean(variantId) &&
        Number.isFinite(count) &&
        count >= 1 &&
        count <= 99,
    };
  });

  const ready =
    selectedItems.length > 0 &&
    selectedItems.every((item) => !item.loading && item.valid);

  return {
    selectedIds,
    selectedItems,
    ready,
    changeSelection: (ids: string[]) => setSelectedIds(ids),
    removeProduct: (id: string) =>
      setSelectedIds((prev) => prev.filter((item) => item !== id)),
    changeVariant: (productId: string, variantId: string) =>
      setDrafts((prev) => ({
        ...prev,
        [productId]: {
          variantId,
          quantity: prev[productId]?.quantity ?? "1",
        },
      })),
    changeQuantity: (productId: string, quantity: string) =>
      setDrafts((prev) => ({
        ...prev,
        [productId]: {
          variantId: prev[productId]?.variantId ?? "",
          quantity,
        },
      })),
    reset: () => {
      setSelectedIds([]);
      setDrafts({});
    },
    submit: async (reason = "") => {
      for (const item of selectedItems) {
        await customerCartApi.add(userId, {
          variantId: item.variantId,
          quantity: item.count,
          reason,
        });
      }
      notifySuccess(adminCustomerControlsLabels.cart.updated);
      void qc.invalidateQueries({ queryKey: customerControlKeys.cart(userId) });
      void qc.invalidateQueries({
        queryKey: ["admin", "assisted-order-quote", userId],
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
    },
  };
}
