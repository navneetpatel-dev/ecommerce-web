"use client";

import { useState } from "react";
import type { CategoryOptionData } from "@/features/products";

interface VendorAnalyticsFilterBarActions {
  categoryId: string;
  onCategoryChange: (value: string) => void;
  onReset: () => void;
}

export function useVendorAnalyticsFilterBar({
  categoryId,
  onCategoryChange,
  onReset,
}: VendorAnalyticsFilterBarActions) {
  const [category, setCategory] = useState<CategoryOptionData | null>(null);
  return {
    selectedCategory: category?.id === categoryId ? category : null,
    handleCategorySelect: (option: CategoryOptionData) => {
      setCategory(option);
      onCategoryChange(option.id);
    },
    handleCategoryClear: () => {
      setCategory(null);
      onCategoryChange("");
    },
    handleReset: () => {
      setCategory(null);
      onReset();
    },
  };
}
