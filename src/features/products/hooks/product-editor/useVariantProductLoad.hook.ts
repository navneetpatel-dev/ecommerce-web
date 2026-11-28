"use client";

import { useCallback, useEffect, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ProductDetail } from "@/shared/api/types";
import { productsApi } from "../../api/listing/products.api";

interface Options {
  productId: string;
  open: boolean;
  onLoaded: (product: ProductDetail) => void;
  onError: (message: string) => void;
}

/** Reads the product whenever the variants dialog opens, and again after a change. */
export function useVariantProductLoad({
  productId,
  open,
  onLoaded,
  onError,
}: Options) {
  const [loading, setLoading] = useState(false);
  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setLoading(true);
  }

  const read = useCallback(
    () =>
      productsApi
        .detail(productId)
        .then(onLoaded)
        .catch((err: unknown) =>
          onError(getApiErrorMessage(err, LABELS.couldNotLoadProduct)),
        )
        .finally(() => setLoading(false)),
    [productId, onLoaded, onError],
  );

  useEffect(() => {
    if (open) void read();
  }, [open, read]);

  const reload = () => {
    setLoading(true);
    return read();
  };

  return { loading, reload };
}
