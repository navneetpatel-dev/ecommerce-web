"use client";

import { useState, type ChangeEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { customerCartApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import { productPickerApi } from "../../api/controls/productPicker.api";

const MIN_SEARCH = 2;

/** Adding an item to the customer's cart: search the catalogue, pick a product and one of its variants, and a quantity. */
export function useCartAddItem(userId: string) {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [productId, setProductId] = useState("");
  const [variantId, setVariantId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const term = useDebouncedValue(search.trim(), 300);

  const results = useQuery({
    queryKey: ["admin", "cart-pick", term],
    queryFn: () => productPickerApi.search(term),
    enabled: term.length >= MIN_SEARCH && !productId,
  });
  const detail = useQuery({
    queryKey: ["admin", "cart-pick-detail", productId],
    queryFn: () => productPickerApi.detail(productId),
    enabled: Boolean(productId),
  });
  const variants = detail.data?.variants ?? [];
  const chosen = variantId || variants[0]?.id || "";
  const count = Math.floor(Number(quantity));
  const ready =
    Boolean(chosen) && Number.isFinite(count) && count >= 1 && count <= 99;

  return {
    search,
    quantity,
    productId,
    productName: detail.data?.name ?? "",
    results: results.data ?? [],
    searching: results.isFetching,
    searched: term.length >= MIN_SEARCH,
    variantOptions: variants.map((variant) => ({
      value: variant.id,
      label: `${variant.sku} · ${variant.price}${variant.stock <= 0 ? " · out of stock" : ""}`,
    })),
    variantId: chosen,
    ready,
    changeSearch: (event: ChangeEvent<HTMLInputElement>) =>
      setSearch(event.target.value),
    changeQuantity: (event: ChangeEvent<HTMLInputElement>) =>
      setQuantity(event.target.value),
    changeVariant: setVariantId,
    pick: (id: string) => {
      setProductId(id);
      setVariantId("");
    },
    clearPick: () => setProductId(""),
    reset: () => {
      setSearch("");
      setProductId("");
      setVariantId("");
      setQuantity("1");
    },
    submit: async (reason = "") => {
      await customerCartApi.add(userId, {
        variantId: chosen,
        quantity: count,
        reason,
      });
      notifySuccess(adminCustomerControlsLabels.cart.updated);
      void qc.invalidateQueries({ queryKey: customerControlKeys.cart(userId) });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
    },
  };
}
