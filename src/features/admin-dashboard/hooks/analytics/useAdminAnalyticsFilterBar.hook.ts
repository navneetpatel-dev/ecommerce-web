"use client";

import { useState } from "react";
import type { CategoryOptionData } from "@/features/products";

export const ALL_ANALYTICS_FILTER_VALUES = "__all__";

interface AdminAnalyticsFilterBarActions {
  categoryId: string;
  onCategoryChange: (value: string) => void;
  onOrderStatusChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
}

export function useAdminAnalyticsFilterBar({
  categoryId,
  onCategoryChange,
  onOrderStatusChange,
  onPaymentMethodChange,
}: AdminAnalyticsFilterBarActions) {
  const [category, setCategory] = useState<CategoryOptionData | null>(null);

  const handleCategorySelect = (option: CategoryOptionData) => {
    setCategory(option);
    onCategoryChange(option.id);
  };

  const handleCategoryClear = () => {
    setCategory(null);
    onCategoryChange("");
  };

  return {
    selectedCategory: category?.id === categoryId ? category : null,
    handleCategorySelect,
    handleCategoryClear,
    handleOrderStatusChange: (value: string) =>
      onOrderStatusChange(value === ALL_ANALYTICS_FILTER_VALUES ? "" : value),
    handlePaymentMethodChange: (value: string) =>
      onPaymentMethodChange(value === ALL_ANALYTICS_FILTER_VALUES ? "" : value),
  };
}
