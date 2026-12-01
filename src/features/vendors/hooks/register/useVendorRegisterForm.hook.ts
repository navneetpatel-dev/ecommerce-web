"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import {
  VendorRegisterSchema,
  type VendorRegisterInput,
} from "../../schemas/register/vendor.schema";
import { useVendorDocumentPreview } from "./useVendorDocumentPreview.hook";
export function useVendorRegisterForm(
  form: UseFormReturn<VendorRegisterInput>,
) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = form;
  const values = useWatch({ control });
  const categoryIds = values.categoryIds ?? [];
  const preview = useVendorDocumentPreview(values.entityType!, categoryIds);
  const showNameWarning = Boolean(
    values.panHolderName?.trim() &&
    values.accountHolderName?.trim() &&
    values.panHolderName.trim().toLowerCase() !==
      values.accountHolderName.trim().toLowerCase(),
  );
  const parsed = VendorRegisterSchema.safeParse(values);
  const canSubmit = parsed.success;
  const disableHint = parsed.success
    ? ""
    : (parsed.error.issues[0]?.message ?? "Complete the required fields");
  const toggleCategory = (id: string, checked: boolean) =>
    setValue(
      "categoryIds",
      checked
        ? [...new Set([...categoryIds, id])]
        : categoryIds.filter((value) => value !== id),
      { shouldDirty: true, shouldValidate: true },
    );
  return {
    register,
    handleSubmit,
    control,
    errors,
    categoryIds,
    toggleCategory,
    showNameWarning,
    canSubmit,
    disableHint,
    ...preview,
  };
}
